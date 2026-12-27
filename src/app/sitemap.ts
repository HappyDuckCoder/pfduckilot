import type { MetadataRoute } from "next";
import { SITE_URL, projects } from "@/lib/portfolio";

const sitemap = (): MetadataRoute.Sitemap => [
  { url: SITE_URL },
  ...projects.map(({ slug }) => ({ url: `${SITE_URL}/project/${slug}` })),
];

export default sitemap;
