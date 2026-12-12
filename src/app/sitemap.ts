import type { MetadataRoute } from "next";
import { studio } from "@/config/studio";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/contacto", "/privacidad"].map(path => ({url: `${studio.url}${path}`}));
}
