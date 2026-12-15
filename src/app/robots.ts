import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// Every crawler, AI search crawlers included (GPTBot, OAI-SearchBot, ClaudeBot,
// PerplexityBot, Google-Extended), may read the public site. The CMS and the
// form endpoints stay out; blog images are served under /api/blog-assets/.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/api/blog-assets/"],
      disallow: ["/admin/", "/api/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
