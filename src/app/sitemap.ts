import { MetadataRoute } from "next";
import { siteMetadata } from "@/data/siteMetadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "bookshelf", "pondering", "resume"].map((route) => ({
    url: `${siteMetadata.siteUrl}/${route}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));
}
