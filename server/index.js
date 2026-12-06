



const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

dotenv.config();

const connect_db = require("./config/db");

// Routes
const auth_routes = require("./routes/auth.route");
const task_routes = require("./routes/task.routes");
const attachment_routes = require("./routes/attachment.routes");
const ai_routes = require("./routes/ai.routes");
const admin_routes = require("./routes/admin.routes");

const app = express();

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/uploads", express.static("uploads"));

// API Routes
app.use("/api/v1/auth", auth_routes);
app.use("/api/v1/tasks", task_routes);
app.use("/api/v1/attachments", attachment_routes);
app.use("/api/v1/ai", ai_routes);
app.use("/api/v1/admin", admin_routes);

// Test Route
app.get("/", (req, res) => {
    res.send("PulseWorks AI Backend is running!");
});

// Start Server
const start_server = async () => {
    try {
        await connect_db();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.log("Server startup failed:", error.message);
    }
};

start_server();
