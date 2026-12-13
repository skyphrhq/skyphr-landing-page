import JsonLd from "@/app/components/JsonLd";
import { FAQ_PAGE_DATA } from "@/app/content/pageContent/pageData/faqPage.data";
import FaqHeroSection from "@/app/screens/faqHeroSection";
import FaqListingSection from "@/app/screens/faqListingSection";
import ReadyToScaleSection from "@/app/screens/readyToScaleSection";
import { normalizePageMetadata } from "@/app/utils/seo/metadata";
import {
  compactSchemas,
  generateBreadcrumbSchema,
  generateFaqSchema,
  generateWebPageSchema,
} from "@/app/utils/seo/schema";
import type { Metadata } from "next";

const title = typeof FAQ_PAGE_DATA.metadata.title === "string" ? FAQ_PAGE_DATA.metadata.title : "FAQ | Skyphr";
const description = FAQ_PAGE_DATA.metadata.description ?? "";
const path = "/faq";

export const metadata: Metadata = normalizePageMetadata(FAQ_PAGE_DATA.metadata, path);

function FaqPage() {
  // FAQPage JSON-LD from exactly the questions the page renders (every category, in order, before any filtering)
  const schemas = compactSchemas([
    generateWebPageSchema({ title, description, path }),
    generateFaqSchema(FAQ_PAGE_DATA.listing.categories.flatMap((category) => category.faqsItems)),
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "FAQ", path },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schemas} />
      {FAQ_PAGE_DATA?.hero && (
        <section className="w-full h-auto">
          <FaqHeroSection data={FAQ_PAGE_DATA.hero} />
        </section>
      )}
      {FAQ_PAGE_DATA?.listing && (
        <section className="w-full h-auto">
          <FaqListingSection data={FAQ_PAGE_DATA.listing} />
        </section>
      )}
      {FAQ_PAGE_DATA?.readyToScale && (
        <section className="w-full h-auto overflow-hidden">
          <ReadyToScaleSection data={FAQ_PAGE_DATA.readyToScale} />
        </section>
      )}
    </>
  );
}

export default FaqPage;
