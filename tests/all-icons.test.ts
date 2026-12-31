import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { after, before, describe, test } from "node:test";

import { config } from "../src/config";
import { get, startTestServer, type SuccessEnvelope, type TestServer } from "./helpers";

interface IconListItem {
    id: string;
    name: string;
    url: string;
}

describe("GET /api/icons/all", () => {
    let server: TestServer;

    before(async () => {
        server = await startTestServer();
    });

    after(async () => {
        await server.close();
    });

    test("returns the full icon list with the success envelope and cache header", async () => {
        const response = await get(server, "/api/icons/all");
        const body = await response.json() as SuccessEnvelope<IconListItem[]>;
        const files = await readdir(config.iconsDirectory);
        const svgFiles = files.filter((file) => file.endsWith(".svg"));
        const expectedIds = svgFiles.map((file) => file.replace(/\.svg$/, ""));

        assert.equal(response.status, 200);
        assert.equal(response.headers.get("content-type"), "application/json; charset=utf-8");
        assert.equal(
            response.headers.get("cache-control"),
            "public, s-maxage=21600, stale-while-revalidate=3600"
        );
        assert.equal(body.success, true);
        assert.equal(body.statusCode, 200);
        assert.equal(body.meta.requestId, response.headers.get("x-request-id"));
        assert.equal(new Date(body.meta.timestamp).toISOString(), body.meta.timestamp);
        assert.equal(body.meta.count, svgFiles.length);
        assert.equal(body.data.length, svgFiles.length);
        assert.deepEqual(body.data.map((icon) => icon.id), expectedIds);
        assert.equal(new Set(body.data.map((icon) => icon.id)).size, body.data.length);

        for (const icon of body.data) {
            assert.deepEqual(Object.keys(icon).sort(), ["id", "name", "url"]);
            assert.ok(icon.name.length > 0);
            assert.equal(icon.url, `${config.iconBaseUrl}/${icon.id}.svg`);
        }
    });

    test("returns expected metadata for known icons", async () => {
        const response = await get(server, "/api/icons/all");
        const body = await response.json() as SuccessEnvelope<IconListItem[]>;

        assert.deepEqual(body.data.find((icon) => icon.id === "typescript"), {
            id: "typescript",
            name: "TypeScript",
            url: "https://raw.githubusercontent.com/syvixor/skills-icons/refs/heads/main/icons/typescript.svg"
        });
        assert.deepEqual(body.data.find((icon) => icon.id === "nodejs"), {
            id: "nodejs",
            name: "Node.js",
            url: "https://raw.githubusercontent.com/syvixor/skills-icons/refs/heads/main/icons/nodejs.svg"
        });
    });
});
