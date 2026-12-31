import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";

import { get, startTestServer, type ErrorEnvelope, type TestServer } from "./helpers";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe("application routing and middleware", () => {
    let server: TestServer;

    before(async () => {
        server = await startTestServer();
    });

    after(async () => {
        await server.close();
    });

    test("redirects / to the builder", async () => {
        const response = await get(server, "/", { redirect: "manual" });

        assert.equal(response.status, 302);
        assert.equal(response.headers.get("location"), "https://builder.syvixor.com");
    });

    test("redirects /builder to the builder site", async () => {
        const response = await get(server, "/builder", { redirect: "manual" });

        assert.equal(response.status, 302);
        assert.equal(response.headers.get("location"), "https://builder.syvixor.com");
    });

    test("returns a structured 404 for unknown routes", async () => {
        const response = await get(server, "/nope");
        const body = await response.json() as ErrorEnvelope;
        const requestId = response.headers.get("x-request-id");

        assert.equal(response.status, 404);
        assert.equal(response.headers.get("content-type"), "application/json; charset=utf-8");
        assert.equal(body.success, false);
        assert.equal(body.statusCode, 404);
        assert.equal(body.error.code, "NOT_FOUND");
        assert.equal(body.error.message, "The requested resource could not be found.");
        assert.equal(body.meta.requestId, requestId);
        assert.match(body.meta.requestId, UUID_PATTERN);
        assert.equal(new Date(body.meta.timestamp).toISOString(), body.meta.timestamp);
    });

    test("generates an X-Request-Id when none is provided", async () => {
        const response = await get(server, "/nope");
        const body = await response.json() as ErrorEnvelope;

        assert.match(response.headers.get("x-request-id") ?? "", UUID_PATTERN);
        assert.equal(body.meta.requestId, response.headers.get("x-request-id"));
    });

    test("preserves a valid incoming X-Request-Id", async () => {
        const requestId = "test-request-123";
        const response = await get(server, "/nope", {
            headers: { "x-request-id": requestId }
        });
        const body = await response.json() as ErrorEnvelope;

        assert.equal(response.headers.get("x-request-id"), requestId);
        assert.equal(body.meta.requestId, requestId);
    });

    test("replaces an invalid incoming X-Request-Id", async () => {
        const response = await get(server, "/nope", {
            headers: { "x-request-id": "invalid id with spaces" }
        });
        const body = await response.json() as ErrorEnvelope;

        assert.match(body.meta.requestId, UUID_PATTERN);
        assert.notEqual(body.meta.requestId, "invalid id with spaces");
        assert.equal(body.meta.requestId, response.headers.get("x-request-id"));
    });

    test("applies CORS and security headers", async () => {
        const response = await get(server, "/api/icons?i=ts");

        assert.equal(response.status, 200);
        assert.equal(response.headers.get("access-control-allow-origin"), "*");
        assert.equal(response.headers.get("cross-origin-resource-policy"), "cross-origin");
        assert.equal(response.headers.get("cross-origin-embedder-policy"), "require-corp");
        assert.equal(response.headers.get("x-content-type-options"), "nosniff");
        assert.match(response.headers.get("content-security-policy") ?? "", /default-src 'self'/);
    });
});
