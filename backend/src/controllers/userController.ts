import prisma from "../lib/prisma";
import redisClient from "../lib/redis";
import { asyncHandler } from "../utils/asyncHandler";
import { loginSchema, registerSchema } from "../validation/userValidation";
import { ApiError } from "../utils/apiError";
import bcrypt from "bcrypt";
import { ApiResponse } from "../utils/apiResponse";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt";
import { Request } from "express";

interface AuthRequest extends Request {
    userId?: string;
}

export const registerUser = asyncHandler(async (req, res) => {
    try {
        const result = registerSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json(
                {
                    error: result.error.format()
                }
            )
        }

        const { name, email, password } = result.data;

        if (!name || !email || !password) {
            throw new ApiError(401, "All feilds are required")
        }

        const existing = await prisma.user.findUnique({
            where: {
                email
            }
        })

        if (existing) {
            throw new ApiError(409, "User already exists this email")
        }

        const hashPassword = await bcrypt.hash(password, 10);

        if (!hashPassword) {
            throw new ApiError(400, "something went wrong while creating user")
        }

        const user = await prisma.user.create({
            data: {
                name: name,
                password: hashPassword,
                email: email
            }
        })

        return res.status(201).json(
            new ApiResponse(
                201,
                user,
                "user created successfully"
            )
        )
    } catch (error) {
        console.log("Internal server error", error)
    }
})



export const loginUser = asyncHandler(async (req, res) => {
    try {
        const result = loginSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json(
                {
                    error: result.error.format()
                }
            )
        }

        const { email, password } = result.data;

        if (!email || !password) {
            throw new ApiError(401, "All feilds are required")
        }

        const user = await prisma.user.findUnique(
            {
                where: {
                    email: email
                }
            }
        )

        if (!user) {
            throw new ApiError(404, "user doesn't found with this email")
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            throw new ApiError(401, "Unauthorized user")
        }

        const refreshToken = generateRefreshToken(user.id.toString())
        const accessToken = generateAccessToken(user.id.toString())

        await prisma.user.update({
            where: { id: user.id },
            data: { refreshToken }
        })

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });


        return res.status(201).json(
            new ApiResponse(201,
                {
                    user,
                    refreshToken,
                    accessToken
                },
                "user logged in successfully"
            )
        )
    } catch (error: any) {
        console.log("Internal server error", error)
    }

})


export const getProfile = asyncHandler(async (req: AuthRequest, res) => {
    const userId = parseInt(req.userId!);
    const cacheKey = `user:${userId}`;

    // Check cache first
    try {
        const cachedUser = await redisClient.get(cacheKey);
        if (cachedUser) {
            return res.status(200).json(
                new ApiResponse(200, JSON.parse(cachedUser), "Profile fetched successfully")
            );
        }
    } catch (error) {
        console.log('Redis cache miss or error:', (error as Error).message);
    }

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true
        }
    });

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Cache the user data for 10 minutes
    try {
        await redisClient.setEx(cacheKey, 600, JSON.stringify(user));
    } catch (error: any) {
        console.log('Redis cache set error:', error.message);
    }

    return res.status(200).json(
        new ApiResponse(200, user, "Profile fetched successfully")
    );
});

export const updateProfile = asyncHandler(async (req: AuthRequest, res) => {
    const userId = parseInt(req.userId!);
    const { name } = req.body;

    if (!name) {
        throw new ApiError(400, "Name is required");
    }

    const updatedUser = await prisma.user.update({
        where: { id: userId },
        data: { name },
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true
        }
    });

    // Invalidate cache
    const cacheKey = `user:${userId}`;
    try {
        await redisClient.del(cacheKey);
    } catch (error) {
        console.log('Redis cache delete error:', (error as Error).message);
    }

    return res.status(200).json(
        new ApiResponse(200, updatedUser, "Profile updated successfully")
    );
});