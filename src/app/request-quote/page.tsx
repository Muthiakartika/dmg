import QuoteSection from "@/components/Contact/QuoteSection";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import PageTitle from "@/components/Sections/PageTitle";
import JsonLd from "@/components/UI/JsonLd";
import { webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Request a Masonry Quote in Calgary – DMG Masonry",
  description:
    "Tell us about your project and we will provide clear, upfront pricing for repairs, patios, fireplaces or any other masonry work across the Calgary area.",
  path: "/request-quote/",
});

export default function Page() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/request-quote/", name: "Request a Masonry Quote in Calgary", type: "ContactPage" })} />

      <Navbar />
      <PageTitle title="Request a Masonry Quote in Calgary" homeText="Home" homeUrl="/" titleAsHeading />
      <QuoteSection />
      <Footer />
    </>
  );
}
