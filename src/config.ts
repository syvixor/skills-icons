import path from "node:path";

export const config = {
    port: Number(process.env.PORT) || 3000,
    iconsDirectory: path.join(__dirname, "../icons"),
    iconBaseUrl: "https://raw.githubusercontent.com/syvixor/skills-icons/refs/heads/main/icons",
    redirectUrl: "https://builder.syvixor.com",
    cacheControl: "public, s-maxage=86400, stale-while-revalidate=3600",
    allIconsCacheControl: "public, s-maxage=21600, stale-while-revalidate=3600",
    radius: {
        default: 40,
        min: 25,
        max: 85
    },
    perLine: {
        default: 15,
        max: 15
    }
} as const;
