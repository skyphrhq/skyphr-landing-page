import {
  AI_CONSULTING_FAQ_DATA,
  AI_VOICE_AGENT_FAQ_DATA,
  ENTERPRISE_APP_DEVELOPMENT_FAQ_DATA,
  FAQ_DATA,
  HIRE_FULL_STACK_DEVELOPER_FAQ_DATA,
  HIRE_NEXT_JS_DEVELOPER_FAQ_DATA,
  HIRE_NODE_JS_DEVELOPER_FAQ_DATA,
  HIRE_REACT_JS_DEVELOPER_FAQ_DATA,
  HOME_PAGE_FAQ_DATA,
  LLM_INTEGRATION_SERVICE_PAGE_FAQ_DATA,
  SKY_AI_PAGE_FAQ_DATA,
} from "@/app/content/pageContent/faq.data";
import { SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import { PickFaqItems } from "@/app/utils/helpers/helper";
import { FaqPageDataInterface } from "@/app/utils/interface/data.interface";

// Every question on /faq is an existing entry from faq.data.tsx, picked by its exact question text: edit the copy there,
// and it changes on both pages. The FAQPage JSON-LD on /faq is built from these same categories.
export const FAQ_PAGE_DATA: FaqPageDataInterface = {
  metadata: {
    title: "Skyphr FAQ | AI, SaaS Development & Hiring Questions",
    description:
      "Answers to common questions about working with Skyphr: engagement models, NDAs, support, the Sky AI voice agent, custom AI, SaaS builds and hiring developers.",
    openGraph: {
      title: "Skyphr FAQ | AI, SaaS Development & Hiring Questions",
      description:
        "Answers to common questions about working with Skyphr: engagement models, NDAs, support, the Sky AI voice agent, custom AI, SaaS builds and hiring developers.",
      images: "/og-image/faq.png",
      type: "website",
    },
    twitter: {
      title: "Skyphr FAQ | AI, SaaS Development & Hiring Questions",
      description:
        "Answers to common questions about working with Skyphr: engagement models, NDAs, support, the Sky AI voice agent, custom AI, SaaS builds and hiring developers.",
      card: "summary_large_image",
      creator: "@skyphrhq",
      site: "@skyphrhq",
      images: "/og-image/faq.png",
    },
    alternates: {
      canonical: `${SITE_BASE_URL}/faq`,
    },
  },
  hero: {
    header: {
      title: [[{ text: "Frequently" }, { text: "Asked" }, { text: "Questions", variant: "italic" }]],
      description: [
        [
          {
            text: "Answers to common questions about working with Skyphr, our Sky AI voice agent, custom AI development, web and SaaS development, and hiring dedicated developers.",
          },
        ],
      ],
    },
  },
  listing: {
    id: "faq-questions",
    searchLabel: "Search questions",
    searchPlaceholder: "Search by keyword, e.g. NDA, MVP, appointments",
    filtersLabel: "Filter questions by category",
    allCategoriesLabel: "All Questions",
    resultsLabel: "Showing {count} questions",
    emptyState: {
      title: "No questions match your search",
      description: "Try a different keyword or category, or ask us directly and we'll get back to you.",
      clearLabel: "Clear search",
    },
    categories: [
      {
        id: "working-with-skyphr",
        label: "Working with Skyphr",
        faqsItems: [
          ...PickFaqItems(HOME_PAGE_FAQ_DATA, ["Why choose Skyphr for SaaS and AI development?"]),
          ...PickFaqItems(HIRE_REACT_JS_DEVELOPER_FAQ_DATA, ["What engagement models do you offer?"]),
          ...PickFaqItems(HIRE_NODE_JS_DEVELOPER_FAQ_DATA, ["Do you sign NDAs and follow security best practices?"]),
          ...PickFaqItems(FAQ_DATA, ["Who owns the source code and intellectual property after the project is completed?"]),
          ...PickFaqItems(HOME_PAGE_FAQ_DATA, [
            "Do you provide ongoing support after launch?",
            "Do you work with international clients?",
          ]),
        ],
        link: { label: "Learn more about Skyphr", href: "/about-us" },
      },
      {
        id: "sky-ai-voice-agent",
        label: "Sky AI Voice Agent",
        faqsItems: PickFaqItems(AI_VOICE_AGENT_FAQ_DATA, [
          "What can Sky's AI voice agent do?",
          "Can Sky answer calls 24/7?",
          "Can an AI voice agent book appointments?",
          "Can Sky capture and qualify leads?",
          "Can Sky be customized for my business?",
        ]),
        link: { label: "View full product details", href: "/ai-voice-agent" },
      },
      {
        id: "skyai-custom-ai",
        label: "SkyAI & Custom AI",
        faqsItems: [
          ...PickFaqItems(SKY_AI_PAGE_FAQ_DATA, [
            "What AI development services do you provide?",
            "Can you build an AI MVP for a startup?",
          ]),
          ...PickFaqItems(AI_CONSULTING_FAQ_DATA, ["Can Skyphr integrate AI into an existing application?"]),
          ...PickFaqItems(LLM_INTEGRATION_SERVICE_PAGE_FAQ_DATA, [
            "Can you connect an LLM with our company data?",
            "How secure is LLM integration?",
          ]),
        ],
        link: { label: "View full SkyAI details", href: "/sky-ai" },
      },
      {
        id: "web-saas-development",
        label: "Web & SaaS Development",
        faqsItems: [
          ...PickFaqItems(HOME_PAGE_FAQ_DATA, ["Can you build an MVP for a startup?"]),
          ...PickFaqItems(HIRE_NEXT_JS_DEVELOPER_FAQ_DATA, ["Can you build SEO-friendly SaaS platforms using Next.js?"]),
          ...PickFaqItems(ENTERPRISE_APP_DEVELOPMENT_FAQ_DATA, [
            "Can Skyphr integrate enterprise applications with existing systems?",
            "Can enterprise applications scale as the business grows?",
            "Can you build secure enterprise applications?",
          ]),
        ],
        link: { label: "View full service details", href: "/services" },
      },
      {
        id: "hiring-developers",
        label: "Hiring Developers",
        faqsItems: [
          ...PickFaqItems(HIRE_FULL_STACK_DEVELOPER_FAQ_DATA, [
            "Can I hire a dedicated Full Stack Developer?",
            "How quickly can we onboard a Full Stack Developer?",
            "Can your developers work with our existing team?",
          ]),
          ...PickFaqItems(HIRE_REACT_JS_DEVELOPER_FAQ_DATA, ["How do you ensure code quality?"]),
        ],
        link: { label: "View full hiring details", href: "/hire" },
      },
    ],
  },
  readyToScale: {
    header: {
      title: [
        [{ text: "Still" }, { text: "Have" }, { text: "Questions?" }],
        [{ text: "Talk" }, { text: "to" }, { text: "Our" }, { text: "Team", variant: "italic" }],
      ],
      description: [
        [
          {
            text: "Tell us about your product, AI idea or hiring need. We'll answer your questions and suggest the right next step for your project.",
          },
        ],
      ],
    },
    ctas: [
      {
        label: "Start Your Project",
        href: "/contact",
        variant: "CTA_PRIMARY",
        classNames: "min-w-55",
      },
      {
        label: "Book a Call",
        href: "https://cal.com/skyphr/30min",
        variant: "CTA_SECONDARY",
        external: true,
        target: "_blank",
        rel: "noopener noreferrer",
        classNames: "min-w-55",
      },
    ],
  },
};
