import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { CLINIC } from "@/data/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: CLINIC.siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
