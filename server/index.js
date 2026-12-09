const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

const connectDB = require("./config/db");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// Connect MongoDB
connectDB();

// CORS Configuration
const allowedOrigins = [
    "http://localhost:5173",
    process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

// Body Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Uploaded Files
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// Test Route
app.get("/", (req, res) => {
    res.send("PulseWorks AI Backend is Running!");
});

// Authentication Routes
app.use("/api/v1/auth", authRoutes);

// Task Routes
app.use("/api/v1/tasks", taskRoutes);

// Admin Routes
app.use("/api/v1/admin", adminRoutes);

// Server Configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`PulseWorks AI Server running on port ${PORT}`);
});