require("dotenv").config();
const authMiddleware = require("./middlewares/auth.middleware")
const express = require("express");
const authRoutes = require("./routes/auth.route");
const workspaceRoutes = require("./routes/workspace.route")
const boardRoutes = require("./routes/board.route")
const listRoutes = require("./routes/list.route")
const createRateLimiter = require("./middlewares/ratelimiter.middleware")
const { errorHandler } = require("./middlewares/error.middleware");

const app = express();

// Middleware
app.use(express.json());
app.use(createRateLimiter(10, 10000))
// Home route
app.get("/", (req, res) => {
    res.send("THIS IS AN API BASED (TASK MANAGEMENT SYSTEM) USE POSTMAN TO USE IT ");
});

// Auth routes
app.use("/auth",authRoutes);
app.use("/workspace", workspaceRoutes)
app.use("/" , boardRoutes)
app.use("/" , listRoutes)
// Global error handler (must be last)
app.use(errorHandler);

module.exports = app;