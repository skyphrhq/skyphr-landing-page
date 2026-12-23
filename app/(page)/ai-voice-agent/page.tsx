import JsonLd from "@/app/components/JsonLd";
import CTAButton from "@/app/components/common/ctaButton";
import { AI_VOICE_AGENT_PAGE_DATA } from "@/app/content/pageContent/pageData/aiVoiceAgent.data";
import FrequentlyAskedQuestions from "@/app/screens/common/frequentlyAskedQuestions";
import ContactUsSection from "@/app/screens/contactUsSection";
import ReadyToScaleSection from "@/app/screens/readyToScaleSection";
import SkyVoiceAfterCallSection from "@/app/screens/skyVoiceAfterCallSection";
import SkyVoiceCallFlowSection from "@/app/screens/skyVoiceCallFlowSection";
import SkyVoiceDemoVideoSection from "@/app/screens/skyVoiceDemoVideoSection";
import SkyVoiceHeroSection from "@/app/screens/skyVoiceHeroSection";
import SkyVoiceHoursSection from "@/app/screens/skyVoiceHoursSection";
import SkyVoiceTransferSection from "@/app/screens/skyVoiceTransferSection";
import SkyVoiceTrustSection from "@/app/screens/skyVoiceTrustSection";
import SkyVoiceWhoForSection from "@/app/screens/skyVoiceWhoForSection";
import { COMMON_SECTION_PADDING } from "@/app/utils/constants/common.constant";
import { normalizePageMetadata } from "@/app/utils/seo/metadata";
import {
  compactSchemas,
  generateBreadcrumbSchema,
  generateFaqSchema,
  generateServiceSchema,
  generateSoftwareApplicationSchema,
  generateWebPageSchema,
} from "@/app/utils/seo/schema";
import type { Metadata } from "next";

const title =
  typeof AI_VOICE_AGENT_PAGE_DATA.metadata?.title === "string"
    ? AI_VOICE_AGENT_PAGE_DATA.metadata.title
    : "Sky – AI Voice Agent That Answers Every Call | Skyphr";
const description =
  AI_VOICE_AGENT_PAGE_DATA.metadata?.description ??
  "Sky is the AI voice agent built by Skyphr. It answers your business calls, books meetings and saves every lead.";
const path = "/ai-voice-agent";

export const metadata: Metadata = AI_VOICE_AGENT_PAGE_DATA.metadata
  ? normalizePageMetadata(AI_VOICE_AGENT_PAGE_DATA.metadata, path)
  : { title, description };

function AiVoiceAgentPage() {
  const schemas = compactSchemas([
    generateWebPageSchema({ title, description, path }),
    generateServiceSchema({ name: "Sky, AI Voice Agent", description, path }),
    generateSoftwareApplicationSchema({
      id: "https://skyphr.com/ai-voice-agent#software",
      name: "Sky",
      alternateName: "Sky AI Voice Agent",
      description:
        "AI voice calling agent and AI phone receptionist for 24/7 inbound call answering, lead qualification, Cal.com appointment booking, human call transfer and call transcripts.",
      url: "https://skyphr.com/ai-voice-agent",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Cloud-based (SaaS)",
      featureList: [
        "24/7 AI call answering for inbound calls",
        "AI phone receptionist",
        "Lead qualification",
        "Appointment booking on Cal.com",
        "Message taking for staff",
        "Human call transfer with priority order and fallback",
        "Transfer hours per team and per contact",
        "Call transcription",
        "Call outcome tagging",
        "Post-call summaries and lead extraction",
      ],
    }),
    AI_VOICE_AGENT_PAGE_DATA.faq ? generateFaqSchema(AI_VOICE_AGENT_PAGE_DATA.faq.faqsItems) : null,
    generateBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "SkyAI", path: "/sky-ai" },
      { name: "AI Voice Agent", path },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schemas} />
      {AI_VOICE_AGENT_PAGE_DATA?.hero && (
        <section className="w-full h-auto">
          <SkyVoiceHeroSection data={AI_VOICE_AGENT_PAGE_DATA.hero} />
        </section>
      )}
      {AI_VOICE_AGENT_PAGE_DATA?.demoVideo && (
        <section className="w-full h-auto">
          <SkyVoiceDemoVideoSection
            data={AI_VOICE_AGENT_PAGE_DATA.demoVideo}
            classNames={`${COMMON_SECTION_PADDING} pb-0! md:pb-0! xl:pb-0!`}
          />
        </section>
      )}
      {AI_VOICE_AGENT_PAGE_DATA?.callFlow && (
        <section className="w-full h-auto">
          <SkyVoiceCallFlowSection data={AI_VOICE_AGENT_PAGE_DATA.callFlow} />
        </section>
      )}
      {AI_VOICE_AGENT_PAGE_DATA?.transfer && (
        <section className="w-full h-auto">
          <SkyVoiceTransferSection data={AI_VOICE_AGENT_PAGE_DATA.transfer} />
        </section>
      )}
      {AI_VOICE_AGENT_PAGE_DATA?.hours && (
        <section className="w-full h-auto">
          <SkyVoiceHoursSection data={AI_VOICE_AGENT_PAGE_DATA.hours} />
        </section>
      )}
      {AI_VOICE_AGENT_PAGE_DATA?.afterCall && (
        <section className="w-full h-auto">
          <SkyVoiceAfterCallSection data={AI_VOICE_AGENT_PAGE_DATA.afterCall} />
        </section>
      )}
      {AI_VOICE_AGENT_PAGE_DATA?.whoFor && (
        <section className="w-full h-auto">
          <SkyVoiceWhoForSection data={AI_VOICE_AGENT_PAGE_DATA.whoFor} />
        </section>
      )}
      {AI_VOICE_AGENT_PAGE_DATA?.trust && (
        <section className="w-full h-auto">
          <SkyVoiceTrustSection data={AI_VOICE_AGENT_PAGE_DATA.trust} />
        </section>
      )}
      <section className="w-full py-10 bg-(--about-us-card-bg) border-y border-(--border-color)">
        <div className="skyphr-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-instrument-sans text-base md:text-lg font-medium text-(--text-main-color)">
            Want to learn how businesses deploy AI voice agents in production?
          </p>
          <div className="flex flex-wrap gap-3">
            <CTAButton btnStyle="CTA_SECONDARY" theme="LIGHT" href="/portfolio/sky-ai-voice-calling-agent">
              See the Case Study
            </CTAButton>
            <CTAButton btnStyle="CTA_SECONDARY" theme="LIGHT" href="/blog/ai-voice-agent-for-business">
              Read Our AI Voice Agent Guide
            </CTAButton>
          </div>
        </div>
      </section>
      {AI_VOICE_AGENT_PAGE_DATA?.faq && (
        <section className="w-full h-auto overflow-hidden">
          <FrequentlyAskedQuestions classNames="pb-0! md:pb-0! xl:pb-0!" data={AI_VOICE_AGENT_PAGE_DATA.faq} />
        </section>
      )}

      {AI_VOICE_AGENT_PAGE_DATA?.readyToScale && (
        <section className="w-full h-auto overflow-hidden">
          <ReadyToScaleSection data={AI_VOICE_AGENT_PAGE_DATA.readyToScale} />
        </section>
      )}
      {AI_VOICE_AGENT_PAGE_DATA?.contactUs && (
        <section className="w-full h-auto overflow-hidden">
          <ContactUsSection data={AI_VOICE_AGENT_PAGE_DATA.contactUs} />
        </section>
      )}
    </>
  );
}

export default AiVoiceAgentPage;
