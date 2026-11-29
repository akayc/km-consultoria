import type { MetadataRoute } from "next";
import { privacyPath, site, termsPath } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", privacyPath, termsPath].map((path) => ({ url: new URL(path, site.url).href }));
}
