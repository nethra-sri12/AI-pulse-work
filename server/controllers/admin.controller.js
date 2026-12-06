
const User = require("../models/user.model");

// GET ALL USERS (ADMIN ONLY)
const get_all_users = async (req, res) => {
    try {
        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Users fetched successfully",
            count: users.length,
            users
        });

    } catch (error) {
        console.error("Get Users Error:", error.message);

        return res.status(500).json({
            message: "Failed to fetch users"
        });
    }
};

module.exports = {
    get_all_users
};
