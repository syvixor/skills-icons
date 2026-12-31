import express from "express";
import type { Express, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";

import { config } from "./config";
import { requestIdMiddleware } from "./lib/http";
import { requestLogger } from "./lib/logger";
import { errorHandler, notFoundHandler } from "./middleware/error-handler";
import router from "./routes";

export const createApp = (): Express => {
    const app = express();

    app.use(express.json());
    app.use(helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                imgSrc: ["'self'", "data:", "blob:", "*"],
                connectSrc: ["'self'", "*"]
            }
        }
    }));
    app.use(cors({
        origin: "*",
        methods: ["GET", "HEAD"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true,
        optionsSuccessStatus: 200
    }));
    app.use(requestIdMiddleware);
    app.use(requestLogger);

    app.get("/", (_req: Request, res: Response) => {
        res.redirect(config.redirectUrl);
    });

    app.get("/builder", (_req: Request, res: Response) => {
        res.redirect(config.redirectUrl);
    });

    app.use((req: Request, res: Response, next) => {
        res.header("Access-Control-Allow-Origin", "*");
        res.header("Cross-Origin-Resource-Policy", "cross-origin");
        res.header("Cross-Origin-Embedder-Policy", "require-corp");
        if (req.path.endsWith(".svg")) {
            res.header("Content-Type", "image/svg+xml");
            res.header("Content-Security-Policy", "default-src 'self' data: 'unsafe-inline'");
        }
        next();
    });

    app.use("/api", router);
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
};

export const app = createApp();

export default app;
