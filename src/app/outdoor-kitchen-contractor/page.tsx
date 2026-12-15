import Navbar from "@/components/Layout/Navbar";
import JsonLd from "@/components/UI/JsonLd";
import PageTitle from "@/components/Sections/PageTitle";
import ContactSection from "@/components/Contact/ContactSection";
import ServiceDetailsContent from "@/components/Services/ServiceDetailsContent";
import type { ContentSection } from "@/components/Services/ContentSections";
import Footer from "@/components/Layout/Footer";
import ProcessSteps from "@/components/Sections/ProcessSteps";
import ServiceGallery from "@/components/Services/ServiceGallery";
import WhyChooseUs from "@/components/Services/WhyChooseUs";
import FaqSection from "@/components/Sections/FaqSection";
import MaterialsSection from "@/components/Services/MaterialsSection";
import { servicePageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

// Data FAQ khusus untuk halaman Outdoor Kitchen
const outdoorKitchenFaqs = [
  {
    uuid: "faq-kitchen-1",
    question: "How much does an outdoor kitchen cost in Calgary?",
    answers: [
      "It depends on the layout, size, materials and features: a simple BBQ station with counters costs far less than a full kitchen with a sink, fridge, pizza oven and bar seating. We give you a clear, detailed quote, so you know the scope and cost before work begins.",
    ],
  },
  {
    uuid: "faq-kitchen-2",
    question: "What's included in a masonry outdoor kitchen?",
    answers: [
      "Usually a built-in grill set into a masonry surround, prep counters on both sides, weatherproof storage doors and drawers, and optional extras: a sink, an outdoor fridge, a pizza oven or side burner, bar seating and lighting. We plan the layout around how you cook.",
    ],
  },
  {
    uuid: "faq-kitchen-3",
    question: "Can an outdoor kitchen handle Calgary winters?",
    answers: [
      "Yes, if it's built for it. The masonry structure and stainless access doors stay out all year. Water lines need to be drained before frost, and most outdoor fridges are switched off or removed for winter. We plan the plumbing and electrical with that in mind.",
    ],
  },
  {
    uuid: "faq-kitchen-4",
    question: "Do you install built-in BBQ features and appliances?",
    answers: [
      "Yes. We build outdoor BBQ kitchens with built-in grills, sinks, storage, pizza ovens and other appliances, based on your design.",
    ],
  },
  {
    uuid: "faq-kitchen-5",
    question: "Can an outdoor kitchen include a pizza oven or fire feature?",
    answers: [
      "Yes. A [pizza oven](/calgary/custom-pizza-oven/) or a [fire pit](/calgary/custom-fire-pits/) can be built in from the start, in the same stone as the kitchen. It's worth deciding early, because it affects the layout and the base.",
    ],
  },
  {
    uuid: "faq-kitchen-6",
    question: "Can you build outdoor kitchens for smaller outdoor spaces?",
    answers: [
      "Yes. We design outdoor kitchens to make the most of the space, with room to move and cook. Even a compact Calgary backyard can fit an efficient outdoor kitchen.",
    ],
  },
  {
    uuid: "faq-kitchen-7",
    question: "How long does it take to build an outdoor kitchen?",
    answers: [
      "It depends on the size, the features and whether plumbing or gas lines are needed. Once we've agreed the design, we'll give you a timeline before work starts.",
    ],
  },
  {
    uuid: "faq-kitchen-8",
    question: "Is an outdoor kitchen worth it in Calgary?",
    answers: [
      "It's worth it if you cook outside often or entertain. With the grill, counters and storage in one place, you stop carrying everything back and forth from the house. A masonry kitchen also stays outside all year, so there's nothing to set up each spring. If you only barbecue a few times a summer, a good freestanding grill on a solid patio may be all you need.",
    ],
  },
  {
    uuid: "faq-kitchen-9",
    question: "Do I need a permit for an outdoor kitchen in Calgary?",
    answers: [
      "Gas lines and new outdoor electrical need permits. A roof, pergola or other covered structure may need a building permit, and anything close to a property line has to meet the City's setback rules. Check what applies to your address before work starts.",
    ],
  },
];

// Sections after "Outdoor Kitchen Ideas for Calgary Patios".
const outdoorKitchenIntroSections: ContentSection[] = [
  {
    heading: "Masonry Outdoor Kitchen or Prefab BBQ Island?",
    blocks: [
      { type: "p", text: "Big-box stores sell prefab and flat-pack BBQ islands, and they're a fair choice for some yards. Here's how they compare with a kitchen built in masonry." },
      {
        type: "table",
        head: ["", "Masonry-built kitchen", "Prefab or flat-pack island"],
        rows: [
          ["How it's built", "Block or brick base on a solid foundation, finished in stone, brick or stucco", "Metal frame with factory panels"],
          ["Size and shape", "Built to fit your space: any length, L or U shape, bar seating", "Set module sizes"],
          ["Pizza oven or fire feature", "Built in, in the same stone", "Usually a separate unit"],
          ["Through the winter", "Stays outside all year", "Depends on the brand; check the maker's guidance"],
          ["Can you move it?", "No, it's permanent", "Yes"],
          ["Upfront cost", "Higher", "Lower"],
        ],
      },
      { type: "p", text: "A prefab island makes sense if you want something quick, or you might move. A masonry kitchen makes sense when you want a permanent feature built for your yard, especially one with a [pizza oven](/calgary/custom-pizza-oven/) or a [fire pit](/calgary/custom-fire-pits/) alongside it." },
    ],
  },
  {
    heading: "Outdoor Kitchen Layouts That Work in Calgary Yards",
    blocks: [
      {
        type: "list",
        items: [
          "**Straight run:** one counter with the grill in it, along the house or the edge of the patio. It suits most smaller yards.",
          "**L-shape:** the grill on one side and prep or serving space on the other. It fits neatly into the corner of a patio.",
          "**U-shape or galley:** the most counter space, for larger yards and people who cook outside a lot.",
          "**Island with bar seating:** guests sit facing the cook. It needs room to walk all the way around.",
        ],
      },
      { type: "p", text: "A few things decide whether a layout works:" },
      {
        type: "list",
        items: [
          "Keep the grill clear of siding, windows and anything that burns, following the grill maker's clearances.",
          "Think about which way the wind usually blows, so smoke goes away from the seating and the house.",
          "Leave about a metre behind the cook to work and walk.",
          "Decide where gas, power and water will come from before the base is built.",
        ],
      },
    ],
  },
];

// Sections after "Planning Your Outdoor Kitchen: Layout, Materials & Cost".
const outdoorKitchenSections: ContentSection[] = [
  {
    heading: "Gas, Power and Water: Plan Them Early",
    blocks: [
      { type: "p", text: "Gas lines and new outdoor wiring need permits, and should be done by a certified gas fitter and a licensed electrician. A sink needs a water line that can be drained before the first frost. All three run inside or under the base, so they're planned before the masonry goes up." },
      { type: "p", text: "Planning a roof or pergola over the kitchen? A grill under a roof needs room above it, and often an outdoor-rated vent hood; follow the grill maker's instructions. A roofed structure may also need a permit from the City." },
    ],
  },
  {
    heading: "Popular Outdoor Kitchen Designs in Calgary",
    blocks: [
      { type: "h3", title: "Grill station with bar seating", text: "A straight or L-shaped counter with a built-in grill and a raised bar on the guest side, so the cook faces the people instead of a wall." },
      { type: "h3", title: "Kitchen with a pizza oven", text: "A wood-fired [pizza oven](/calgary/custom-pizza-oven/) built into the end of the counter in the same stone, with space beside it for prep and wood storage." },
      { type: "h3", title: "Covered kitchen under a pergola or roof", text: "Cooking out of the rain and sun stretches the season into spring and fall. It needs planning for clearances and venting above the grill." },
      { type: "h3", title: "Kitchen beside a fire feature", text: "A [fire pit](/calgary/custom-fire-pits/) or [outdoor fireplace](/calgary/fireplace-installation/) next to the kitchen gives the space somewhere to gather once the cooking's done." },
      { type: "h3", title: "Compact BBQ island for smaller yards", text: "A short masonry counter with a grill and a little landing space either side fits most Calgary patios and still feels built in." },
    ],
  },
  {
    heading: "Countertops and Finishes for a Calgary Outdoor Kitchen",
    blocks: [
      { type: "table", head: ["Countertop", "Pros", "Watch for"], rows: [
        ["Granite", "Very durable, handles heat and frost, many colours", "Needs sealing; dark colours get hot in sun"],
        ["Natural stone slab", "Matches stone on the base and patio", "Softer stones can stain or scratch"],
        ["Concrete", "Custom shapes and colours, cast in place", "Needs sealing; can develop hairline cracks"],
        ["Porcelain slab", "Stain-resistant, light, low maintenance", "Edges need care to avoid chipping"],
      ] },
      { type: "p", text: "Avoid tiled countertops outdoors in Calgary: water in the grout joints freezes and loosens the tiles. For the base, natural stone, [stone veneer](/calgary/stone-veneer/), brick or stucco all hold up, as long as the top sheds water away from the face." },
    ],
  },
  {
    heading: "What Affects the Cost of an Outdoor Kitchen in Calgary",
    blocks: [
      { type: "list", items: [
        "**Size and layout.** A straight counter costs less than an L- or U-shape with bar seating.",
        "**Appliances.** The grill, side burners, fridge and pizza oven are often the biggest single costs.",
        "**Gas, power and water.** Running lines from the house, and the permits that go with them.",
        "**Finishes.** Natural stone and granite cost more than stucco and concrete.",
        "**Base and roof.** A new patio or a covered structure over the kitchen add to the project.",
      ] },
      { type: "p", text: "We quote once we've agreed a layout and you've chosen appliances, so the price reflects the kitchen you actually want." },
    ],
  },
  {
    heading: "Getting an Outdoor Kitchen Ready for Winter",
    blocks: [
      { type: "list", items: [
        "Drain and shut off the water line and sink before the first frost.",
        "Turn off the gas at the valve if you won't use the grill over winter.",
        "Empty and unplug the outdoor fridge unless it's rated for freezing temperatures.",
        "Cover the grill and keep snow off the counters; don't chip ice off stone with metal tools.",
      ] },
    ],
  },
];

// Komponen outdoor kitchen - section tanya-jawab baru (AEO)
const outdoorKitchenComponents = [
  {
    title: "Built-in BBQ grill",
    text: "The grill is the anchor and everything else is planned around it. A built-in unit sits flush in a masonry surround rather than standing on wheels, which is what turns a barbecue into a kitchen.",
  },
  {
    title: "Prep counters and landing space",
    text: "The most common regret on a small outdoor kitchen is not enough counter. Landing space either side of the grill is what makes it usable for actual cooking rather than just grilling.",
  },
  {
    title: "Storage and access doors",
    text: "Weatherproof cabinets and drawers keep tools, charcoal and covers outside instead of being carried back and forth from the house. Stainless access doors are the usual choice for Calgary weather.",
  },
  {
    title: "Sink and water",
    text: "A sink is optional and adds plumbing, including winterisation so the line can be drained before frost. Worth planning if the kitchen is far from the back door.",
  },
  {
    title: "Refrigeration",
    text: "Outdoor-rated fridges exist and work, but they need power and most are pulled for winter. We plan the electrical either way so the option stays open.",
  },
  {
    title: "Pizza oven or side burner",
    text: "A [masonry pizza oven](/calgary/custom-pizza-oven/) or a side burner extends what the kitchen can do. These are built in from the start rather than added later, so it is worth deciding early.",
  },
  {
    title: "Bar seating and lighting",
    text: "Bar seating turns the kitchen into somewhere people gather rather than somewhere one person works. Lighting is what determines whether it gets used after dark.",
  },
];

// Tahapan proses spesifik untuk Outdoor Kitchen
const outdoorKitchenProcessSteps = [
  {
    image: "/images/services/service/outdoor_kitchen/2.webp",
    title: "Assess The Space",
    text: "We look at your layout, what you need and the outdoor area available.",
  },
  {
    image: "/images/services/service/outdoor_kitchen/3.webp",
    title: "Plan The Setup",
    text: "We plan the cooking setup, materials and layout.",
  },
  {
    image: "/images/services/service/outdoor_kitchen/4.webp",
    title: "Build The Kitchen",
    text: "We build the BBQ and cooking areas with durable materials.",
  },
  {
    image: "/images/services/service/outdoor_kitchen/5.webp",
    title: "Finalize The Details",
    text: "We finish the details so it's easy to use and looks clean.",
  },
];

// Overview spesifik untuk Outdoor Kitchen
const outdoorKitchenOverviewItems = [
  {
    image: "/images/services/service/outdoor_kitchen/6.webp",
    titleNormal: "Built-In",
    titleHighlight: "BBQ Grills",
  },
  {
    image: "/images/services/service/outdoor_kitchen/7.webp",
    titleNormal: "Custom Stone",
    titleHighlight: "Counters",
  }
];

export const metadata = buildMetadata({
  title: "Outdoor Kitchen Contractor Calgary – Custom Built BBQs – DMG",
  description:
    "Custom outdoor kitchens and built-in BBQs in Calgary, planned with layout, materials and cost upfront. Request a quote or call 1-403-619-8727.",
  path: "/outdoor-kitchen-contractor/",
  image: "/images/services/service/outdoor_kitchen/1.webp",
});

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageSchema("/outdoor-kitchen-contractor/")} />

      <Navbar />

      <PageTitle
        title="Outdoor Kitchen Contractor"
        homeText="Home"
        homeUrl="/"
      />

      <ServiceDetailsContent
        mainImage="/images/services/service/outdoor_kitchen/1.webp"
        mainImageFocus="60%"
        title="Outdoor Kitchens in Calgary: Custom BBQ & Patio Kitchen Contractor"
        description="DMG Masonry builds outdoor kitchens in Calgary. An outdoor kitchen puts cooking, dining and gathering in one place, so nobody is running back and forth to the house. We build BBQ areas and full outdoor kitchens in masonry, [designed around your patio](/patio-stone-installation/)."
        paragraphsHeading="Outdoor Kitchen Ideas for Calgary Patios"
        paragraphs={[
          "An outdoor kitchen is a permanent cooking and dining area, usually a BBQ grill, prep counters, storage and seating built into one masonry structure. It sits outside all year, through heat, moisture and Calgary's temperature swings, so we build it with durable materials and sound construction.",
          "A good layout is what makes it work. From built-in grills and prep counters to bar seating, we plan each feature so the space is comfortable to use and fits your yard.",
        ]}
        benefits={[
          "Layouts planned around you",
          "BBQ and entertaining built in",
          "Made for outdoor use",
          "For everyday cooking",
        ]}
        introSections={outdoorKitchenIntroSections}
        extraParagraphsHeading="Planning Your Outdoor Kitchen: Layout, Materials & Cost"
        extraParagraphs={[
          "Planning comes first. We look at how you cook, how much space you have and which materials suit your property, then design for how the kitchen will be used day to day.",
          "We build everything from a simple BBQ station to a full outdoor cooking setup, across north and south Calgary.",
          "Cost depends on the layout, the materials, the size and the features. We give you a clear, detailed quote, so you know what's included before work starts.",
        ]}
        sections={outdoorKitchenSections}
      />

      <ProcessSteps
        title="How Does Our Outdoor Kitchen Build Process Work?"
        steps={outdoorKitchenProcessSteps}
      />

      <ServiceGallery items={outdoorKitchenOverviewItems} />

      <MaterialsSection
        subtitle="FEATURES"
        title="Built-In BBQ Grills, Counters & Features"
        items={outdoorKitchenComponents}
      />

      <WhyChooseUs
        image="/images/services/service/outdoor_kitchen/8.webp"
        title="Why Choose DMG Masonry For An Outdoor Kitchen In Calgary?"
        description="An outdoor kitchen works best when it's planned around how you cook and who you cook for. We build outdoor kitchens in Calgary with practical layouts, so the space gets used."
        listItems={[
          "Practical cooking layouts",
          "BBQ built in",
          "Space for people to gather",
          "Serving north and south Calgary",
        ]}
        buttonText="Talk to Our Team"
        buttonLink="/contact-us"
      />

      <FaqSection
        faqs={outdoorKitchenFaqs}
        title="Outdoor Kitchens Calgary: FAQs"
      />

      <div className="ptb-100">
        <ContactSection
          image="/images/services/service/outdoor_kitchen/9.webp"
          title="Request an Outdoor Kitchen Quote in Calgary"
          subtitle="REQUEST A QUOTE"
          description="Tell us about your space and how you like to cook. Call 1-403-619-8727 or fill in the form."
        />
      </div>

      <Footer />
    </>
  );
}
