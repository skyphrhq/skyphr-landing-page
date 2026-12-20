import SSConsultantsUKCMSWebsiteHeroImage from "@/app/assets/webp/portfolio/ss-consultants-uk-cms-website.webp";
import { SS_CONSULTANTS_UK_CMS_WEBSITE_FAQ_DATA } from "@/app/content/pageContent/faq.data";
import { COMMON_CONTACT_US_SECTION_DATA } from "@/app/content/pageContent/pageData/home.data";
import { SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import { CaseStudyPageDataInterface } from "@/app/utils/interface/data.interface";
import { createElement } from "react";
import {
  LuChartLine,
  LuCloud,
  LuCode,
  LuDatabase,
  LuImage,
  LuLayers,
  LuLayoutDashboard,
  LuMail,
  LuMapPin,
  LuMessageSquare,
  LuMonitorSmartphone,
  LuMousePointerClick,
  LuPalette,
  LuPlug,
  LuRefreshCw,
  LuRocket,
  LuSearch,
  LuSparkles,
} from "react-icons/lu";

export const SS_CONSULTANTS_UK_CMS_WEBSITE_CASE_STUDY_PAGE_DATA: CaseStudyPageDataInterface = {
  metadata: {
    title: "SS Consultants UK Case Study | Payload CMS Website | Skyphr",
    description:
      "Discover how Skyphr built a Next.js and Payload CMS website for SS Consultants UK, featuring boiler quote forms, SMS verification and a flexible content management system.",
    openGraph: {
      title: "SS Consultants UK Case Study | Payload CMS Website | Skyphr",
      description:
        "Discover how Skyphr built a Next.js and Payload CMS website for SS Consultants UK, featuring boiler quote forms, SMS verification and a flexible content management system.",
      images: "/og-image/ss-consultants-uk-cms-website.png",
      type: "website",
    },
    twitter: {
      title: "SS Consultants UK Case Study | Payload CMS Website | Skyphr",
      description:
        "Discover how Skyphr built a Next.js and Payload CMS website for SS Consultants UK, featuring boiler quote forms, SMS verification and a flexible content management system.",
      card: "summary_large_image",
      creator: "@skyphrhq",
      site: "@skyphrhq",
      images: "/og-image/ss-consultants-uk-cms-website.png",
    },
    alternates: {
      canonical: `${SITE_BASE_URL}/portfolio/ss-consultants-uk-cms-website`,
    },
  },
  hero: {
    header: {
      title: [
        [
          { text: "A" },
          { text: "High-Performance" },
          { text: "Website" },
          { text: "for" },
          { text: "Heating" },
          { text: "Service" },
          { text: "Lead", variant: "brand" },
          { text: "Generation", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "Skyphr built a Next.js and Payload CMS website for SS Consultants UK, combining dedicated heating service pages, a multi-step boiler quote form, UK postcode lookup and SMS verification in one flexible platform.",
          },
        ],
      ],
    },
    projectInfo: {
      title: "Project Details",
      items: [
        { label: "Industry", value: "Gas Engineering & Heating Services" },
        { label: "Project Type", value: "Marketing & Lead Generation Website" },
        { label: "Location", value: "Hatfield, Hertfordshire & London, United Kingdom" },

        { label: "Technology", value: "Next.js 16, React 19, TypeScript, Payload CMS 3, PostgreSQL (Neon)" },
      ],
    },
    heroImage: {
      imagePath: SSConsultantsUKCMSWebsiteHeroImage,
      alt: "A High-Performance Website for Heating Service Lead Generation",
      width: 1900,
      height: 997,
    },
  },
  brief: {
    id: "the-brief",
    header: {
      title: [
        [{ text: "A" }, { text: "Website" }, { text: "Built" }, { text: "for" }],
        [{ text: "Better" }, { text: "Customer", variant: "brand" }, { text: "Enquiries", variant: "brand" }],
      ],
      description: [
        [
          {
            text: `Skyphr developed a modern website for SS Consultants UK to present its heating services, simplify boiler quote requests and improve enquiry management. The platform combines clear service information with a flexible CMS and a guided customer journey.`,
          },
        ],
      ],
    },
    cards: [
      {
        title: "Modern Website Experience",
        description:
          "Replace the outdated online presence with a responsive website that presents heating services clearly and helps homeowners find the information they need.",
      },
      {
        title: "Qualified Lead Generation",
        description:
          "Create a guided boiler quote journey that gathers property and installation details, then verifies the customer's mobile number before submitting the enquiry.",
      },
      {
        title: "Flexible Content Management",
        description:
          "Give the internal team control over service pages, FAQs, testimonials, installation galleries and website settings through a central Payload CMS dashboard.",
      },
      {
        title: "Local Search Structure",
        description:
          "Organise six distinct heating services into dedicated pages, each with relevant content, contextual FAQs and clear enquiry actions.",
      },
      {
        title: "Mobile-First Performance",
        description:
          "Build a fast, responsive experience for homeowners searching for boiler installations, servicing and urgent heating repairs on mobile devices.",
      },
      {
        title: "Centralised Enquiry Tracking",
        description:
          "Bring quote requests and general enquiries into one CMS workflow so staff can review customer details and track each enquiry's progress.",
      },
    ],
  },
  challenges: {
    id: "the-challenges",
    header: {
      title: [
        [{ text: "Solving" }, { text: "Key" }, { text: "Website" }, { text: "and" }],
        [{ text: "Lead" }, { text: "Management", variant: "brand" }, { text: "Challenges", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The business needed to move beyond a basic website with generic contact forms. The new platform had to organise multiple heating services, reduce incomplete enquiries, simplify content updates and deliver a smoother mobile experience for homeowners.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Unverified Quote Requests",
        description:
          "Standard contact forms could collect incomplete details and incorrect phone numbers. The business needed a quote process that gathered useful job information and verified mobile numbers.",
      },
      {
        title: "Multiple Services, Different Search Intent",
        description:
          "Boiler installation, servicing, repairs and other heating services required separate landing pages with clear information and relevant local search themes.",
      },
      {
        title: "Developer-Dependent Content Updates",
        description:
          "The team needed to update service information, offers, reviews and installation photos without relying on a developer for routine website changes.",
      },
      {
        title: "Mobile Website Performance",
        description:
          "Homeowners often search for heating services on mobile. The website needed a responsive interface and optimised delivery to support a smoother browsing experience.",
      },
      {
        title: "Disconnected Enquiry Handling",
        description:
          "Incoming requests needed a central location where staff could access customer and property details, review submissions and update lead statuses.",
      },
      {
        title: "Lengthy Quote Submission",
        description:
          "A generic enquiry form did not capture enough information about the property or existing boiler. A guided, multi-step process was needed to collect structured requirements.",
      },
    ],
  },
  product: {
    id: "inside-the-product",
    header: {
      title: [
        [{ text: "A" }, { text: "Complete" }, { text: "Platform" }, { text: "for" }],
        [
          { text: "Heating", variant: "brand" },
          { text: "Services" },
          { text: "and" },
          { text: "Quote", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "The new website brings service pages, a guided boiler quote form and centralised content management into one connected platform. Homeowners can explore heating solutions and submit structured enquiries, while the team can manage content and incoming requests.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Dynamic Heating Service Pages",
        description:
          "Six CMS-powered pages cover boiler installation, servicing, repairs, underfloor heating, powerflushing and central heating, with dedicated content and service-specific calls to action.",
      },
      {
        title: "Multi-Step Boiler Quote Form",
        description:
          "A guided quote wizard collects property type, existing boiler setup, fuel type and installation urgency, helping the team understand the customer's requirements before follow-up.",
      },
      {
        title: "UK Postcode Address Lookup",
        description:
          "Ideal Postcodes integration lets homeowners enter a UK postcode and select their address from suggested results, reducing manual entry and helping capture accurate property details.",
      },
      {
        title: "SMS Mobile Verification",
        description:
          "Twilio sends a one-time passcode to the customer's mobile number before a quote request is completed, helping reduce fake numbers and accidental contact-detail errors.",
      },
      {
        title: "Payload CMS Dashboard",
        description:
          "The internal team can manage service pages, FAQs, customer testimonials, gallery images, pricing callouts and global website settings from one content management system.",
      },
      {
        title: "Centralised Lead Pipeline",
        description:
          "Quote requests and general enquiries are stored in Payload CMS with customer details and submission information, while staff can track progress through New, Contacted and Closed statuses.",
      },
      {
        title: "Service-Specific Enquiry Routing",
        description:
          "Dedicated enquiry forms capture requests from individual service pages, with Resend delivering structured email notifications to the appropriate business inbox.",
      },
      {
        title: "Reviews and Manufacturer Showcase",
        description:
          "Customer testimonials, completed installation photography and manufacturer partnerships with Vaillant, Worcester Bosch and Baxi help communicate experience and service credibility.",
      },
      {
        title: "Mobile-First Interface and Motion",
        description:
          "A dark, responsive interface uses GSAP animations, Lenis smooth scrolling and Swiper carousels to create a consistent browsing experience across screen sizes.",
      },
    ],
  },
  architecture: {
    id: "how-it-fits-together",
    header: {
      title: [
        [{ text: "A" }, { text: "Four-Stage" }, { text: "Journey" }, { text: "for" }],
        [{ text: "Verified" }, { text: "Boiler", variant: "brand" }, { text: "Quotes", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The quote process guides homeowners through address selection, job details and mobile verification before submitting a request. This structured journey helps SS Consultants UK collect more useful property information and reduce incorrect contact details.",
          },
        ],
      ],
    },
    steps: [
      {
        title: "Property Lookup",
        description:
          "The homeowner enters a UK postcode and selects the correct property address using the Ideal Postcodes integration.",
      },
      {
        title: "Job Qualification",
        description:
          "Conditional questions configured in Payload CMS collect details about the property, current boiler setup, fuel type and installation requirements.",
      },
      {
        title: "Mobile Verification",
        description:
          "Twilio sends a one-time SMS passcode. The homeowner verifies the mobile number before the quote request can be completed.",
      },
      {
        title: "Lead Dispatch",
        description:
          "The verified request is saved in Payload CMS and an email notification is sent through Resend so the operations team can follow up.",
        isHighlighted: true,
      },
    ],
    stack: {
      title: "Built With",
      items: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Payload CMS 3",
        "PostgreSQL (Neon)",
        "Twilio",
        "Ideal Postcodes",
        "Resend",
        "Cloudflare R2",
        "GSAP",
      ],
    },
  },
  results: {
    id: "platform-capabilities",
    header: {
      title: [
        [{ text: "Features" }, { text: "That" }, { text: "Improve" }, { text: "Service" }],
        [{ text: "Discovery", variant: "brand" }, { text: "and" }, { text: "Lead Management", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "From postcode lookup and SMS verification to CMS-managed service pages and enquiry tracking, the platform brings essential customer and business workflows together. Each feature is designed to make service discovery and quote submissions easier to manage.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "CMS-Managed Service Content",
        description:
          "Service pages, FAQs and promotional content live in structured CMS collections, so routine updates never require changes to application code.",
      },
      {
        title: "Structured Quote Data",
        description:
          "The quote wizard captures property and boiler information through guided questions, giving the team more context when reviewing a new request.",
      },
      {
        title: "Verified Contact Details",
        description:
          "SMS OTP verification adds a mobile confirmation step to the boiler quote process before the enquiry is submitted.",
      },
      {
        title: "Address Autocomplete",
        description:
          "UK postcode lookup helps homeowners select a property address rather than manually entering every part of their address.",
      },
      {
        title: "Enquiry Status Management",
        description:
          "Staff share one view of incoming requests and can see which enquiries are still waiting for a reply.",
      },
      {
        title: "Automated Email Notifications",
        description:
          "Resend delivers structured notifications for service enquiries, helping route customer requests to the relevant business inbox.",
      },
      {
        title: "Dynamic SEO Metadata",
        description:
          "Page-level metadata, canonical URLs and Open Graph information can be generated dynamically to support search and social sharing requirements.",
      },
      {
        title: "Optimised Media Delivery",
        description:
          "Installation and gallery images are stored using Cloudflare R2 and delivered in modern AVIF and WebP formats to support efficient media loading.",
      },
    ],
  },
  security: {
    id: "technical-engineering",
    header: {
      title: [
        [{ text: "A" }, { text: "Flexible" }, { text: "Website" }, { text: "Built" }, { text: "with" }],
        [
          { text: "Next.js", variant: "brand" },
          { text: "and", variant: "brand" },
          { text: "Payload", variant: "brand" },
          { text: "CMS", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "The platform combines a Next.js frontend, Payload CMS and PostgreSQL with integrations for address lookup, SMS verification and email notifications. This architecture supports structured content, dynamic service pages and ongoing website improvements.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Next.js Frontend",
        description:
          "Next.js 16, React 19 and TypeScript power the responsive frontend, reusable page templates and application functionality.",
        icon: createElement(LuMonitorSmartphone),
      },
      {
        title: "Headless CMS Architecture",
        description:
          "Payload CMS 3 manages structured content and provides the dashboard used to update service pages, FAQs, testimonials, galleries and settings.",
        icon: createElement(LuLayers),
      },
      {
        title: "PostgreSQL Database",
        description:
          "Neon Serverless PostgreSQL provides the database layer for structured content and application records, including submitted enquiries.",
        icon: createElement(LuDatabase),
      },
      {
        title: "Third-Party API Integrations",
        description:
          "Ideal Postcodes supports UK address lookup, Twilio handles SMS verification and Resend delivers transactional enquiry notifications.",
        icon: createElement(LuPlug),
      },
      {
        title: "Static Generation and Revalidation",
        description:
          "Incremental Static Regeneration supports pre-rendered pages and allows content to be refreshed when updates are published through the CMS.",
        icon: createElement(LuRefreshCw),
      },
      {
        title: "Media Storage and Delivery",
        description:
          "Cloudflare R2 stores project and gallery media, with AVIF and WebP delivery supporting optimised image assets.",
        icon: createElement(LuImage),
      },
      {
        title: "Technical SEO Foundations",
        description:
          "Dynamic metadata, canonical URLs, Open Graph information and XML sitemap generation provide key technical elements for search engine discovery.",
        icon: createElement(LuSearch),
      },
      {
        title: "Frontend Interaction",
        description:
          "GSAP, ScrollTrigger, Lenis and Swiper support motion effects, smooth scrolling and interactive carousel components.",
        icon: createElement(LuMousePointerClick),
      },
    ],
  },
  approach: {
    id: "development-approach",
    header: {
      title: [
        [{ text: "From" }, { text: "Business" }, { text: "Requirements" }, { text: "to a" }],
        [
          { text: "Production-Ready", variant: "brand" },
          { text: "Website", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "Skyphr took the project from discovery and user journey planning through UI/UX design, CMS architecture, frontend development and API integration, drawing on its ",
          },
          { text: "web application development", href: "/services#application" },
          { text: " and " },
          { text: "custom software development", href: "/services#software" },
          {
            text: " services. Testing, technical SEO and deployment brought the complete website experience together.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Discovery and Requirements",
        description:
          "We reviewed the business goals, service categories and customer enquiry journey to define the website structure and core platform requirements.",
      },
      {
        title: "UI/UX and Journey Planning",
        description:
          "We planned the mobile-first interface and mapped separate paths for general service enquiries and customers requesting boiler quotes.",
      },
      {
        title: "CMS and Database Architecture",
        description:
          "We modelled the content collections and enquiry data in Payload CMS, connecting the platform to a PostgreSQL database.",
      },
      {
        title: "Frontend and Feature Development",
        description:
          "We built the Next.js website, reusable service page templates, multi-step quote form and central content management experience.",
      },
      {
        title: "API Integrations",
        description:
          "We integrated Ideal Postcodes, Twilio and Resend to support address lookup, SMS verification and enquiry email notifications.",
      },
      {
        title: "SEO, Testing and Deployment",
        description:
          "We implemented metadata, canonical URLs, sitemap functionality and media optimisation, then prepared the website for production deployment.",
      },
    ],
  },
  technologies: {
    id: "technology-stack",
    header: {
      title: [
        [{ text: "The" }, { text: "Technology" }, { text: "Behind a" }],
        [
          { text: "Scalable", variant: "brand" },
          { text: "Service", variant: "brand" },
          { text: "Website", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "Next.js 16, React 19, TypeScript and Payload CMS 3 form the core of the website, on a Neon PostgreSQL database, with Twilio, Ideal Postcodes, Resend and Cloudflare R2 as supporting services for verification, address lookup, email and media. Teams planning a similar build can ",
          },
          { text: "hire Next.js developers", href: "/hire/hire-nextjs-developers" },
          { text: " or " },
          { text: "TypeScript developers", href: "/hire/hire-typescript-developers" },
          { text: " from Skyphr." },
        ],
      ],
    },
    cards: [
      {
        title: "Frontend Framework",
        description: "Next.js 16, React 19",
        icon: createElement(LuMonitorSmartphone),
      },
      {
        title: "Programming Language",
        description: "TypeScript",
        icon: createElement(LuCode),
      },
      {
        title: "Styling",
        description: "Tailwind CSS 4",
        icon: createElement(LuPalette),
      },
      {
        title: "Headless CMS",
        description: "Payload CMS 3, Lexical",
        icon: createElement(LuLayoutDashboard),
      },
      {
        title: "Database",
        description: "PostgreSQL (Neon Serverless)",
        icon: createElement(LuDatabase),
      },
      {
        title: "SMS Verification",
        description: "Twilio",
        icon: createElement(LuMessageSquare),
      },
      {
        title: "Address Lookup",
        description: "Ideal Postcodes",
        icon: createElement(LuMapPin),
      },
      {
        title: "Transactional Email",
        description: "Resend",
        icon: createElement(LuMail),
      },
      {
        title: "Media Storage",
        description: "Cloudflare R2",
        icon: createElement(LuCloud),
      },
      {
        title: "Animation and UI",
        description: "GSAP, ScrollTrigger, Lenis, Swiper",
        icon: createElement(LuSparkles),
      },
      {
        title: "Analytics and Tracking",
        description: "Google Tag Manager",
        icon: createElement(LuChartLine),
      },
      {
        title: "Hosting and Deployment",
        description: "Vercel",
        icon: createElement(LuRocket),
      },
    ],
  },
  impact: {
    id: "business-impact",
    header: {
      title: [
        [{ text: "A Better" }, { text: "Website" }, { text: "for" }, { text: "Enquiry" }],
        [{ text: "Management", variant: "brand" }, { text: "and" }, { text: "Growth", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The new platform gives SS Consultants UK a more manageable website, structured quote submissions and a central place to track enquiries. Dedicated service pages and technical SEO elements also establish a stronger foundation for local search visibility. See more projects like this in the ",
          },
          { text: "Skyphr portfolio", href: "/portfolio" },
          { text: "." },
        ],
      ],
    },
    cards: [
      {
        title: "More Structured Enquiries",
        description:
          "The guided quote form collects property and boiler requirements, giving the team more context than a basic contact form.",
      },
      {
        title: "Mobile Number Confirmation",
        description:
          "SMS OTP verification helps validate customer contact numbers before quote requests are added to the lead workflow.",
      },
      {
        title: "Independent Content Updates",
        description:
          "Staff keep service details, offers, reviews and gallery images current themselves, without waiting on a developer.",
      },
      {
        title: "Dedicated Service Content",
        description:
          "Six individual heating service pages give each offering its own content structure, FAQs and enquiry actions.",
      },
      {
        title: "Organised Lead Tracking",
        description:
          "A simple status workflow helps the operations team keep track of which quote requests have already been followed up.",
      },
      {
        title: "Technical SEO Foundation",
        description:
          "Dynamic metadata, canonical URLs, structured service content and sitemap generation provide a foundation for search engine discovery.",
      },
      {
        title: "Flexible Website Architecture",
        description:
          "The Next.js and Payload CMS setup supports future content updates and functionality without relying on a traditional static website structure.",
      },
      {
        title: "Improved Media Delivery",
        description:
          "Cloudflare R2 and modern image formats support the delivery of installation photography and gallery content.",
      },
    ],
  },
  faq: {
    header: {
      title: [
        [{ text: "Frequently" }, { text: "Asked" }, { text: "Questions" }],
        [{ text: "About" }, { text: "the" }, { text: "Website", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "Find out how the website was built, why Next.js and Payload CMS were selected, and how the boiler quote journey works. These answers explain the platform's integrations, content management features and technical SEO foundations.",
          },
        ],
      ],
    },
    faqsItems: SS_CONSULTANTS_UK_CMS_WEBSITE_FAQ_DATA,
  },
  readyToScale: {
    header: {
      title: [
        [{ text: "Build" }, { text: "a" }, { text: "Website" }, { text: "That" }],
        [
          { text: "Turns" },
          { text: "Visitors", variant: "italic" },
          { text: "into" },
          { text: "Enquiries", variant: "italic" },
        ],
      ],
      description: [
        [
          {
            text: "Skyphr creates custom websites with clear user journeys, flexible content management and integrated lead generation. Build a high-performance digital platform that helps customers discover your services and makes enquiries easier for your team to manage.",
          },
        ],
      ],
    },
    ctas: [
      {
        label: "Start Your Project",
        href: "/contact",
        variant: "CTA_PRIMARY",
      },
      {
        label: "Book a Consultation",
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
