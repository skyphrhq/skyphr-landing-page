import JsonLd from "@/app/components/JsonLd";
import { CASE_STUDY_PAGE_DATA_BY_SLUG, getCaseStudyPageData } from "@/app/content/pageContent/pageData/portfolio";
import { PORTFOLIO_PAGE_DATA } from "@/app/content/pageContent/pageData/portfolio.data";
import CaseStudyArchitectureSection from "@/app/screens/caseStudyArchitectureSection";
import CaseStudyCardGridSection from "@/app/screens/caseStudyCardGridSection";
import CaseStudyHeroSection from "@/app/screens/caseStudyHeroSection";
import CaseStudyImpactSection from "@/app/screens/caseStudyImpactSection";
import CaseStudyResultsSection from "@/app/screens/caseStudyResultsSection";
import CaseStudyScreenShowcaseSection from "@/app/screens/caseStudyScreenShowcaseSection";
import CaseStudyTimelineSection from "@/app/screens/caseStudyTimelineSection";
import FrequentlyAskedQuestions from "@/app/screens/common/frequentlyAskedQuestions";
import ContactUsSection from "@/app/screens/contactUsSection";
import ReadyToScaleSection from "@/app/screens/readyToScaleSection";
import { normalizePageMetadata } from "@/app/utils/seo/metadata";
import {
  compactSchemas,
  generateBreadcrumbSchema,
  generateCaseStudySchema,
  generateFaqSchema,
  generateWebPageSchema,
  getSchemaName,
} from "@/app/utils/seo/schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type CaseStudyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CASE_STUDY_PAGE_DATA_BY_SLUG).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudyData = getCaseStudyPageData(slug);

  if (!caseStudyData) {
    notFound();
  }

  return normalizePageMetadata(caseStudyData.metadata, `/portfolio/${slug}`);
}

async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudyData = getCaseStudyPageData(slug);

  if (!caseStudyData) {
    notFound();
  }

  const path = `/portfolio/${slug}`;
  const title = typeof caseStudyData.metadata.title === "string" ? caseStudyData.metadata.title : "Case Study | Skyphr";
  const description = caseStudyData.metadata.description ?? "";
  // One name per case study: the /portfolio card title, so the breadcrumb, the CreativeWork and the /portfolio ItemList agree
  const listingProject = PORTFOLIO_PAGE_DATA.listing.projects.find((project) => project.slug === slug);
  const caseStudyName = listingProject?.title ?? getSchemaName(title);
  const schemas = compactSchemas([
    generateWebPageSchema({ title, description, path }),
    generateCaseStudySchema({
      name: caseStudyName,
      description,
      path,
      image: listingProject?.image.imagePath.src ?? "/og-image/home-page.png",
      keywords: listingProject?.technologies,
    }),
    caseStudyData.faq ? generateFaqSchema(caseStudyData.faq.faqsItems) : null,
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Portfolio", path: "/portfolio" },
      { name: caseStudyName, path },
    ]),
  ]);

  return (
    <>
      {schemas.length > 0 && <JsonLd data={schemas} />}
      {caseStudyData?.hero && (
        <section className="w-full h-auto">
          <CaseStudyHeroSection data={caseStudyData.hero} />
        </section>
      )}
      {caseStudyData?.brief && (
        <section className="w-full h-auto">
          <CaseStudyCardGridSection data={caseStudyData.brief} columns={3} tone="WHITE" />
        </section>
      )}
      {caseStudyData?.challenges && (
        <section className="w-full h-auto">
          <CaseStudyCardGridSection data={caseStudyData.challenges} columns={6} tone="GREY" />
        </section>
      )}
      {caseStudyData?.product && (
        <section className="w-full h-auto">
          <CaseStudyCardGridSection data={caseStudyData.product} columns={3} tone="WHITE" />
        </section>
      )}
      {caseStudyData?.screens && (
        <section className="w-full h-auto">
          <CaseStudyScreenShowcaseSection data={caseStudyData.screens} tone="WHITE" />
        </section>
      )}
      {caseStudyData?.architecture && (
        <section className="w-full h-auto">
          <CaseStudyArchitectureSection data={caseStudyData.architecture} tone="GREY" />
        </section>
      )}
      {caseStudyData?.results && (
        <section className="w-full h-auto">
          <CaseStudyResultsSection data={caseStudyData.results} tone="WHITE" />
        </section>
      )}
      {caseStudyData?.security && (
        <section className="w-full h-auto">
          <CaseStudyCardGridSection data={caseStudyData.security} columns={3} tone="GREY" cardStyle="ICON_DARK" />
        </section>
      )}
      {caseStudyData?.engineering && (
        <section className="w-full h-auto">
          <CaseStudyCardGridSection data={caseStudyData.engineering} columns={3} tone="WHITE" />
        </section>
      )}
      {caseStudyData?.outcomes && (
        <section className="w-full h-auto">
          <CaseStudyCardGridSection data={caseStudyData.outcomes} columns={3} tone="GREY" />
        </section>
      )}
      {caseStudyData?.approach && (
        <section className="w-full h-auto">
          <CaseStudyTimelineSection
            data={caseStudyData.approach}
            tone="WHITE"
            classNames={!caseStudyData?.engineering ? "" : caseStudyData?.outcomes ? "" : "pt-0! md:pt-0! xl:pt-0!"}
          />
        </section>
      )}
      {caseStudyData?.technologies && (
        <section className="w-full h-auto">
          <CaseStudyCardGridSection data={caseStudyData.technologies} columns={3} tone="GREY" cardStyle="ICON_LIGHT" />
        </section>
      )}
      {caseStudyData?.useCases && (
        <section className="w-full h-auto">
          <CaseStudyCardGridSection
            data={caseStudyData.useCases}
            columns={2}
            tone="WHITE"
            classNames="pb-0! md:pb-0! xl:pb-0!"
          />
        </section>
      )}
      {caseStudyData?.impact && (
        <section className="w-full h-auto">
          <CaseStudyImpactSection data={caseStudyData.impact} tone="WHITE" classNames="pb-0! md:pb-0! xl:pb-0!" />
        </section>
      )}
      {caseStudyData?.faq && (
        <section className="w-full h-auto overflow-hidden">
          <FrequentlyAskedQuestions data={caseStudyData.faq} classNames="pb-0! md:pb-0! xl:pb-0!" />
        </section>
      )}
      {caseStudyData?.readyToScale && (
        <section className="w-full h-auto overflow-hidden">
          <ReadyToScaleSection data={caseStudyData.readyToScale} />
        </section>
      )}
      {caseStudyData?.contactUs && (
        <section className="w-full h-auto overflow-hidden">
          <ContactUsSection data={caseStudyData.contactUs} />
        </section>
      )}
    </>
  );
}

export default CaseStudyPage;
