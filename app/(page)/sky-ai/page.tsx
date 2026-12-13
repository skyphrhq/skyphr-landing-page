import JsonLd from "@/app/components/JsonLd";
import CTAButton from "@/app/components/common/ctaButton";
import SkyAiSubNav from "@/app/components/skyAiSubNav";
import SkyAiTechStrip from "@/app/components/skyAiTechStrip";
import { SKY_AI_PAGE_DATA } from "@/app/content/pageContent/pageData/skyAi.data";
import FrequentlyAskedQuestions from "@/app/screens/common/frequentlyAskedQuestions";
import OurApproachSection from "@/app/screens/common/ourApproachSec";
import ContactUsSection from "@/app/screens/contactUsSection";
import SkyAiBuiltBySection from "@/app/screens/skyAiBuiltBySection";
import SkyAiChallengesSection from "@/app/screens/skyAiChallengesSection";
import SkyAiHeroSection from "@/app/screens/skyAiHeroSection";
import SkyAiSecuritySection from "@/app/screens/skyAiSecuritySection";
import SkyAiServicesSection from "@/app/screens/skyAiServicesSection";
import { normalizePageMetadata } from "@/app/utils/seo/metadata";
import {
  compactSchemas,
  generateBreadcrumbSchema,
  generateFaqSchema,
  generateSoftwareApplicationSchema,
  generateWebPageSchema,
} from "@/app/utils/seo/schema";
import type { Metadata } from "next";

const title =
  typeof SKY_AI_PAGE_DATA.metadata?.title === "string"
    ? SKY_AI_PAGE_DATA.metadata.title
    : "SkyAI by Skyphr | AI Agents, LLM Integration & Workflow Automation";
const description =
  SKY_AI_PAGE_DATA.metadata?.description ??
  "SkyAI is the AI engineering division of Skyphr, building AI agents, LLM integrations, and workflow automations for production.";
const path = "/sky-ai";

export const metadata: Metadata = SKY_AI_PAGE_DATA.metadata
  ? normalizePageMetadata(SKY_AI_PAGE_DATA.metadata, path)
  : { title, description };

function SkyAiPage() {
  const schemas = compactSchemas([
    generateWebPageSchema({ title, description, path }),
    generateSoftwareApplicationSchema({
      id: "https://lens.skyphr.com/#software",
      name: "SkyLens",
      description: "Website audit tool by Skyphr",
      url: "https://lens.skyphr.com",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Cloud-based (SaaS)",
    }),
    SKY_AI_PAGE_DATA.faq ? generateFaqSchema(SKY_AI_PAGE_DATA.faq.faqsItems) : null,
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "SkyAI", path },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schemas} />
      {SKY_AI_PAGE_DATA?.subNav && <SkyAiSubNav items={SKY_AI_PAGE_DATA.subNav} />}
      {SKY_AI_PAGE_DATA?.hero && (
        <section className="w-full h-auto">
          <SkyAiHeroSection data={SKY_AI_PAGE_DATA.hero} />
        </section>
      )}
      {SKY_AI_PAGE_DATA?.techStrip && <SkyAiTechStrip data={SKY_AI_PAGE_DATA.techStrip} />}
      {SKY_AI_PAGE_DATA?.services && (
        <section className="w-full h-auto">
          <SkyAiServicesSection data={SKY_AI_PAGE_DATA.services} />
        </section>
      )}
      <section className="w-full py-10 bg-(--skyai-lavender-bg) border-y border-(--skyai-lavender-border)">
        <div className="skyphr-container flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-instrument-sans text-2xl md:text-3xl font-bold text-(--text-main-color)">
              Meet Sky, Our 24/7 AI Voice Calling Agent
            </h2>
            <p className="pt-2 font-instrument-sans text-base text-(--text-secondary-color)">
              See how Sky answers calls, qualifies leads, and books appointments automatically.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CTAButton btnStyle="CTA_PRIMARY" href="/ai-voice-agent">
              Explore Sky Voice Agent
            </CTAButton>
            <CTAButton
              btnStyle="CTA_SECONDARY"
              theme="LIGHT"
              href="https://cal.com/skyphr/sky-demo"
              target="_blank"
              rel="noopener noreferrer">
              Book Sky Demo
            </CTAButton>
            <CTAButton btnStyle="CTA_SECONDARY" theme="LIGHT" href="/portfolio/sky-ai-voice-calling-agent">
              See the Case Study
            </CTAButton>
          </div>
        </div>
      </section>
      {SKY_AI_PAGE_DATA?.challenges && (
        <section className="w-full h-auto">
          <SkyAiChallengesSection data={SKY_AI_PAGE_DATA.challenges} />
        </section>
      )}
      {SKY_AI_PAGE_DATA?.builtBy && (
        <section className="w-full h-auto">
          <SkyAiBuiltBySection data={SKY_AI_PAGE_DATA.builtBy} />
        </section>
      )}
      {SKY_AI_PAGE_DATA?.ourApproach && (
        <section className="w-full h-auto">
          <OurApproachSection data={SKY_AI_PAGE_DATA.ourApproach} />
        </section>
      )}
      {SKY_AI_PAGE_DATA?.security && (
        <section className="w-full h-auto" aria-labelledby="skyai-security-heading">
          <SkyAiSecuritySection data={SKY_AI_PAGE_DATA.security} />
        </section>
      )}
      {SKY_AI_PAGE_DATA?.faq && (
        <section className="w-full h-auto overflow-hidden">
          <FrequentlyAskedQuestions data={SKY_AI_PAGE_DATA.faq} />
        </section>
      )}
      {SKY_AI_PAGE_DATA?.contactUs && (
        <section className="w-full h-auto overflow-hidden">
          <ContactUsSection data={SKY_AI_PAGE_DATA.contactUs} />
        </section>
      )}
    </>
  );
}

export default SkyAiPage;
