import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://satyam-portfolio-kappa.vercel.app/sitemap.xml",
  };
}
