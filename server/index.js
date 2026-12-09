




const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const path = require("path");

dotenv.config();

// Database connection
const connect_db = require("./config/db");

// Import routes
const auth_routes = require("./routes/auth.route");
const task_routes = require("./routes/task.routes");
const attachment_routes = require("./routes/attachment.routes");
const ai_routes = require("./routes/ai.routes");
const admin_routes = require("./routes/admin.routes");

const app = express();

// Allowed frontend origins
const allowed_origins = [
    "http://localhost:5173",
    process.env.CLIENT_URL
].filter(Boolean);

// Middleware
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowed_origins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Static uploads
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// API routes
app.use("/api/v1/auth", auth_routes);
app.use("/api/v1/tasks", task_routes);
app.use("/api/v1/attachments", attachment_routes);
app.use("/api/v1/ai", ai_routes);
app.use("/api/v1/admin", admin_routes);

// Home route
app.get("/", (req, res) => {
    res.status(200).send("PulseWorks AI Backend is running!");
});

// Start server
const start_server = async () => {
    try {
        await connect_db();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

start_server();
