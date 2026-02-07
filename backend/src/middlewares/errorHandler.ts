import type { Request, Response, NextFunction } from "express";

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.headersSent) {
    return;
  }

  const status = err?.status || 500;
  const errorName = err?.name || "ServerError";

  res.status(status).json({
    error: errorName,
    message: err?.message || "Unexpected error",
  });
};

export default errorHandler;
