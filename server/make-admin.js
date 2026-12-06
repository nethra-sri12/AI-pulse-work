
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/user.model");

dotenv.config();

const make_admin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = "shri7@gmail.com";

        const user = await User.findOneAndUpdate(
            { email },
            { role: "admin" },
            { new: true }
        ).select("-password");

        if (!user) {
            console.log("User not found. Check the email address.");
            return;
        }

        console.log("Admin role assigned successfully!");
        console.log(user);

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

make_admin();
