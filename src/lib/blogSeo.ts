export interface BlogSeoOverride {
  title: string;
  /** Falls back to the post's excerpt when left out. */
  description?: string;
}

/**
 * Search-optimised title/description per blog slug.
 *
 * Blog posts live in the CMS, where the editorial title and excerpt are written
 * for readers on the page rather than for a search result. When a slug is listed
 * here these values are used for the page metadata instead; every other post
 * falls back to its CMS title and excerpt.
 */
export const blogSeoOverrides: Record<string, BlogSeoOverride> = {
  "building-a-brick-pizza-oven-materials-costs-what-makes-one-last": {
    title: "Building a Brick Pizza Oven in Calgary: Materials & Costs",
  },
  "natural-vs-manufactured-stone-veneer-what-s-the-difference-for-calgary-homes": {
    title: "Natural vs Manufactured Stone Veneer for Calgary Homes",
    description:
      "Natural or manufactured stone veneer? How they compare on cost, weight, looks and Calgary weather, and which suits your exterior or fireplace.",
  },
  "how-to-seal-a-masonry-patio-a-diy-guide": {
    title: "How to Properly Seal a Masonry Patio Before Winter",
    description:
      "This guide walks through the tools, timing and steps needed to protect a stone or brick patio from moisture, staining and long term winter freeze damage.",
  },
  "maintaining-a-100-year-old-chimney-in-calgary": {
    title: "Caring for a Century Old Chimney in Your Calgary Home",
    description:
      "Older chimneys face unique problems that newer builds do not. Here is what to expect during an inspection and how a full masonry restoration typically works.",
  },
  "chimney-crown-vs-chimney-cap-calgary": {
    title: "Chimney Crown vs Chimney Cap: Repair Guide for Calgary",
    description:
      "What a chimney crown and cap each do, how they crack and fail in Calgary freeze-thaw weather, and when they need sealing, repair or replacement.",
  },
  "chimney-rebuild-or-repair-calgary": {
    title: "Chimney Rebuild or Repair? How to Tell in Calgary",
    description:
      "When a chimney needs a partial or full rebuild instead of a repair, what a rebuild involves step by step, and the flashing and crown work that goes with it.",
  },
  "tuckpointing-repointing-calgary": {
    title: "Tuckpointing & Repointing in Calgary: When You Need It",
    description:
      "How to tell when mortar joints need repointing, how the work is done, and why matching the mortar to older Calgary brick matters so much.",
  },
  "parging-repair-calgary": {
    title: "Parging Repair in Calgary: Why Foundation Parging Fails",
    description:
      "Why foundation parging cracks and peels in Calgary, when it points to a bigger foundation problem, and how it's properly removed and re-parged.",
  },
  "signs-of-foundation-masonry-failure-causes-solutions": {
    title: "Signs Your Foundation Masonry Needs Help Right Away",
    description:
      "From hairline cracks to shifting walls, here are the early warning signs of foundation masonry failure and the common causes and issues behind each one.",
  },
};

export function getBlogSeoOverride(slug: string) {
  return blogSeoOverrides[slug];
}
