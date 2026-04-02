import { logger } from "../logger/index.js";
export function errorHandler(err, _req, res, _next) {
    const statusCode = err?.statusCode ?? 500;
    logger.error("unhandled_error", {
        statusCode,
        message: err?.message,
        details: err?.details,
        stack: err?.stack,
    });
    res.status(statusCode).json({
        error: {
            message: statusCode === 500 ? "Internal Server Error" : err.message,
            details: err?.details,
        },
    });
}
//# sourceMappingURL=errorHandler.js.map