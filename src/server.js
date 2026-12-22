// Main server
require("dotenv").config();

const express = require("express");

const studentRoutes = require("./routes/student");

const app = express();

const PORT = process.env.PORT // || 3000;

// Middleware to read JSON request bodies
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to the Student Record API",
        endpoints: "/api/students"
    });
});

// Student routes
app.use("/api/students", studentRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found."
    });
});

// Handle invalid JSON and server errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body."
        });
    }

    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal server error."
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Student Record API running on port ${PORT}`);
});

// This code:
// 1. imports Express.js
// 2. improts the student routes.
// 3. Enables JSON request processing.
// 4. Create an Express application.
// 5. Defines the welcome route.
// 6. Connects the student routes.
// 7. Handles unkwnown routes.
// 8. Starts the server on port set in the .env or on port 3000 if not set