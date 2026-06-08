import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://tictaclogistic.co.tz";
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/#services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/#about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/#coverage`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/#contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];
}
