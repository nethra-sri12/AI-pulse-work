
const admin_middleware = (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Access denied. Admin only"
            });
        }

        next();

    } catch (error) {
        return res.status(500).json({
            message: "Admin authorization failed"
        });
    }
};

module.exports = admin_middleware;
