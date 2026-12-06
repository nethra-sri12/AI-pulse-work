

const express = require("express");
const router = express.Router();

const {
    signup_user,
    login_user,
    get_me,
    logout_user
} = require("../controllers/auth.controller");

const auth_middleware = require("../middleware/auth.middleware");

// Signup
router.post("/signup", signup_user);

// Login
router.post("/login", login_user);

// Get logged-in user
router.get("/me", auth_middleware, get_me);

// Logout
router.post("/logout", auth_middleware, logout_user);

module.exports = router;