import type { NextFunction, Request, Response } from "express";

import { sendError } from "../lib/http";
import { logger } from "../lib/logger";

export const notFoundHandler = (_req: Request, res: Response): void => {
    sendError(res, 404, "NOT_FOUND", "The requested resource could not be found.");
};

export const errorHandler = (
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    logger.withTag("error").error(`Unhandled error on ${req.method} ${req.originalUrl}`, error);

    if (res.headersSent) {
        next(error);
        return;
    }

    sendError(res, 500, "INTERNAL_SERVER_ERROR", "An unexpected error occurred on the server.");
};
