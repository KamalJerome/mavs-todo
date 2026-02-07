import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";

const normalizeQuery = (query: Record<string, any>) => {
  const normalized: Record<string, any> = {};
  for (const [key, value] of Object.entries(query)) {
    normalized[key] = Array.isArray(value) ? value[0] : value;
  }
  return normalized;
};

const validate = (schema: ZodType, source: "body" | "query" = "body") => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const raw = (req as any)[source] ?? {};
      const payload = source === "query" ? normalizeQuery(raw) : raw;
      const data = schema.parse(payload);
      (req as any)[source] = data;
      next();
    } catch (err: any) {
      return res.status(400).json({
        error: "ValidationError",
        message: err?.errors?.[0]?.message || "Invalid request data",
        details: err?.errors,
      });
    }
  };
};


export default validate;
