import type { MetadataRoute } from "next";
import { villages } from "@/data/villages";

const SITE_URL = "https://huecraft.vn";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    const staticPages: MetadataRoute.Sitemap = [
        { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
        { url: `${SITE_URL}/home`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
        { url: `${SITE_URL}/map`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ];

    const villagePages: MetadataRoute.Sitemap = villages.map((v) => ({
        url: `${SITE_URL}/village/${v.id}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    return [...staticPages, ...villagePages];
}
