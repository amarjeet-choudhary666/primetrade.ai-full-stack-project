import { Router } from "express";
import { loginUser, registerUser, getProfile, updateProfile } from "../controllers/userController";
import { authenticateToken } from "../middleware/auth";

const router = Router();

router.route("/register").post(registerUser)
router.route("/login").post(loginUser)

router.route("/profile")
  .get(authenticateToken, getProfile)
  .put(authenticateToken, updateProfile)

export default router;
