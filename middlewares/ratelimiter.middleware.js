const FixedWindowRateLimiter = require("../utils/rateLimiter");

function createRateLimiter(limit, windowSize) {
    const limiter = new FixedWindowRateLimiter(limit, windowSize);

    return (req, res, next) => {
        // Choose an identifier
        const userId = req.user?.id || req.ip;

        if (limiter.request(userId)) {
            return next();
        }

        return res.status(429).json({
            message: "Too many requests. Please try again later."
        });
    };
}

module.exports = createRateLimiter;