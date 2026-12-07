const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.get("/api", (req, res) => {
    res.send("API is working!");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});