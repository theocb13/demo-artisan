import type { MetadataRoute } from "next";
import { company } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: company.url, changeFrequency: "monthly", priority: 1 },
    { url: `${company.url}/mentions-legales`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
