import type { NextFunction, Request, Response } from "express";
import consola from "consola";
import { colors } from "consola/utils";

export const logger = consola;

const colorizeStatus = (statusCode: number): string => {
    const status = String(statusCode);

    if (statusCode >= 500) return colors.red(status);
    if (statusCode >= 400) return colors.yellow(status);
    if (statusCode >= 300) return colors.cyan(status);
    return colors.green(status);
};

const colorizeMethod = (method: string): string => {
    if (method === "GET" || method === "HEAD") return colors.cyan(method);
    if (method === "POST" || method === "PUT" || method === "PATCH") return colors.yellow(method);
    if (method === "DELETE") return colors.red(method);
    return colors.magenta(method);
};

export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
    const startedAt = performance.now();

    res.on("finish", () => {
        const duration = (performance.now() - startedAt).toFixed(2);
        const contentLength = res.getHeader("content-length");
        const size = typeof contentLength === "string" || typeof contentLength === "number"
            ? String(contentLength)
            : "-";
        const requestId = res.getHeader("x-request-id");
        const requestIdText = typeof requestId === "string" ? requestId : "-";

        const message = [
            colorizeMethod(req.method),
            colors.gray(req.originalUrl),
            colorizeStatus(res.statusCode),
            `${colors.yellow(duration)} ms`,
            colors.gray("-"),
            colors.gray(`${size} B`),
            colors.gray(requestIdText)
        ].join(" ");

        logger.withTag("http").log(message);
    });

    next();
};
