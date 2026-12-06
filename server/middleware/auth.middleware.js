

const jwt = require("jsonwebtoken");

const auth_middleware = async (req, res, next) => {
    try {
        const auth_header = req.headers.authorization;

        const token =
            req.cookies?.token ||
            (auth_header && auth_header.startsWith("Bearer ")
                ? auth_header.split(" ")[1]
                : null);

        if (!token) {
            return res.status(401).json({
                message: "Access denied. Token required."
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = {
            id: decoded.id || decoded._id || decoded.userId,
            role: decoded.role
        };

        if (!req.user.id) {
            return res.status(401).json({
                message: "Invalid token: User ID missing"
            });
        }

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = auth_middleware;