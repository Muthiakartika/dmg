import type { CmsBlog } from "./cmsBlogs";
import { siteConfig } from "./site";

// schema.org data for blog posts. The publisher is the `#organization` node
// in the root layout.

const organizationId = `${siteConfig.url}/#organization`;

interface BlogFaq {
  question: string;
  answer: string;
}

const entities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

/** Visible text of an HTML fragment. */
function htmlToText(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
      if (code[0] === "#") {
        const value =
          code[1].toLowerCase() === "x"
            ? Number.parseInt(code.slice(2), 16)
            : Number.parseInt(code.slice(1), 10);
        return Number.isFinite(value) ? String.fromCodePoint(value) : match;
      }
      return entities[code.toLowerCase()] ?? match;
    })
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Questions and answers from the post's FAQ section: the h3 headings under an
 * h2 that names FAQs anywhere in it, such as "Frequently asked questions" or
 * "Outdoor Kitchen FAQs", each answered by the text up to the next h3. Posts
 * without that section return none.
 */
export function blogFaqs(contentHtml: string): BlogFaq[] {
  const sections = contentHtml.split(/<h2[^>]*>/i).slice(1);
  const faqSection = sections.find((section) =>
    /\b(frequently asked questions|faqs?)\b/i.test(htmlToText(section.split(/<\/h2>/i)[0])),
  );
  if (!faqSection) {
    return [];
  }

  return faqSection
    .split(/<h3[^>]*>/i)
    .slice(1)
    .map((block) => {
      const [question, answer = ""] = block.split(/<\/h3>/i);
      return { question: htmlToText(question), answer: htmlToText(answer) };
    })
    .filter((faq) => faq.question && faq.answer);
}

export function blogFaqSchema(faqs: readonly BlogFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

function absoluteUrl(path: string) {
  return /^https?:\/\//i.test(path) ? path : `${siteConfig.url}${path}`;
}

/** BlogPosting for one post, written and published by DMG Masonry. */
export function blogPostingSchema(post: CmsBlog) {
  const url = `${siteConfig.url}/blogs/${post.slug}/`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: post.title,
    description: post.excerpt,
    ...(post.coverImage ? { image: absoluteUrl(post.coverImage) } : {}),
    articleSection: post.category,
    datePublished: post.publishedAt ?? post.createdAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
    },
    publisher: { "@id": organizationId },
    inLanguage: siteConfig.language,
    wordCount: htmlToText(post.contentHtml).split(" ").filter(Boolean).length,
  };
}
