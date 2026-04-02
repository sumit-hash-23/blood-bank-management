import type { Request, Response, NextFunction } from "express";
import { logger } from "../logger/index.js";

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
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
