import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { alanlar } from "@/content/alanlar";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/on-gorusme`, changeFrequency: "yearly", priority: 0.9 },
    { url: `${site.url}/calisma-alanlari`, changeFrequency: "monthly", priority: 0.8 },
    ...alanlar.map((a) => ({
      url: `${site.url}/calisma-alanlari/${a.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...["kvkk", "gizlilik", "cerez"].map((yol) => ({
      url: `${site.url}/${yol}`,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
