import {
  ABOUT_US_INFO_CARD_DATA,
  FEATURED_WORK_DATA,
  OUR_SERVICE_CARD_DATA,
} from "@/app/content/pageContent/common.data";
import { HOME_PAGE_FAQ_DATA } from "@/app/content/pageContent/faq.data";
import { OUR_PROCESS_DATA } from "@/app/content/pageContent/ourProcess.data";
import { AI_VOICE_AGENT_PAGE_DATA } from "@/app/content/pageContent/pageData/aiVoiceAgent.data";
import { CLIENT_TESTIMONIAL_DATA } from "@/app/content/pageContent/testimonial.data";
import { SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import { CommonPageDataInterface, ContactUsSectionInterface } from "@/app/utils/interface/page.interface";

export const COMMON_CONTACT_US_SECTION_DATA: ContactUsSectionInterface = {
  header: {
    title: [
      [{ text: "Let’s " }, { text: "Talk ", variant: "italic" }],
      [{ text: "About Your " }, { text: "Project", variant: "italic", classNames: "font-semibold" }],
    ],

    description: [
      [
        {
          text: "Have a question or idea? Share your requirements and we’ll get back to you within 24 hours.",
        },
      ],
    ],
  },
};

export const HOME_PAGE_DATA: CommonPageDataInterface = {
  metadata: {
    title: "Skyphr | AI Development, SaaS Development & UI/UX Design Company",
    description:
      "Skyphr helps startups and businesses build AI-powered products, scalable SaaS platforms, and intuitive UI/UX designs. Partner with us to turn your idea into a market-ready solution.",
    openGraph: {
      title: "Skyphr | AI Development, SaaS Development & UI/UX Design Company",
      description:
        "Skyphr helps startups and businesses build AI-powered products, scalable SaaS platforms, and intuitive UI/UX designs. Partner with us to turn your idea into a market-ready solution.",
      images: "/og-image/home-page.png",
      type: "website",
    },
    twitter: {
      title: "Skyphr | AI Development, SaaS Development & UI/UX Design Company",
      description:
        "Skyphr helps startups and businesses build AI-powered products, scalable SaaS platforms, and intuitive UI/UX designs. Partner with us to turn your idea into a market-ready solution.",
      card: "summary_large_image",
      creator: "@skyphrhq",
      site: "@skyphrhq",
      images: "/og-image/home-page.png",
    },
    alternates: {
      canonical: `${SITE_BASE_URL}`,
    },
  },
  hero: {
    header: {
      title: [
        [{ text: "Build Scalable " }, { text: "Digital Products,", variant: "italic" }],
        [{ text: "SaaS Platforms & " }, { text: "AI Systems", variant: "italic" }],
      ],
      description: [
        [
          {
            text: "Skyphr is a global AI development company and digital product development partner helping startups, SaaS businesses, and enterprises design, build, and scale innovative software solutions. From UI/UX design and SaaS development to AI automation services, we create high-performance digital products that accelerate growth.",
          },
        ],
      ],
    },
    ctas: [
      {
        label: "Get Your Product Built",
        href: "/contact",
        variant: "CTA_PRIMARY",
      },
      {
        label: "Book a Call",
        href: "https://cal.com/skyphr/30min",
        variant: "CTA_SECONDARY",
        external: true,
        target: "_blank",
        rel: "noopener noreferrer",
      },
    ],
    trustedBy: ["ABC", "XYZ", "PQR"],
  },
  featuredWorks: {
    featuredWorksData: FEATURED_WORK_DATA,
  },
  about: {
    header: {
      title: [
        [
          { text: "An Engineering-First Studio" },
          { text: "Built for Speed, Scale &", variant: "italic" },
          { text: "Real Business Outcomes" },
        ],
      ],
      description: [
        [
          {
            text: "At Skyphr, we partner with startups, SaaS companies, and enterprises worldwide to design, develop, and scale custom digital products, AI-powered solutions, and web applications. Our team combines strategic product thinking, modern software development, and AI innovation to deliver scalable systems built for performance, reliability, and long-term business growth.",
          },
        ],
        // [
        //   {
        //     text: "Whether you're launching an MVP, building a SaaS platform, automating operations with AI, or scaling an existing product, we help turn ambitious ideas into market-ready solutions.",
        //   },
        // ],
      ],
    },
    cta: {
      label: "Get Your Product Built",
      href: "/contact",
      variant: "CTA_PRIMARY",
    },
    cards: ABOUT_US_INFO_CARD_DATA,
  },

  services: {
    header: {
      title: [[{ text: "Our Services" }]],
    },
    items: OUR_SERVICE_CARD_DATA,
  },

  process: {
    header: {
      title: [
        [
          { text: "Our " },
          { text: "Simple", variant: "italic" },
          { text: " & " },
          { text: "Proven ", variant: "italic" },
        ],
        [{ text: "Product " }, { text: "Development  ", variant: "italic" }, { text: " Process" }],
      ],
      description: [
        [
          {
            text: "From idea validation to product launch and continuous optimization, our proven development process helps businesses build digital products faster and with confidence.",
          },
        ],
      ],
    },
    steps: OUR_PROCESS_DATA,
  },

  testimonials: {
    header: {
      title: [[{ text: "Trusted by Clients " }, { text: "Worldwide", variant: "italic", classNames: "font-bold" }]],
      description: [
        [
          {
            text: "Businesses across Europe, North America, and global markets trust Skyphr to deliver scalable software products, SaaS platforms, and AI-powered solutions that drive measurable growth.",
          },
        ],
        // [
        //   {
        //     text: "We focus on delivering results, building long-term partnerships, and helping companies launch products faster with confidence.",
        //   },
        // ],
      ],
    },
    clientsFeedback: CLIENT_TESTIMONIAL_DATA,
  },

  ourProducts: {
    header: {
      title: [
        [
          { text: "AI", variant: "italic" },
          { text: "Voice", variant: "italic" },
          { text: "Agent" },
          { text: "for" },
          { text: "Smarter" },
        ],
        [{ text: "Business" }, { text: "Communication" }],
      ],
      description: [[{ text: "Meet Sky, an AI-powered voice calling agent that answers business calls 24/7, handles customer enquiries, qualifies leads, and books appointments through natural, automated conversations." }]],
    },
    // Every string comes from the /ai-voice-agent page data (and the navbar "Meet Sky" card), so edit it there
    skySpotlight: {
      title: AI_VOICE_AGENT_PAGE_DATA.hero.header.title,
      description: AI_VOICE_AGENT_PAGE_DATA.hero.header.description?.[0]?.[0]?.text ?? "",
      ctas: AI_VOICE_AGENT_PAGE_DATA.hero.ctas ?? [],
      pageLink: { label: "See how Sky works", href: "/ai-voice-agent" },
      liveLabel: AI_VOICE_AGENT_PAGE_DATA.hero.console.statusLabels.live,
      sky: AI_VOICE_AGENT_PAGE_DATA.hero.console.sky,
      caller: AI_VOICE_AGENT_PAGE_DATA.hero.console.caller,
      // The booking half of the English demo call ("Could I speak to someone this week?" → "Done.")
      script: AI_VOICE_AGENT_PAGE_DATA.hero.console.languages.options[0].script.slice(2),
      booked: AI_VOICE_AGENT_PAGE_DATA.hero.console.languages.options[0].booked,
    },
  },
  faq: {
    header: {
      title: [
        [{ text: "Got" }, { text: "Questions?", variant: "italic" }],
        [{ text: "We've Got " }, { text: "Answers", variant: "italic" }],
      ],
      description: [
        [
          { text: "Everything you need to know before starting your project with " },
          { text: "Skyphr", variant: "brand", classNames: "font-bold" },
        ],
      ],
    },
    faqsItems: HOME_PAGE_FAQ_DATA,
  },
  latestCaseStudies: {
    header: {
      title: [[{ text: "Our Latest" }], [{ text: "Case " }, { text: "Studies", variant: "italic" }]],
      description: [
        [
          {
            text: "See how we turn ideas into AI products, SaaS platforms, and custom software that solve real business problems, from first sketch to launch and beyond.",
          },
        ],
      ],
    },
    ctaLabel: "View Case Study",
    cta: {
      label: "Explore All Case Studies",
      href: "/portfolio",
      variant: "CTA_PRIMARY",
    },
  },
  ourInsights: {
    header: {
      title: [[{ text: "Insights That Build" }], [{ text: "Better " }, { text: "Products", variant: "italic" }]],
      description: [
        [
          {
            text: "Practical guides and lessons from the Skyphr team on AI, SaaS development, and building software that scales, drawn from the products we design, build, and run for our clients.",
          },
        ],
      ],
    },
    readMoreLabel: "Read article",
    featuredLabel: "Featured",
    cta: {
      label: "Explore Insights",
      href: "/blog",
      variant: "CTA_PRIMARY",
    },
  },
  readyToScale: {
    header: {
      title: [
        [{ text: "Ready to " }, { text: "Scale?", variant: "italic" }],
        [{ text: " Get Your " }, { text: "Custom Roadmap", variant: "italic" }],
      ],
      description: [
        [
          {
            text: "Book a free 30-minute call to discuss your goals, challenges, and how we can help you build, launch, and scale faster with",
          },
          { text: "Skyphr.", classNames: "font-semibold" },
        ],
      ],
    },
    ctas: [
      {
        label: "Book a Free Call",
        href: "https://cal.com/skyphr/30min",
        variant: "CTA_SECONDARY",
        external: true,
        target: "_blank",
        rel: "noopener noreferrer",
        classNames: "min-w-55",
      },
    ],
  },
  contactUs: COMMON_CONTACT_US_SECTION_DATA,
};
