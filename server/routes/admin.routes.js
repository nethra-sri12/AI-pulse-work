
const express = require("express");
const router = express.Router();

const { get_all_users } = require("../controllers/admin.controller");

const auth_middleware = require("../middleware/auth.middleware");
const admin_middleware = require("../middleware/admin.middleware");

// Authentication + Admin authorization
router.use(auth_middleware);
router.use(admin_middleware);

// Get all users
router.get("/users", get_all_users);

module.exports = router;
