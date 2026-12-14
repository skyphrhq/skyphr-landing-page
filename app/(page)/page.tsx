import JsonLd from "@/app/components/JsonLd";
import { GET_SORTED_BLOG_POSTS } from "@/app/content/pageContent/pageData/blog";
import { HOME_PAGE_DATA } from "@/app/content/pageContent/pageData/home.data";
import { PORTFOLIO_PAGE_DATA } from "@/app/content/pageContent/pageData/portfolio.data";
import HeroSectionElement from "@/app/screens/heroSectionEle";
import { normalizePageMetadata } from "@/app/utils/seo/metadata";
import {
  compactSchemas,
  generateBreadcrumbSchema,
  generateFaqSchema,
  generateWebPageSchema,
} from "@/app/utils/seo/schema";
import type { Metadata } from "next";
import dynamic from "next/dynamic";

// const ClientTestimonial = dynamic(() => import("@/app/screens/common/clientTestimonial"));
const FeaturedWorks = dynamic(() => import("@/app/screens/common/featuredWorks"));
const AboutSection = dynamic(() => import("@/app/screens/aboutSection"));
const OurServiceSection = dynamic(() => import("@/app/screens/common/ourServiceSection"));
const OurProcessSection = dynamic(() => import("@/app/screens/common/ourProcessSection"));
const OurProductsSection = dynamic(() => import("@/app/screens/ourProductsSection"));
const LatestCaseStudiesSection = dynamic(() => import("@/app/screens/latestCaseStudiesSection"));
const FrequentlyAskedQuestions = dynamic(() => import("@/app/screens/common/frequentlyAskedQuestions"));
const OurInsightsSection = dynamic(() => import("@/app/screens/common/ourInsightsSection"));
const ReadyToScaleSection = dynamic(() => import("@/app/screens/readyToScaleSection"));
const ContactUsSection = dynamic(() => import("@/app/screens/contactUsSection"));

const title =
  typeof HOME_PAGE_DATA.metadata?.title === "string"
    ? HOME_PAGE_DATA.metadata.title
    : "Skyphr | AI, SaaS, and Custom Software Development Company";
const description =
  HOME_PAGE_DATA.metadata?.description ??
  "Skyphr designs and builds scalable digital products, SaaS platforms, AI systems, and modern web applications.";
const path = "/";

export const metadata: Metadata = HOME_PAGE_DATA.metadata
  ? normalizePageMetadata(HOME_PAGE_DATA.metadata, path)
  : { title, description };

export default function Home() {
  // Newest first, read from data/blogs/ at build time like /blog
  const latestPosts = GET_SORTED_BLOG_POSTS().slice(0, 3);
  // The /portfolio listing keeps the newest case study first; two fill one row of its 2-column card grid
  const latestCaseStudies = PORTFOLIO_PAGE_DATA.listing.projects.slice(0, 2);
  const schemas = compactSchemas([
    generateWebPageSchema({ title, description, path }),
    HOME_PAGE_DATA.faq ? generateFaqSchema(HOME_PAGE_DATA.faq.faqsItems) : null,
    generateBreadcrumbSchema([{ name: "Home", path }]),
  ]);

  return (
    <>
      <JsonLd data={schemas} />
      {HOME_PAGE_DATA?.hero && (
        <section className="w-full h-auto">
          <HeroSectionElement data={HOME_PAGE_DATA.hero} />
        </section>
      )}
      {HOME_PAGE_DATA?.featuredWorks && (
        <section className="w-full h-auto">
          <FeaturedWorks data={HOME_PAGE_DATA.featuredWorks} />
        </section>
      )}

      {HOME_PAGE_DATA?.about && (
        <section className="w-full h-auto">
          <AboutSection data={HOME_PAGE_DATA.about} />
        </section>
      )}
      {HOME_PAGE_DATA?.services && (
        <section className="w-full h-auto">
          <OurServiceSection data={HOME_PAGE_DATA.services} />
        </section>
      )}
      {HOME_PAGE_DATA?.ourProducts && (
        <section className="w-full h-auto">
          <OurProductsSection data={HOME_PAGE_DATA.ourProducts} />
        </section>
      )}
      {HOME_PAGE_DATA?.latestCaseStudies && latestCaseStudies.length > 0 && (
        <section className="w-full h-auto">
          <LatestCaseStudiesSection data={HOME_PAGE_DATA.latestCaseStudies} projects={latestCaseStudies} />
        </section>
      )}
      {HOME_PAGE_DATA?.process && (
        <section className="w-full h-auto">
          <OurProcessSection data={HOME_PAGE_DATA.process} classNames="pb-0! md:pb-0! xl:pb-0!" />
        </section>
      )}
      {/* {HOME_PAGE_DATA?.testimonials && (
        <section className="w-full h-auto">
          <ClientTestimonial classNames="py-0! md:py-0! xl:py-0!" data={HOME_PAGE_DATA.testimonials} />
        </section>
      )} */}

      {HOME_PAGE_DATA?.faq && (
        <section className="w-full h-auto overflow-hidden">
          <FrequentlyAskedQuestions data={HOME_PAGE_DATA.faq} />
        </section>
      )}
      {HOME_PAGE_DATA?.ourInsights && latestPosts.length > 0 && (
        <section className="w-full h-auto overflow-hidden">
          <OurInsightsSection data={HOME_PAGE_DATA.ourInsights} posts={latestPosts} />
        </section>
      )}
      {HOME_PAGE_DATA?.readyToScale && (
        <section className="w-full h-auto overflow-hidden">
          <ReadyToScaleSection data={HOME_PAGE_DATA.readyToScale} />
        </section>
      )}
      {HOME_PAGE_DATA?.contactUs && (
        <section className="w-full h-auto overflow-hidden">
          <ContactUsSection data={HOME_PAGE_DATA.contactUs} />
        </section>
      )}
    </>
  );
}
