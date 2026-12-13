import JsonLd from "@/app/components/JsonLd";
import { PORTFOLIO_PAGE_DATA } from "@/app/content/pageContent/pageData/portfolio.data";
import ContactUsSection from "@/app/screens/contactUsSection";
import PortfolioHeroSection from "@/app/screens/portfolioHeroSection";
import PortfolioListingSection from "@/app/screens/portfolioListingSection";
import ReadyToScaleSection from "@/app/screens/readyToScaleSection";
import { normalizePageMetadata } from "@/app/utils/seo/metadata";
import { generateBreadcrumbSchema, generateItemListSchema, generateWebPageSchema } from "@/app/utils/seo/schema";
import type { Metadata } from "next";

const title =
  typeof PORTFOLIO_PAGE_DATA.metadata.title === "string" ? PORTFOLIO_PAGE_DATA.metadata.title : "Portfolio | Skyphr";
const description = PORTFOLIO_PAGE_DATA.metadata.description ?? "";
const path = "/portfolio";

export const metadata: Metadata = normalizePageMetadata(PORTFOLIO_PAGE_DATA.metadata, path);

function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={[
          generateWebPageSchema({ title, description, path }),
          generateBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path },
          ]),
          generateItemListSchema(
            PORTFOLIO_PAGE_DATA.listing.projects.map((project) => ({
              name: project.title,
              path: `/portfolio/${project.slug}`,
            })),
          ),
        ]}
      />
      {PORTFOLIO_PAGE_DATA?.hero && (
        <section className="w-full h-auto">
          <PortfolioHeroSection data={PORTFOLIO_PAGE_DATA.hero} />
        </section>
      )}
      {PORTFOLIO_PAGE_DATA?.listing && (
        <section className="w-full h-auto">
          <PortfolioListingSection data={PORTFOLIO_PAGE_DATA.listing} />
        </section>
      )}
      {PORTFOLIO_PAGE_DATA?.readyToScale && (
        <section className="w-full h-auto overflow-hidden">
          <ReadyToScaleSection data={PORTFOLIO_PAGE_DATA.readyToScale} />
        </section>
      )}
      {PORTFOLIO_PAGE_DATA?.contactUs && (
        <section className="w-full h-auto overflow-hidden">
          <ContactUsSection data={PORTFOLIO_PAGE_DATA.contactUs} />
        </section>
      )}
    </>
  );
}

export default PortfolioPage;
