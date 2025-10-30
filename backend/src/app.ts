import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import swaggerUi from 'swagger-ui-express';
const swaggerSpec = require('../swagger.json');

const app = express();

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({limit: "16kb", extended: true}))
app.use(cookieParser())
app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true
}))

import userRoutes from "./routes/userRoutes"
import taskRoutes from "./routes/taskRoutes"

app.use("/v1/api/user", userRoutes)
app.use("/v1/api/tasks", taskRoutes)

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export {app};