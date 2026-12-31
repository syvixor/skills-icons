import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { generateSVG } from "../src/utils/svg";

describe("generateSVG", () => {
    test("calculates dimensions for a single icon", () => {
        const svg = generateSVG(["<svg><rect /></svg>"]);

        assert.match(svg, /^<svg width="48" height="48" viewBox="0 0 256 256"/);
        assert.match(svg, /<g transform="translate\(0, 0\)">/);
    });

    test("lays out icons across rows using perLine", () => {
        const icons = ["<svg />", "<svg />", "<svg />", "<svg />", "<svg />"];
        const svg = generateSVG(icons, 2);

        assert.match(svg, /width="104.25" height="160.5" viewBox="0 0 556 856"/);
        assert.match(svg, /translate\(0, 0\)/);
        assert.match(svg, /translate\(300, 0\)/);
        assert.match(svg, /translate\(0, 300\)/);
        assert.match(svg, /translate\(300, 300\)/);
        assert.match(svg, /translate\(0, 600\)/);
    });

    test("scopes gradient IDs per icon and moves gradients into defs", () => {
        const gradientIcon = '<svg><defs><linearGradient id="grad"><stop /></linearGradient></defs><rect fill="url(#grad)" /></svg>';
        const radialIcon = '<svg><defs><radialGradient id="radial"><stop /></radialGradient></defs><path fill="url(#radial)" /></svg>';
        const svg = generateSVG([gradientIcon, gradientIcon, radialIcon], 2);

        assert.match(svg, /<linearGradient id="icon_0_grad">/);
        assert.match(svg, /<linearGradient id="icon_1_grad">/);
        assert.match(svg, /<radialGradient id="icon_2_radial">/);
        assert.match(svg, /fill="url\(#icon_0_grad\)"/);
        assert.match(svg, /fill="url\(#icon_1_grad\)"/);
        assert.match(svg, /fill="url\(#icon_2_radial\)"/);
        assert.doesNotMatch(svg, /url\(#grad\)/);
        assert.doesNotMatch(svg, /url\(#radial\)/);
    });
});
