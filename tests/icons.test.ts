import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { after, before, describe, test } from "node:test";

import { get, startTestServer, type ErrorEnvelope, type TestServer } from "./helpers";

const readFixture = (name: string): Promise<string> =>
    readFile(path.join(__dirname, "fixtures", name), "utf-8");

describe("GET /api/icons", () => {
    let server: TestServer;

    before(async () => {
        server = await startTestServer();
    });

    after(async () => {
        await server.close();
    });

    test("returns the exact SVG for a single icon", async () => {
        const response = await get(server, "/api/icons?i=ts");

        assert.equal(response.status, 200);
        assert.equal(response.headers.get("content-type"), "image/svg+xml; charset=utf-8");
        assert.equal(
            response.headers.get("cache-control"),
            "public, s-maxage=86400, stale-while-revalidate=3600"
        );
        assert.equal(await response.text(), await readFixture("single-icon.svg"));
    });

    test("returns the exact SVG for multiple icons with perline and radius", async () => {
        const response = await get(server, "/api/icons?i=ts,node,react&perline=2&radius=70");

        assert.equal(response.status, 200);
        assert.equal(await response.text(), await readFixture("perline-radius.svg"));
    });

    test("returns the exact SVG for icons with gradients and styles", async () => {
        const response = await get(server, "/api/icons?i=openai,vercel");

        assert.equal(response.status, 200);
        assert.equal(await response.text(), await readFixture("gradients.svg"));
    });

    test("clamps a low radius to 25", async () => {
        const response = await get(server, "/api/icons?i=ts&radius=5");
        const body = await response.text();
        const boundary = await get(server, "/api/icons?i=ts&radius=25");

        assert.equal(response.status, 200);
        assert.match(body, /rx="25"/);
        assert.doesNotMatch(body, /rx="5"/);
        assert.equal(body, await boundary.text());
    });

    test("clamps a high radius to 85", async () => {
        const response = await get(server, "/api/icons?i=ts&radius=200");
        const body = await response.text();
        const boundary = await get(server, "/api/icons?i=ts&radius=85");

        assert.equal(response.status, 200);
        assert.match(body, /rx="85"/);
        assert.doesNotMatch(body, /rx="200"/);
        assert.equal(body, await boundary.text());
    });

    test("applies perline layout and falls back to the default for invalid values", async () => {
        const defaultResponse = await get(server, "/api/icons?i=ts,node,react");
        const defaultBody = await defaultResponse.text();

        assert.match(defaultBody, /translate\(0, 0\)/);
        assert.match(defaultBody, /translate\(300, 0\)/);
        assert.match(defaultBody, /translate\(600, 0\)/);

        const customResponse = await get(server, "/api/icons?i=ts,node,react&perline=2");
        const customBody = await customResponse.text();

        assert.equal(customResponse.status, 200);
        assert.match(customBody, /translate\(0, 0\)/);
        assert.match(customBody, /translate\(300, 0\)/);
        assert.match(customBody, /translate\(0, 300\)/);
        assert.doesNotMatch(customBody, /translate\(600, 0\)/);

        const invalidResponse = await get(server, "/api/icons?i=ts,node,react&perline=99");
        assert.equal(await invalidResponse.text(), defaultBody);
    });

    test("resolves short names to their icon files", async () => {
        const aliases: Array<[string, string]> = [
            ["ts", "typescript"],
            ["js", "javascript"],
            ["mongo", "mongodb"],
            ["gh", "github"],
            ["express", "expressjs"]
        ];

        for (const [shortName, fullName] of aliases) {
            const shortResponse = await get(server, `/api/icons?i=${shortName}`);
            const fullResponse = await get(server, `/api/icons?i=${fullName}`);

            assert.equal(shortResponse.status, 200, shortName);
            assert.equal(fullResponse.status, 200, fullName);
            assert.equal(await shortResponse.text(), await fullResponse.text(), shortName);
        }
    });

    test("returns a 400 error envelope when i is missing", async () => {
        const response = await get(server, "/api/icons");
        const body = await response.json() as ErrorEnvelope;

        assert.equal(response.status, 400);
        assert.equal(body.success, false);
        assert.equal(body.statusCode, 400);
        assert.equal(body.error.code, "MISSING_PARAMETER");
        assert.equal(
            body.error.message,
            "The request couldn't be understood or was missing required parameters."
        );
        assert.deepEqual(body.error.details, { parameter: "i" });
        assert.equal(body.meta.requestId, response.headers.get("x-request-id"));
    });

    test("returns a 404 error envelope when no requested icons exist", async () => {
        const response = await get(server, "/api/icons?i=doesnotexist");
        const body = await response.json() as ErrorEnvelope;

        assert.equal(response.status, 404);
        assert.equal(body.success, false);
        assert.equal(body.statusCode, 404);
        assert.equal(body.error.code, "NOT_FOUND");
        assert.equal(body.error.message, "The requested resource could not be found.");
        assert.equal(body.meta.requestId, response.headers.get("x-request-id"));
    });

    test("skips unknown icons when at least one requested icon exists", async () => {
        const response = await get(server, "/api/icons?i=doesnotexist,ts");

        assert.equal(response.status, 200);
        assert.equal(await response.text(), await readFixture("single-icon.svg"));
    });

    test("blocks path traversal attempts", async () => {
        const response = await get(server, `/api/icons?i=${encodeURIComponent("../package")}`);
        const body = await response.json() as ErrorEnvelope;

        assert.equal(response.status, 404);
        assert.equal(body.success, false);
        assert.equal(body.error.code, "NOT_FOUND");
    });
});
