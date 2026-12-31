import { once } from "node:events";

import app from "../src/app";
import { logger } from "../src/lib/logger";

logger.level = 0;

export interface TestServer {
    baseUrl: string;
    close: () => Promise<void>;
}

export interface SuccessEnvelope<TData> {
    success: true;
    statusCode: number;
    data: TData;
    meta: {
        requestId: string;
        timestamp: string;
        count?: number;
    };
}

export interface ErrorEnvelope {
    success: false;
    statusCode: number;
    error: {
        code: string;
        message: string;
        details?: Record<string, unknown>;
    };
    meta: {
        requestId: string;
        timestamp: string;
    };
}

export const startTestServer = async (): Promise<TestServer> => {
    const server = app.listen(0, "127.0.0.1");
    await once(server, "listening");

    const address = server.address();
    if (address === null || typeof address === "string") {
        throw new Error("Failed to resolve test server address");
    }

    return {
        baseUrl: `http://127.0.0.1:${address.port}`,
        close: async () => {
            await new Promise<void>((resolve, reject) => {
                server.close((error) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve();
                    }
                });
                server.closeAllConnections();
            });
        }
    };
};

export const get = (server: TestServer, path: string, init?: RequestInit): Promise<Response> =>
    fetch(`${server.baseUrl}${path}`, init);
