import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

export type ApiErrorCode =
    | "MISSING_PARAMETER"
    | "NOT_FOUND"
    | "INTERNAL_SERVER_ERROR";

export interface ApiMeta extends Record<string, unknown> {
    requestId: string;
    timestamp: string;
}

export interface ApiSuccessResponse<TData> {
    success: true;
    statusCode: number;
    data: TData;
    meta: ApiMeta;
}

export interface ApiErrorResponse {
    success: false;
    statusCode: number;
    error: {
        code: ApiErrorCode;
        message: string;
        details?: Record<string, unknown>;
    };
    meta: ApiMeta;
}

const REQUEST_ID_PATTERN = /^[a-zA-Z0-9._-]{1,128}$/;

const getRequestId = (res: Response): string => {
    const requestId = res.locals.requestId;
    return typeof requestId === "string" && requestId.length > 0 ? requestId : randomUUID();
};

const createMeta = (res: Response, extra?: Record<string, unknown>): ApiMeta => ({
    requestId: getRequestId(res),
    timestamp: new Date().toISOString(),
    ...extra
});

export const requestIdMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    const incomingRequestId = req.header("x-request-id")?.trim();
    const requestId = incomingRequestId && REQUEST_ID_PATTERN.test(incomingRequestId)
        ? incomingRequestId
        : randomUUID();

    res.locals.requestId = requestId;
    res.setHeader("X-Request-Id", requestId);
    next();
};

export const sendSuccess = <TData>(
    res: Response,
    statusCode: number,
    data: TData,
    meta?: Record<string, unknown>
): Response => {
    const body: ApiSuccessResponse<TData> = {
        success: true,
        statusCode,
        data,
        meta: createMeta(res, meta)
    };

    return res.status(statusCode).json(body);
};

export const sendError = (
    res: Response,
    statusCode: number,
    code: ApiErrorCode,
    message: string,
    details?: Record<string, unknown>
): Response => {
    const error: ApiErrorResponse["error"] = { code, message };

    if (details) {
        error.details = details;
    }

    const body: ApiErrorResponse = {
        success: false,
        statusCode,
        error,
        meta: createMeta(res)
    };

    return res.status(statusCode).json(body);
};
