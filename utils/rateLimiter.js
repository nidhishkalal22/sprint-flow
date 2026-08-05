class FixedWindowRateLimiter {
    constructor(limit, windowSize) {
        this.limit = limit;
        this.windowSize = windowSize;
        this.users = new Map();
    }

    request(userId) {
        const currentWindow = Math.floor(Date.now() / this.windowSize);

        if (!this.users.has(userId)) {
            this.users.set(userId, {
                currentWindow,
                count: 1
            });

            return true;
        }

        const user = this.users.get(userId);

        if (user.currentWindow === currentWindow) {
            if (user.count < this.limit) {
                user.count++;
                return true;
            }

            return false;
        }

        user.currentWindow = currentWindow;
        user.count = 1;

        return true;
    }
}

module.exports = FixedWindowRateLimiter;