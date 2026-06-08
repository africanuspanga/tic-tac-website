import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://tictaclogistic.co.tz/sitemap.xml",
    host: "https://tictaclogistic.co.tz",
  };
}
