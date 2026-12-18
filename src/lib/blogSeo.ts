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
    title: "What Is Parging? Why Foundation Parging Fails in Calgary",
    description:
      "What parging is, why foundation parging cracks and peels in Calgary, when it points to a bigger problem, and how it's properly re-parged.",
  },
  "outdoor-fireplace-vs-fire-pit-calgary": {
    title: "Outdoor Fireplace vs Fire Pit: Which Suits Your Calgary Yard?",
    description:
      "How an outdoor fireplace and a fire pit compare on smoke, wind, heat, space and Calgary's fire pit rules, wood or gas, and which one suits your backyard.",
  },
  "retaining-wall-ideas-calgary": {
    title: "Retaining Wall Ideas for Sloped Calgary Yards",
    description:
      "Terraces, seating walls, curves, built-in steps and planters for sloped Calgary yards, plus block vs stone vs concrete and what keeps a wall standing.",
  },
  "foundation-cracks-calgary": {
    title: "Foundation Crack Repair in Calgary: Which Cracks Matter",
    description:
      "Which foundation cracks are normal shrinkage and which point to movement, how to monitor a crack, and how each type is repaired, from injection to reinforcement.",
  },
  "signs-of-foundation-masonry-failure-causes-solutions": {
    title: "Signs Your Foundation Masonry Needs Help Right Away",
    description:
      "From hairline cracks to shifting walls, here are the early warning signs of foundation masonry failure and the common causes and issues behind each one.",
  },
  "stone-fireplace-in-calgary-types-costs-how-to-choose-a-builder": {
    title: "Stone Fireplaces in Calgary: Types, Costs & Choosing a Builder",
    description:
      "Full masonry or stone over an existing fireplace? Wood, gas or electric, natural or manufactured stone, Calgary permits, costs and choosing a builder.",
  },
  "outdoor-kitchen-ideas-calgary": {
    title: "Outdoor Kitchen Ideas for Calgary: Layouts, BBQ Islands & More",
  },
};

export function getBlogSeoOverride(slug: string) {
  return blogSeoOverrides[slug];
}
