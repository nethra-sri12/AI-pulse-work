
const express = require("express");
const router = express.Router();

const {
    generate_summary,
    ask_documents
} = require("../controllers/ai.controller");

const auth_middleware = require("../middleware/auth.middleware");

// Authentication
router.use(auth_middleware);

// AI Routes
router.post("/summary", generate_summary);
router.post("/ask", ask_documents);

module.exports = router;
