
const mongoose = require("mongoose");

const user_schema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["member", "admin"],
        default: "member"
    }

}, { timestamps: true });

const User = mongoose.model("User", user_schema);

module.exports = User;
