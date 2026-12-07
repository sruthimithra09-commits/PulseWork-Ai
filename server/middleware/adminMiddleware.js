// ADMIN AUTHORIZATION MIDDLEWARE

const adminOnly = (req, res, next) => {

    // Check whether user is logged in
    if (!req.user) {
        return res.status(401).json({
            message: "Unauthorized. Please login first."
        });
    }

    // Check whether user is an admin
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admin only."
        });
    }

    // Allow admin to continue
    next();
};

module.exports = { adminOnly };