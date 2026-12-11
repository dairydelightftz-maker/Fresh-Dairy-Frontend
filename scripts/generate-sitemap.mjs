import { writeFile } from "node:fs/promises";
import { getProductDetailsPath } from "../src/utils/productUrl.js";
import { SITE_URL } from "../src/config/seo.js";

const pagePaths = ["/", "/shop", "/offers", "/about"];
const pageSize = 100;
const maxPages = 100;
const apiBase = String(
    process.env.SITEMAP_API_BASE_URL
        || process.env.VITE_API_BASE_URL
        || process.env.VITE_API_URL
        || "",
).trim().replace(/\/+$/, "");

function escapeXml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&apos;");
}

async function fetchProductPaths() {
    if (!apiBase) return [];

    const base = new URL(`${apiBase}/`);
    if (base.protocol !== "https:") {
        throw new Error("The sitemap API URL must use HTTPS.");
    }

    const endpoint = new URL("products/", base);
    const productPaths = new Set();

    for (let page = 1; page <= maxPages; page += 1) {
        const pageUrl = new URL(endpoint);
        pageUrl.searchParams.set("page", String(page));
        pageUrl.searchParams.set("page_size", String(pageSize));

        const response = await fetch(pageUrl, { signal: AbortSignal.timeout(8000) });
        if (!response.ok) throw new Error(`Product API returned HTTP ${response.status}.`);

        const payload = await response.json();
        const results = Array.isArray(payload)
            ? payload
            : Array.isArray(payload?.results)
                ? payload.results
                : [];

        results.forEach((product) => {
            if (!product?.id && product?.id !== 0) return;
            if (product.is_active === false) return;
            productPaths.add(getProductDetailsPath(product));
        });

        if (Array.isArray(payload) || !payload?.next || results.length === 0) break;
    }

    return [...productPaths];
}

async function main() {
    const urls = new Set(pagePaths.map((path) => new URL(path, SITE_URL).href));

    try {
        const productPaths = await fetchProductPaths();
        productPaths.forEach((path) => urls.add(new URL(path, SITE_URL).href));
        if (productPaths.length) {
            console.info(`Added ${productPaths.length} product URLs to sitemap.`);
        }
    } catch (error) {
        console.warn(`Product URLs were not added to the sitemap: ${error.message}`);
    }

    const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...[...urls].map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
        "</urlset>",
        "",
    ].join("\n");

    await writeFile(new URL("../dist/sitemap.xml", import.meta.url), sitemap, "utf8");
    console.info(`Wrote ${urls.size} URLs to dist/sitemap.xml.`);
}

main();
