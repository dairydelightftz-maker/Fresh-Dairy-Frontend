import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_LOGO_URL, SITE_NAME, SITE_URL } from "../config/seo";

const DEFAULT_TITLE = "Milk, Cheese, Curd, Ice Cream & Cakes | Fresh Dairy Delight";

const routeMeta = [
    {
        match: /^\/$/,
        title: DEFAULT_TITLE,
        description: SITE_DESCRIPTION,
        keywords: SITE_KEYWORDS,
    },
    {
        match: /^\/(shop|products)\/?$/,
        title: "Shop Milk, Cheese, Curd, Ice Cream & Cakes | Fresh Dairy Delight",
        description: "Browse milk, cheese, curd, ice cream, cakes, paneer and dairy desserts from The Fresh Dairy Delight FZE. Check product listings and ask us about availability.",
        keywords: SITE_KEYWORDS,
    },
    {
        match: /^\/about\/?$/,
        title: "Our Story | The Fresh Dairy Delight FZE",
        description: "Discover The Fresh Dairy Delight FZE and our range of dairy foods and desserts, including milk, cheese, curd, ice cream and cakes.",
        keywords: ["The Fresh Dairy Delight FZE", "dairy products", "milk", "cheese", "curd", "ice cream", "cakes"],
    },
    {
        match: /^\/offers\/?$/,
        title: "Dairy Products & Dessert Offers | Fresh Dairy Delight",
        description: "See current offers on products listed by The Fresh Dairy Delight FZE. Check each product for current price and availability.",
        keywords: ["dairy offers", "milk offers", "cheese offers", "ice cream offers", "The Fresh Dairy Delight FZE"],
    },
    {
        match: /^\/contact\/?$/,
        title: "Contact | The Fresh Dairy Delight FZE",
        description: "Call or WhatsApp The Fresh Dairy Delight FZE to ask about milk, cheese, curd, ice cream, cakes and current product availability.",
        keywords: ["contact Fresh Dairy Delight", "dairy product enquiries", "milk", "cheese", "ice cream"],
    },
    {
        match: /^\/single\//,
        title: "Dairy Product Details | The Fresh Dairy Delight FZE",
        description: "View product details, listed price and availability from The Fresh Dairy Delight FZE.",
        keywords: SITE_KEYWORDS,
    },
];

const PRIVATE_PATH = /^\/(admin-dashboard|admin-login|login|signup|forgot-password|reset-password|profile|checkout|checkoutpage|myorders|wishlist|unauthorized)(\/|$)/i;

function setMeta(attribute, value, content) {
    let element = document.head.querySelector(`meta[${attribute}="${value}"]`);
    if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, value);
        document.head.appendChild(element);
    }
    element.setAttribute("content", content);
}

export default function SeoHead() {
    const location = useLocation();

    useEffect(() => {
        const pathname = location.pathname || "/";
        const metadata = routeMeta.find((route) => route.match.test(pathname)) || {
            title: DEFAULT_TITLE,
            description: SITE_DESCRIPTION,
            keywords: SITE_KEYWORDS,
        };
        const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
        const canonicalPath = normalizedPath === "/products" ? "/shop" : normalizedPath;
        const canonicalUrl = new URL(canonicalPath, SITE_URL).toString();

        document.title = metadata.title;
        setMeta("name", "description", metadata.description);
        setMeta("name", "keywords", (metadata.keywords || SITE_KEYWORDS).join(", "));
        setMeta("name", "robots", PRIVATE_PATH.test(pathname) ? "noindex, nofollow" : "index, follow");
        setMeta("property", "og:title", metadata.title);
        setMeta("property", "og:description", metadata.description);
        setMeta("property", "og:url", canonicalUrl);
        if (!pathname.startsWith("/single/")) setMeta("property", "og:type", "website");
        setMeta("property", "og:image", SITE_LOGO_URL);
        setMeta("property", "og:image:alt", `${SITE_NAME} logo`);
        setMeta("property", "og:site_name", SITE_NAME);
        setMeta("name", "twitter:card", "summary_large_image");
        setMeta("name", "twitter:title", metadata.title);
        setMeta("name", "twitter:description", metadata.description);
        setMeta("name", "twitter:image", SITE_LOGO_URL);
        setMeta("name", "twitter:image:alt", `${SITE_NAME} logo`);

        let canonical = document.head.querySelector("link[rel=canonical]");
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.rel = "canonical";
            document.head.appendChild(canonical);
        }
        canonical.href = canonicalUrl;
    }, [location.pathname]);

    return null;
}
