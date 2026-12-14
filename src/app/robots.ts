import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { CLINIC, DEMO_MODE } from "@/data/clinic";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", ...(DEMO_MODE ? { disallow: "/" } : { allow: "/" }) }, sitemap: `${CLINIC.siteUrl}/sitemap.xml` };
}
