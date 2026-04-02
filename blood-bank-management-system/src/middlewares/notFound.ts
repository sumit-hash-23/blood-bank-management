import type { Request, Response, NextFunction } from "express";

export function notFound(_req: Request, _res: Response, next: NextFunction) {
  const err = new Error("Route not found");
  (err as any).statusCode = 404;
  next(err);
}
