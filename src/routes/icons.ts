import { Router } from "express";
import type { Request, Response } from "express";
import * as cheerio from "cheerio";
import fs from "node:fs/promises";
import path from "node:path";

import { config } from "../config";
import { resolveIconName } from "../data/short-names";
import { sendError, sendSuccess } from "../lib/http";
import { logger } from "../lib/logger";
import { generateSVG } from "../utils/svg";

export interface IconListItem {
    id: string;
    name: string;
    url: string;
}

const router = Router();
const iconsDirectory = path.resolve(config.iconsDirectory);

const getRadius = (radius: unknown): number => {
    const value = Number(radius) || config.radius.min;
    return Math.min(Math.max(value, config.radius.min), config.radius.max);
};

const getPerLine = (perline: unknown): number => {
    if (perline === undefined) {
        return config.perLine.default;
    }

    const perlineNumber = Number(perline);
    if (!Number.isNaN(perlineNumber) && perlineNumber > 0 && perlineNumber <= config.perLine.max) {
        return perlineNumber;
    }

    return config.perLine.default;
};

router.get("/icons", async (req: Request, res: Response) => {
    const { i, perline, radius = String(config.radius.default) } = req.query;

    if (!i || typeof i !== "string") {
        sendError(
            res,
            400,
            "MISSING_PARAMETER",
            "The request couldn't be understood or was missing required parameters.",
            { parameter: "i" }
        );
        return;
    }

    const radiusValue = getRadius(radius);
    const perlineValue = getPerLine(perline);
    const icons: string[] = [];

    for (const requestedIcon of i.split(",")) {
        const iconName = resolveIconName(requestedIcon.trim());
        const iconPath = path.resolve(iconsDirectory, `${iconName}.svg`);

        if (!iconPath.startsWith(`${iconsDirectory}${path.sep}`)) {
            continue;
        }

        try {
            const content = await fs.readFile(iconPath, "utf-8");
            icons.push(
                content.replace(
                    /<rect([^>]*)rx="(\d+)"/,
                    (_match, before: string) => `<rect${before}rx="${radiusValue}"`
                )
            );
        } catch {
            continue;
        }
    }

    if (icons.length === 0) {
        sendError(res, 404, "NOT_FOUND", "The requested resource could not be found.");
        return;
    }

    const svg = generateSVG(icons, perlineValue);

    res.setHeader("Content-Type", "image/svg+xml");
    res.setHeader("Cache-Control", config.cacheControl);
    res.status(200).send(svg);
});

router.get("/icons/all", async (_req: Request, res: Response) => {
    try {
        const files = await fs.readdir(iconsDirectory);
        const icons: IconListItem[] = [];

        for (const file of files) {
            if (!file.endsWith(".svg")) {
                continue;
            }

            const id = path.basename(file, ".svg");
            const content = await fs.readFile(path.join(iconsDirectory, file), "utf-8");
            const $ = cheerio.load(content, { xmlMode: true });
            const title = $("svg").attr("title") || id;

            icons.push({
                id,
                name: title,
                url: `${config.iconBaseUrl}/${id}.svg`
            });
        }

        res.setHeader("Cache-Control", config.allIconsCacheControl);
        sendSuccess(res, 200, icons, { count: icons.length });
    } catch (error) {
        logger.withTag("icons").error("Failed to list icons", error);
        sendError(res, 500, "INTERNAL_SERVER_ERROR", "An unexpected error occurred on the server.");
    }
});

export default router;
