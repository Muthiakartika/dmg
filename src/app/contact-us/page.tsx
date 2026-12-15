import ContactSection from "@/components/Contact/ContactSection";
import GoogleMap from "@/components/Contact/GoogleMap";
import Footer from "@/components/Layout/Footer";
import Navbar from "@/components/Layout/Navbar";
import PageTitle from "@/components/Sections/PageTitle";
import JsonLd from "@/components/UI/JsonLd";
import { webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact DMG Masonry – Calgary Masonry Contractors",
  description:
    "Reach out to discuss your next project. Our team is ready to answer questions, offer guidance and schedule an onsite consultation at a time that suits you.",
  path: "/contact-us/",
});

export default function Page() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/contact-us/", name: "Contact DMG Masonry in Calgary", type: "ContactPage" })} />

      <Navbar />
      <PageTitle title="Contact DMG Masonry in Calgary" homeText="Home" homeUrl="/" titleAsHeading />

      <div className="ptb-100">
        <ContactSection
          priorityImage
          description="Have a project in mind, or a problem you'd like looked at? Call 1-403-619-8727, email will@dmgmasonry.ca, or fill in the form below. You'll find us at 1111 - 46 Ave S.E., Calgary, Alberta T2G 2A5."
        />
      </div>

      <div className="pb-100">
        <GoogleMap />
      </div>

      <Footer />
    </>
  );
}
