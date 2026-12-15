import { chimneyRepairAreas } from "@/lib/chimneyRepairAreas";
import { getPublishedBlogs } from "@/lib/cmsBlogs";
import { servicePages } from "@/lib/schema";
import { contact, siteConfig } from "@/lib/site";

// /llms.txt (llmstxt.org): a plain summary of the business and its key pages
// for AI assistants and AI search tools. Built from the same data as the pages,
// so it stays current as services and blog posts change.
export const dynamic = "force-dynamic";

export async function GET() {
  const url = (path: string) => `${siteConfig.url}${path}`;
  const posts = await getPublishedBlogs();

  const services = Object.entries(servicePages).map(
    ([path, page]) => `- [${page.name}](${url(path)}): ${page.description}`,
  );
  const towns = chimneyRepairAreas.map(
    (area) => `- [Chimney Repair in ${area.name}](${url(`/calgary/chimney-repair/${area.slug}/`)})`,
  );
  const guides = posts.map((post) => `- [${post.title}](${url(`/blogs/${post.slug}/`)}): ${post.excerpt}`);

  const body = `# ${siteConfig.name}

> ${siteConfig.name} is a masonry contractor in Calgary, Alberta. It repairs and restores brick, stone, chimneys and foundations, and builds fireplaces, fire pits, pizza ovens, outdoor kitchens, patios, retaining walls and stone veneer for homes and commercial properties in Calgary and nearby Alberta towns.

- Address: ${contact.address}
- Phone: ${contact.phoneLabel}
- Email: ${contact.email}
- Service area: Calgary, plus chimney repair in ${chimneyRepairAreas.map((area) => area.name).join(", ")}
- Quotes: given after a site visit: ${url("/request-quote/")}

## Services

${services.join("\n")}

## Chimney repair outside Calgary

${towns.join("\n")}

## Guides

${guides.join("\n")}

## About

- [About ${siteConfig.name}](${url("/about-us/")})
- [Contact](${url("/contact-us/")})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
