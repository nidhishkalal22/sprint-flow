const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "No token provided"
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({
            success: false,
            message: "Unautherized access"
        });
    }
};

module.exports = {authMiddleware};


// expiresIn: "30s"   // 30 seconds
// expiresIn: "5m"    // 5 minutes
// expiresIn: "1h"    // 1 hour
// expiresIn: "12h"   // 12 hours
// expiresIn: "7d"    // 7 days
// expiresIn: 30s      // 30 seconds (number is interpreted as seconds)
// expiresIn: 3600    // 1 hour