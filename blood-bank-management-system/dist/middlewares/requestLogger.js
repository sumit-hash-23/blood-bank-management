import { logger } from "../logger/index.js";
export function requestLogger(req, res, next) {
    const start = Date.now();
    res.on("finish", () => {
        const durationMs = Date.now() - start;
        logger.info("http_request", {
            method: req.method,
            path: req.originalUrl,
            statusCode: res.statusCode,
            durationMs,
            ip: req.ip,
        });
    });
    next();
}
//# sourceMappingURL=requestLogger.js.map