import Navbar from "@/components/Layout/Navbar";
import PageTitle from "@/components/Sections/PageTitle";
import PrivacyPolicyContent from "@/components/Legal/PrivacyPolicyContent";
import Footer from "@/components/Layout/Footer";
import JsonLd from "@/components/UI/JsonLd";
import { webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Read Our Full Privacy Policy for Every Website Visitor",
  description:
    "Read how we collect, use, and protect your personal information when you visit our website, call our team, or request a quote for any service.",
  path: "/privacy-policy/",
});

export default function Page() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/privacy-policy/", name: "Privacy Policy", type: "WebPage" })} />

      <Navbar />

      <PageTitle 
        title="Privacy Policy"
        homeText="Home"
        homeUrl="/"
        titleAsHeading
      />

      <PrivacyPolicyContent />
 
      <Footer />
    </>
  )
}
