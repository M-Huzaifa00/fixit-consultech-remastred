import type { MetadataRoute } from "next";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";

const pages = [
  routes.home,
  routes.about,
  routes.pricing,
  routes.bookkeeping,
  routes.saas,
  routes.houston,
  routes.resources,
  routes.seriesA,
  routes.consultation,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority: path === routes.home ? 1 : 0.7,
  }));
}
