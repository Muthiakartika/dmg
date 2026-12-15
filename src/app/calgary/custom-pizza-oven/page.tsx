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
import { renderInline } from "@/lib/richText";
import type { ContentSection } from "@/components/Services/ContentSections";
import { servicePageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

// Data FAQ khusus untuk halaman Custom Pizza Oven
const pizzaOvenFaqs = [
  {
    uuid: "faq-oven-1",
    question: "Can custom pizza ovens be built for smaller outdoor spaces?",
    answers: [
      "Yes. We build ovens in different sizes, including compact ones for smaller yards. We plan the layout so you still have room to move and cook comfortably.",
    ],
  },
  {
    uuid: "faq-oven-2",
    question: "Do you install pizza ovens for commercial applications?",
    answers: [
      "Yes. We build for homes and for commercial spaces, including restaurants, hospitality venues and outdoor entertainment areas.",
    ],
  },
  {
    uuid: "faq-oven-3",
    question: "Can a pizza oven be combined with an outdoor kitchen or BBQ area?",
    answers: [
      "Yes, and many of our projects do. We can build an oven into an [outdoor kitchen](/outdoor-kitchen-contractor/) with a BBQ, counters and prep space.",
    ],
  },
  {
    uuid: "faq-oven-4",
    question: "How much does a custom outdoor pizza oven cost in Calgary?",
    answers: [
      "It depends on the oven size, the base and surround, the finish (brick, stone or stone veneer) and whether it's part of a larger outdoor kitchen. We give you a detailed quote once we've seen the space and agreed the design.",
    ],
  },
  {
    uuid: "faq-oven-5",
    question: "What's the difference between a masonry pizza oven and a portable one?",
    answers: [
      "Portable ovens heat up quickly and can be moved or stored. A masonry oven holds heat for hours, so you can cook pizza, then bake bread or roast as it cools. It also becomes a permanent feature of the yard, built to suit your space.",
    ],
  },
  {
    uuid: "faq-oven-6",
    question: "Can a masonry pizza oven stay outside through a Calgary winter?",
    answers: [
      "Yes, when it's built for it: a solid base, a dense, well-insulated dome and a finish that sheds water. Moisture is the main enemy. Cover the oven or build it under shelter, and in spring start with a few small fires to dry it out before cooking at full heat.",
    ],
  },
  {
    uuid: "faq-oven-7",
    question: "How long before I can use my new pizza oven after installation?",
    answers: [
      "A new oven needs time to cure. The masonry and mortar have to dry out slowly, and the first fires need to be small and gradual to avoid cracking. When your oven is finished, we'll give you a curing and first-use schedule for it.",
    ],
  },
  {
    uuid: "faq-oven-8",
    question: "How long does it take to build a custom pizza oven?",
    answers: [
      "Most builds take from one to a few weeks, depending on size, design and materials. After we review your project, we'll give you a more exact timeline.",
    ],
  },
  {
    uuid: "faq-oven-9",
    question: "Is brick or natural stone better for a pizza oven?",
    answers: [
      "Both work well. Firebrick lines the inside of most ovens, and stone or brick is used on the outside. For the outside, the choice mostly comes down to style and how the oven fits your yard. We'll go through the options during planning.",
    ],
  },
  {
    uuid: "faq-pizza-oven-10",
    question: "How hot does a wood-fired pizza oven get?",
    answers: [
      "A well-built wood-fired oven reaches around 400 °C (750 °F) or more on the floor and in the dome, hot enough to bake a Neapolitan-style pizza in a couple of minutes. It then holds lower, steady temperatures for hours for roasting and baking.",
    ],
  },
  {
    uuid: "faq-pizza-oven-11",
    question: "How long does a masonry pizza oven take to heat up?",
    answers: [
      "Typically one to two hours with a good wood fire, depending on the oven's size and how well it's insulated. A well-insulated oven heats faster and stays hot much longer.",
    ],
  },
  {
    uuid: "faq-pizza-oven-12",
    question: "Does a pizza oven need a chimney?",
    answers: [
      "A wood-fired oven needs a flue and chimney to draw smoke out of the doorway and away from the cook. A gas oven needs venting set by the burner maker. We build the chimney into the design so it looks part of the oven.",
    ],
  },
];

// Section MATERIALS baru (lihat sheet "CUSTOM PIZZA OVEN" baris 10-19)
const pizzaOvenMaterials = [
  {
    icon: "flaticon-mansory",
    title: "Heat-Resistant Brick",
    text: "Firebrick is the traditional choice for the inside of the oven. It holds heat well and releases it evenly, which gives steady cooking temperatures.",
  },
  {
    icon: "flaticon-cube",
    title: "Natural Stone",
    text: "Often used for the outside and the surrounding structure. It's tough, textured and looks at home in a backyard.",
  },
  {
    icon: "flaticon-facade",
    title: "Stone Veneer & Brick Finishes",
    text: "If you like the look of stone or brick but want less weight, [stone veneer](/calgary/stone-veneer/) gives you the same look with a strong, long-lasting finish.",
  },
  {
    icon: "flaticon-houses",
    title: "Eco-Friendly Material Options",
    text: "We can source eco-friendly and sustainably produced masonry materials if that matters to you, with no loss in performance.",
  },
];

// Tahapan proses spesifik untuk Custom Pizza Oven
const pizzaOvenProcessSteps = [
  {
    image: "/images/services/service/custome_pizza/2.webp",
    title: "Assess the Space",
    text: "We look at your layout and how you plan to cook.",
  },
  {
    image: "/images/services/service/custome_pizza/3.webp",
    title: "Plan the Installation",
    text: "We design the oven around your space and needs.",
  },
  {
    image: "/images/services/service/custome_pizza/4.webp",
    title: "Build the Custom Pizza Oven",
    text: "We build it with a focus on structure, heat performance and durability.",
  },
  {
    image: "/images/services/service/custome_pizza/5.webp",
    title: "Final Finish",
    text: "We finish the oven cleanly so it's ready for outdoor use.",
  },
];

// Overview spesifik untuk Custom Pizza Oven
const pizzaOvenOverviewItems = [
  {
    image: "/images/services/service/custome_pizza/6.webp",
    titleNormal: "Wood-Fired",
    titleHighlight: "Pizza Ovens",
  },
  {
    image: "/images/services/service/custome_pizza/7.webp",
    titleNormal: "Custom Masonry",
    titleHighlight: "Oven Builds",
  },
];

const pizzaOvenSections: ContentSection[] = [
  {
    heading: "Dome or Barrel: Choosing a Pizza Oven Shape",
    blocks: [
      { type: "h3", title: "Dome ovens", text: "The classic round oven. The low, curved dome reflects heat evenly back onto the floor, so it reaches pizza temperatures quickly and bakes a pizza in a couple of minutes. It's the best choice if pizza is what you'll cook most." },
      { type: "h3", title: "Barrel-vault ovens", text: "A longer, arched oven with a rectangular floor. It fits more trays and roasting pans, and holds an even, slightly lower heat for longer, so it suits bread, roasts and cooking for a crowd as well as pizza." },
      { type: "p", text: "Either shape can be finished in brick, natural stone, [stone veneer](/calgary/stone-veneer/) or stucco, and built into an [outdoor kitchen](/outdoor-kitchen-contractor/) or as a standalone feature." },
    ],
  },
  {
    heading: "Wood-Fired or Gas Pizza Oven?",
    blocks: [
      { type: "table", head: ["", "Wood-fired", "Gas"], rows: [
        ["Flavour and feel", "Smoky flavour, live flame", "Clean, consistent flame"],
        ["Heat-up", "Longer; needs a fire built and fed", "Faster, with temperature control"],
        ["Running it", "Firewood to buy and store, ash to clear", "Turn it on; little cleanup"],
        ["Installation", "Needs a flue and chimney", "Needs a gas line, a gas permit and a licensed gas fitter"],
      ] },
      { type: "p", text: "Wood-fired is the traditional choice. Gas suits you if you'll use the oven often on weeknights; we build the masonry and a licensed gas fitter connects the burner." },
    ],
  },
  {
    heading: "How We Build a Masonry Pizza Oven",
    blocks: [
      { type: "list", items: [
        "**Foundation and stand.** A reinforced concrete pad or footing and a block or brick stand, built to carry several tonnes without settling.",
        "**Insulated hearth.** A layer of high-temperature insulation under the cooking floor, so heat goes into the food instead of down into the base.",
        "**Firebrick floor and dome.** The cooking chamber is built in firebrick laid with refractory mortar, which takes repeated high heat without breaking down.",
        "**Insulation over the dome.** A ceramic insulation blanket and insulating layer hold heat in the oven for hours and keep the outside cool enough to finish.",
        "**Flue and chimney.** A flue at the front of the oven draws smoke out of the doorway and away from the cook.",
        "**Weatherproof finish.** Brick, stone, stucco or a roofed enclosure that sheds water. Keeping moisture out of the insulation is what keeps an oven working through Calgary winters.",
      ] },
    ],
  },
  {
    heading: "What You Can Cook in a Wood-Fired Oven",
    blocks: [
      { type: "p", text: "A masonry oven cooks in stages as it cools. At full heat, pizza and flatbreads cook in a couple of minutes. As the fire dies down, it's ideal for roast vegetables, chicken and fish, then bread. Overnight, the stored heat slow-cooks stews, beans and pulled pork. That range is the main reason people choose a masonry oven over a portable one." },
    ],
  },
];

export const metadata = buildMetadata({
  title: "Outdoor Pizza Ovens Calgary – Custom Wood-Fired Ovens – DMG",
  description:
    "Custom wood-fired outdoor pizza ovens built in Calgary, for homes and commercial projects. Request a quote or call 1-403-619-8727.",
  path: "/calgary/custom-pizza-oven/",
  image: "/images/services/service/custome_pizza/1.webp",
});

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageSchema("/calgary/custom-pizza-oven/")} />

      <Navbar />

      <PageTitle title="Custom Pizza Oven" homeText="Home" homeUrl="/" />

      <ServiceDetailsContent
        mainImage="/images/services/service/custome_pizza/1.webp"
        title="Custom Outdoor Pizza Ovens in Calgary"
        description="A pizza oven turns a backyard into the place everyone ends up. We design and build custom wood-fired pizza ovens for homes and commercial properties in Calgary, sized and styled to fit your space."
        paragraphs={[
          "Pizza ovens run very hot and sit outside through Calgary winters, so the materials and the construction matter. We build with heat-resistant masonry that holds heat well and stands up to repeated use and freeze-thaw weather.",
          "A good oven becomes the centre of the yard. We plan where it sits and how you'll use it, so it looks like part of the space instead of something dropped in.",
        ]}
        benefits={[
          "Custom Pizza Oven Design & Build",
          "Built-In Outdoor Cooking Systems",
          "Residential & Commercial Pizza Oven Builds",
          "Durable Heat-Resistant Masonry",
        ]}
        extraParagraphs={[
          "Every build starts with how you'll use it: how often you cook, how many people you cook for, and how much room you have. We design around that.",
          "Then comes the construction. We plan how heat moves through the oven and how each material handles sustained high temperatures, and build it layer by layer for a clean finish that holds up outdoors.",
          "Precision matters. A well-built oven heats evenly, stays stable and lasts.",
        ]}
        sections={pizzaOvenSections}
      />

      <MaterialsSection
        title="Materials for Wood-Fired Pizza Ovens"
        description="A pizza oven runs hotter for longer than almost anything else in a backyard, so the materials matter. Here's what we usually build with."
        items={pizzaOvenMaterials}
        after={renderInline(
          "Our guide to [building a brick pizza oven](/blogs/building-a-brick-pizza-oven-materials-costs-what-makes-one-last/) covers materials, costs and what makes an oven last.",
        )}
      />

      <ProcessSteps
        title="How We Build Your Outdoor Pizza Oven in Calgary"
        steps={pizzaOvenProcessSteps}
      />

      <ServiceGallery items={pizzaOvenOverviewItems} />

      <WhyChooseUs
        image="/images/services/service/custome_pizza/8.webp"
        title="Outdoor Pizza Ovens for North & South Calgary Backyards"
        description="A wood-fired oven brings warmth and a bit of ceremony to a backyard. We build custom ovens for homes across north and south Calgary, designed for steady heat and to match the style of your outdoor space."
        listItems={[
          "Custom-built pizza oven designs",
          "Reliable heat for consistent cooking",
          "Traditional wood-fired cooking experience",
          "Designed for outdoor gatherings",
          "Professional pizza oven installation in Calgary",
          "Built with durable, heat-resistant masonry materials",
          "Trusted by Calgary homeowners for outdoor living projects",
        ]}
        buttonText="Contact Our Team"
        buttonLink="/contact-us"
      />

      <FaqSection
        faqs={pizzaOvenFaqs}
        title="Pizza Oven Calgary FAQs"
      />

      <div className="ptb-100">
        <ContactSection
          image="/images/services/service/custome_pizza/9.webp"
          title="Build Your Ideal Outdoor Pizza Oven in Calgary"
          subtitle="REQUEST A QUOTE"
          description="Ready to plan your oven? Tell us about your yard and how you like to cook. Call 1-403-619-8727 or fill in the form."
        />
      </div>

      <Footer />
    </>
  );
}
