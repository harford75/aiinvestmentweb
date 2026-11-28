import type { MetadataRoute } from "next";

const BASE = "https://www.aiinvestmentweb.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/news`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/strategies`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/login`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${BASE}/signup`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];
}
