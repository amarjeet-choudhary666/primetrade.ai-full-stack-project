import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";

const app = express();

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({limit: "!6kb", extended: true}))
app.use(cookieParser())
app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true
}))

import userRoutes from "./routes/userRoutes"
import taskRoutes from "./routes/taskRoutes"

app.use("/v1/api/user", userRoutes)
app.use("/v1/api/tasks", taskRoutes)

export {app};