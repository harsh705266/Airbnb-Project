class ExpressError extends Error {
    constructor(statusCode, message) {
        super(message);  // Pass the message to the Error constructor
        this.statusCode = statusCode;  // Store the status code
        this.message = message;  // Store the message
        this.stack = (new Error()).stack;  // Capture the stack trace (optional)
    }
}

module.exports = ExpressError;
