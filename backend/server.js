import "dotenv/config";
import express from "express";
import studentsRoutes from "./src/routes/studentRoute.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { ensureDatabase, testConnection } from "./src/config/db.js";
import { createUsersTable } from "./src/models/userModel.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());
//req.body is undefined unless we use express.json() middleware

app.use(logger);

app.get("/", (req, res) => {
    res.send("backend says hello")
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Server is healthy"
    });
});

app.use("/api/students", studentsRoutes);
app.use("/api/auth", authRoutes);

app.get("/api/about", (req, res) => {
    res.json({
        project: "class",
        version: "v1.1.0"
    });
});

app.use(notFound);
app.use(errorHandler);

// app.listen((PORT, () => {
//     console.log(`server started on ${PORT}`);
// });

async function start() {
    try {
        await ensureDatabase();
        await testConnection();
        await createUsersTable();
        app.listen(PORT, () => {
            console.log(`Server running on ${PORT}`);
        });
    } catch (error) {
        console.error("Could not start the server", error);
        process.exitCode = 1;
    }
}
start();