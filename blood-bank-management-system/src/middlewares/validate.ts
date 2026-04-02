import type { Request, Response, NextFunction } from "express";
import { z } from "zod";

type RequestParts = { body?: unknown; query?: unknown; params?: unknown };

export const validate =
  <T extends RequestParts>(schema: z.ZodType<T>) =>
    (req: Request, _res: Response, next: NextFunction) => {
      const result = schema.safeParse({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      if (!result.success) {
        const details = result.error.issues.map((i) => i.message);
        const err: any = new Error(`Validation failed: ${details.join(", ")}`);
        err.statusCode = 400;
        err.details = details;
        return next(err);
      }

      if (result.data.body !== undefined && req.body && typeof req.body === "object") {
        Object.keys(req.body).forEach((k) => delete (req.body as any)[k]);
        Object.assign(req.body as any, result.data.body);
      }

      if (result.data.query !== undefined && req.query && typeof req.query === "object") {
        Object.keys(req.query as any).forEach((k) => delete (req.query as any)[k]);
        Object.assign(req.query as any, result.data.query);
      }

      if (result.data.params !== undefined && req.params && typeof req.params === "object") {
        Object.keys(req.params).forEach((k) => delete (req.params as any)[k]);
        Object.assign(req.params as any, result.data.params);
      }

      return next();
    };

