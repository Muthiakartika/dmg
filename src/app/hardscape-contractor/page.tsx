import Navbar from "@/components/Layout/Navbar";
import JsonLd from "@/components/UI/JsonLd";
import PageTitle from "@/components/Sections/PageTitle";
import ContactSection from "@/components/Contact/ContactSection";
import ServiceDetailsContent from "@/components/Services/ServiceDetailsContent";
import Footer from "@/components/Layout/Footer";
import ProcessSteps from "@/components/Sections/ProcessSteps";
import ServiceGallery from "@/components/Services/ServiceGallery";
import WhyChooseUs from "@/components/Services/WhyChooseUs";
import FaqSection from "@/components/Sections/FaqSection";
import MaterialsSection from "@/components/Services/MaterialsSection";
import type { ContentSection } from "@/components/Services/ContentSections";
import { servicePageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

// Data FAQ khusus untuk halaman Hardscape Contractor
const hardscapeFaqs = [
  {
    uuid: "faq-hardscape-1",
    question: "What hardscape services do you provide?",
    answers: [
      "Patios, walkways, retaining walls, driveways, outdoor kitchens and other outdoor stone features. We also repair and upgrade existing hardscape.",
    ],
  },
  {
    uuid: "faq-hardscape-2",
    question: "What's the difference between hardscaping and landscaping?",
    answers: [
      "Hardscaping is the built part of an outdoor space: patios, walkways, retaining walls, steps and stone features. Landscaping usually means the planted part: lawn, beds, trees and shrubs. Most yards need both; we build the hardscape, so the planting has a solid, well-drained structure around it.",
    ],
  },
  {
    uuid: "faq-hardscape-3",
    question: "What materials are used for hardscape construction?",
    answers: [
      "Natural stone, stone veneer, concrete pavers and other masonry products. We choose based on performance, appearance and how well they handle Calgary's climate.",
    ],
  },
  {
    uuid: "faq-hardscape-4",
    question: "Do you repair existing hardscape structures?",
    answers: [
      "Yes. We look at existing patios, pathways and retaining walls, find the problem and recommend a repair or upgrade. That can include small brick or stone patch repairs.",
    ],
  },
  {
    uuid: "faq-hardscape-5",
    question: "How long does a hardscape project usually take?",
    answers: [
      "It depends on size, how complex the design is and the site conditions. We give you a clear schedule from the start so you know what to expect.",
    ],
  },
  {
    uuid: "faq-hardscape-6",
    question: "Do you build outdoor kitchens or BBQ areas as part of your hardscape services?",
    answers: [
      "Yes. We can design an outdoor kitchen or BBQ area alongside your patio and seating, so it all works as one outdoor space.",
    ],
  },
  {
    uuid: "faq-hardscape-7",
    question: "Can you help seal or maintain an existing patio?",
    answers: [
      "Yes. We can look at an existing patio and recommend the right sealing, repair or maintenance to protect it from Calgary's freeze-thaw winters.",
    ],
  },
  {
    uuid: "faq-hardscape-8",
    question: "How long does it take to build a retaining wall in Calgary?",
    answers: [
      "Most retaining walls in Calgary take one to a few weeks, depending on length, height and site conditions. We'll give you a more specific estimate once we've seen your property. See our [retaining wall construction](/calgary/retaining-wall-construction/) page for more.",
    ],
  },
  {
    uuid: "faq-hardscape-9",
    question: "When is the best time for hardscaping in Calgary?",
    answers: [
      "From spring, once the ground thaws, to late fall before it freezes. The busiest months book up early, so planning and quoting over the winter is the best way to get a spring start.",
    ],
  },
  {
    uuid: "faq-hardscape-10",
    question: "Do I need a permit for hardscaping in Calgary?",
    answers: [
      "Most patios and walkways don't need one. Retaining walls holding back 1.2 m or more, gas lines for fire features and kitchens, and roofed structures do. New grading also mustn't send water onto a neighbour's property. We'll tell you what your project needs before work starts.",
    ],
  },
];

// Material hardscape - section tanya-jawab baru (AEO)
const hardscapeMaterials = [
  {
    title: "Concrete pavers",
    text: "Interlocking pavers are the most common hardscape surface in Calgary. They flex slightly with ground movement instead of cracking, and individual units can be lifted and reset if a section settles.",
  },
  {
    title: "Natural stone",
    text: "Flagstone and quarried stone give a less uniform, more organic surface. Every piece is different, so it takes longer to lay, but the result does not repeat the way a manufactured pattern does.",
  },
  {
    title: "Segmental retaining wall block",
    text: "Engineered block systems are used for most retaining walls. They lock together, allow drainage through the wall, and can be stepped or curved to follow a slope.",
  },
  {
    title: "Stone veneer over block",
    text: "Where a wall or outdoor kitchen base needs to match the house, we build in block and clad the face in stone veneer. It is the usual way to get a natural stone appearance on a structural element.",
  },
  {
    title: "How do you choose between them?",
    text: "Material choice comes down to how the space is used, how much ground movement the site has, what the house is finished in, and budget. We walk through options against your actual property rather than recommending one material for every job.",
  },
];

const hardscapeFeatures = [
  {
    icon: "flaticon-houses",
    title: "Patios",
    text: "[A well-built patio](/patio-stone-installation/) is a durable, low-maintenance place to spend time outside, finished in materials chosen for Calgary's climate.",
  },
  {
    icon: "flaticon-facade",
    title: "Retaining Walls",
    text: "[Retaining walls](/calgary/retaining-wall-construction/) manage changes in ground level and support sloped areas, and they can look natural as well as hold the soil. We also build walkways, driveways and other stone features as part of a complete plan for your property.",
  },
];

// Tahapan proses spesifik untuk Hardscape Contractor
const hardscapeProcessSteps = [
  {
    image: "/images/services/service/hardscape_constructor/2.webp",
    title: "Evaluate The Project Area",
    text: "We look at the site conditions and the layout.",
  },
  {
    image: "/images/services/service/hardscape_constructor/3.webp",
    title: "Prepare The Base",
    text: "Grading and base preparation make the surface stable for the long term.",
  },
  {
    image: "/images/services/service/hardscape_constructor/4.webp",
    title: "Install The Features",
    text: "We build the surfaces and structures in durable masonry.",
  },
  {
    image: "/images/services/service/hardscape_constructor/5.webp",
    title: "Refine The Final Result",
    text: "We finish the details so it works well and looks good.",
  },
];

// Overview spesifik untuk Hardscape Contractor
const hardscapeOverviewItems = [
  {
    image: "/images/services/service/hardscape_constructor/6.webp",
    titleNormal: "Custom Stone",
    titleHighlight: "Patios",
  },
  {
    image: "/images/services/service/hardscape_constructor/7.webp",
    titleNormal: "Structural",
    titleHighlight: "Retaining Walls",
  }
];

const hardscapeSections: ContentSection[] = [
  {
    heading: "Hardscaping Ideas for Calgary Yards",
    blocks: [
      { type: "h3", title: "Terraces on a sloped yard", text: "Low [retaining walls](/calgary/retaining-wall-construction/) turn a slope into level terraces for a patio, lawn or garden beds, and stop soil washing down toward the house." },
      { type: "h3", title: "Walkways and steps", text: "A stone or paver path from the driveway, gate or back door, with wide, even steps where the grade changes. Built on the same base as a patio, so it doesn't heave." },
      { type: "h3", title: "Seating walls", text: "A wall at seat height around a patio or fire pit gives permanent seating and defines the space without fencing it in." },
      { type: "h3", title: "Fire and cooking features", text: "A [fire pit](/calgary/custom-fire-pits/), [outdoor fireplace](/calgary/fireplace-installation/) or [outdoor kitchen](/outdoor-kitchen-contractor/) finished in the same stone as the patio and walls." },
      { type: "h3", title: "Low-maintenance front yards", text: "Natural stone, boulders and planting beds edged in stone instead of lawn: less watering and mowing, and it holds up to Calgary's dry summers." },
    ],
  },
  {
    heading: "Hardscaping vs Landscaping: Who Does What",
    blocks: [
      { type: "p", text: "Hardscaping is the built part of the yard: patios, walls, steps, walkways and fire features. Landscaping is the living part: lawn, trees, shrubs and beds. We build the hardscape, and we're happy to work with your landscaper or garden designer so the two fit together." },
    ],
  },
  {
    heading: "Drainage and Grading: The Part You Don't See",
    blocks: [
      { type: "p", text: "Every patio, walkway and wall changes where water goes. Done well, hardscape moves rain and snowmelt away from the house and off the yard. Done badly, it sends water at the [foundation](/calgary/foundation-repair/), floods a low corner or heaves every spring." },
      { type: "list", items: [
        "Patios and walkways slope slightly away from the house.",
        "Retaining walls get drainage gravel and a drain pipe behind them.",
        "Downspouts are extended or tied into drainage so they don't empty onto new paving.",
        "Low spots get a swale, drain or dry creek bed rather than being paved over.",
      ] },
      { type: "p", text: "Calgary's freeze-thaw makes this more important than in milder cities: water left in the base freezes, expands and lifts the stone above it." },
    ],
  },
  {
    heading: "Walkways, Steps and Driveway Borders",
    blocks: [
      { type: "h3", title: "Walkways", text: "Pavers or natural flagstone on a compacted base, wide enough for two people side by side at the front entry and for a wheelbarrow or mower in the backyard." },
      { type: "h3", title: "Steps", text: "Stone slab or block steps with consistent riser heights, so they're comfortable and safe in the dark and in snow. We build them into retaining walls where the grade changes." },
      { type: "h3", title: "Driveway borders and apron", text: "A paver or stone border along a concrete driveway, or a paver apron at the street, adds curb appeal without replacing the whole driveway." },
    ],
  },
  {
    heading: "Planning a Backyard in Phases",
    blocks: [
      { type: "p", text: "A full backyard doesn't have to be built in one season. Building it in the right order avoids tearing up finished work later:" },
      { type: "list", items: [
        "**Phase 1: grading, drainage and retaining walls.** The structure everything else sits on. Run any gas lines, power and irrigation sleeves now, under future paving.",
        "**Phase 2: patio and walkways.** The main living space and the routes to it.",
        "**Phase 3: features.** A [fire pit](/calgary/custom-fire-pits/), [outdoor kitchen](/outdoor-kitchen-contractor/), [pizza oven](/calgary/custom-pizza-oven/) or seating walls, built on the bases you planned for in phase 1.",
      ] },
      { type: "p", text: "We draw up the whole plan at the start, so each phase fits the next even if they're a year or two apart." },
    ],
  },
  {
    heading: "Caring for Hardscape Through Calgary Winters",
    blocks: [
      { type: "list", items: [
        "Use a plastic shovel blade or a snow blower set slightly above the surface, so you don't chip pavers or catch flagstone edges.",
        "Go easy on de-icing salt, especially on natural stone and new concrete; sand or traction grit is gentler.",
        "Top up joint sand every few years so pavers stay locked together and weeds stay out.",
        "Keep downspouts and drains clear so meltwater doesn't pool and refreeze on the surface.",
      ] },
    ],
  },
];

export const metadata = buildMetadata({
  title: "Hardscaping Calgary – Patios, Walls & Walkways – DMG Masonry",
  description:
    "Hardscaping in Calgary: stone patios, pavers, retaining walls, walkways and steps from one hardscape contractor. Request a quote or call 1-403-619-8727.",
  path: "/hardscape-contractor/",
  image: "/images/services/service/hardscape_constructor/1.webp",
});

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageSchema("/hardscape-contractor/")} />

      <Navbar />

      <PageTitle title="Hardscape Contractor" homeText="Home" homeUrl="/" />

      <ServiceDetailsContent
        mainImage="/images/services/service/hardscape_constructor/1.webp"
        mainImageFocus="60%"
        title="Hardscape Contractor in Calgary: Patios, Retaining Walls & Pavers"
        description="DMG Masonry is a hardscape contractor in Calgary. We build patios, retaining walls, walkways and other outdoor surfaces, planned and finished to stand up to Calgary weather."
        paragraphsHeading="What Is Hardscaping? Patios, Walls and Walkways"
        paragraphs={[
          "Hardscaping covers the built parts of an outdoor space: patios, retaining walls, walkways, driveways and [outdoor kitchens](/outdoor-kitchen-contractor/). They deal with weather, moisture, ground movement and daily use, so they have to be built properly.",
          "A well-planned hardscape makes a yard easier to use and adds to the property. Good layout and clean finishing mean it stays practical and needs little upkeep.",
        ]}
        benefits={[
          "Custom outdoor design",
          "Durable surface construction",
          "Long-term outdoor performance",
          "Functional hardscape solutions",
          "Outdoor kitchen and BBQ area construction",
          "Natural stone and stone veneer finishes",
        ]}
        extraParagraphsHeading="What a Calgary Hardscape Project Involves"
        extraParagraphs={[
          "Planning comes first. We look at the site layout, drainage, materials and how you'll use the space before any building starts.",
          "From patios and retaining walls to walkways and outdoor kitchens, we build with practical methods and close attention to detail, so each feature fits the property.",
          "Done well, hardscape stays level, stable and tidy through Calgary's freeze-thaw winters.",
        ]}
        sections={hardscapeSections}
      />

      <MaterialsSection
        subtitle="HARDSCAPE FEATURES"
        title="Hardscape Services We Offer in Calgary"
        description="Most hardscape projects combine more than one feature. These are the ones we build most."
        items={hardscapeFeatures}
      />

      <ProcessSteps
        title="How Does Our Hardscape Construction Process Work?"
        steps={hardscapeProcessSteps}
      />

      <ServiceGallery items={hardscapeOverviewItems} />

      <MaterialsSection
        subtitle="MATERIALS"
        title="What Materials Are Used In Hardscape Construction?"
        items={hardscapeMaterials}
      />

      <WhyChooseUs
        image="/images/services/service/hardscape_constructor/8.webp"
        title="Why Choose DMG Masonry For Hardscape Construction In Calgary?"
        description="A well-planned hardscape gives you outdoor space that's practical, durable and good to look at. We plan carefully and build properly so it lasts."
        listItems={[
          "Careful planning",
          "Stable, durable construction",
          "Practical for everyday use",
          "Patios, walkways and driveways",
          "Retaining walls",
        ]}
        buttonText="Discuss Your Project"
        buttonLink="/contact-us"
      />

      <FaqSection
        faqs={hardscapeFaqs}
        title="Hardscape Contractor Calgary: FAQs"
      />

      <div className="ptb-100">
        <ContactSection
          image="/images/services/service/hardscape_constructor/9.webp"
          title="Request a Hardscape Quote in Calgary"
          subtitle="REQUEST A QUOTE"
          description="Tell us what you'd like to build. Call 1-403-619-8727 or fill in the form."
        />
      </div>

      <Footer />
    </>
  );
}
