import AiEventPhotoMatchingPlatformImage from "@/app/assets/webp/portfolio/ai-event-photo-matching-platform.webp";
import HealthcareDoctorAppointmentBookingAppImage from "@/app/assets/webp/portfolio/healthcare-doctor-appointment-booking-app.webp";
import OnlineYogaCoursePlatformImage from "@/app/assets/webp/portfolio/online-yoga-course-platform.webp";
import SkyAiVoiceCallingAgentImage from "@/app/assets/webp/portfolio/sky-ai-voice-calling-agent.webp";
import SsConsultantsUkCmsWebsiteImage from "@/app/assets/webp/portfolio/ss-consultants-uk-cms-website.webp";
import { COMMON_CONTACT_US_SECTION_DATA } from "@/app/content/pageContent/pageData/home.data";
import { SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import { PortfolioPageDataInterface } from "@/app/utils/interface/data.interface";
import { createElement } from "react";
import { FaAws } from "react-icons/fa6";
import {
  SiDjango,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlutter,
  SiGooglecloud,
  SiGraphql,
  SiJavascript,
  SiKubernetes,
  SiLangchain,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTypescript,
} from "react-icons/si";

export const PORTFOLIO_PAGE_DATA: PortfolioPageDataInterface = {
  metadata: {
    title: "Skyphr Portfolio | AI & Software Development Projects",
    description:
      "Explore Skyphr's portfolio of AI-powered products, SaaS platforms, custom software, and digital solutions built to solve real business challenges.",
    openGraph: {
      title: "Skyphr Portfolio | AI & Software Development Projects",
      description:
        "Explore Skyphr's portfolio of AI-powered products, SaaS platforms, custom software, and digital solutions built to solve real business challenges.",
      images: "/og-image/home-page.png",
      type: "website",
    },
    twitter: {
      title: "Skyphr Portfolio | AI & Software Development Projects",
      description:
        "Explore Skyphr's portfolio of AI-powered products, SaaS platforms, custom software, and digital solutions built to solve real business challenges.",
      card: "summary_large_image",
      creator: "@skyphrhq",
      site: "@skyphrhq",
      images: "/og-image/home-page.png",
    },
    alternates: {
      canonical: `${SITE_BASE_URL}/portfolio`,
    },
  },
  hero: {
    header: {
      title: [
        [{ text: "Building" }, { text: "Digital" }, { text: "Products" }],
        [
          { text: "That" },
          { text: "Drive" },
          { text: "Real" },
          { text: "Business", variant: "italic" },
          { text: "Growth", variant: "italic" },
        ],
      ],
      description: [
        [
          {
            text: "Explore our portfolio of AI-powered applications, SaaS platforms, and custom software solutions. Discover how Skyphr transforms complex business challenges into scalable digital products.",
          },
        ],
      ],
    },
    ctas: [
      {
        label: "Explore Our Work",
        href: "#our-work",
        variant: "CTA_PRIMARY",
      },
      {
        label: "Start Your Project",
        href: "/contact",
        variant: "CTA_SECONDARY",
      },
    ],
    techSlider: {
      label: "Core technologies we build with",
      technologies: [
        { name: "React", icon: createElement(SiReact) },
        { name: "Next.js", icon: createElement(SiNextdotjs) },
        { name: "TypeScript", icon: createElement(SiTypescript) },
        { name: "JavaScript", icon: createElement(SiJavascript) },
        { name: "Node.js", icon: createElement(SiNodedotjs) },
        { name: "NestJS", icon: createElement(SiNestjs) },
        { name: "Express.js", icon: createElement(SiExpress) },
        { name: "Python", icon: createElement(SiPython) },
        { name: "FastAPI", icon: createElement(SiFastapi) },
        { name: "Django", icon: createElement(SiDjango) },
        { name: "GraphQL", icon: createElement(SiGraphql) },
        { name: "PostgreSQL", icon: createElement(SiPostgresql) },
        { name: "MongoDB", icon: createElement(SiMongodb) },
        { name: "Redis", icon: createElement(SiRedis) },
        { name: "OpenAI", icon: createElement(SiOpenai) },
        { name: "LangChain", icon: createElement(SiLangchain) },
        { name: "AWS", icon: createElement(FaAws) },
        { name: "Google Cloud", icon: createElement(SiGooglecloud) },
        { name: "Docker", icon: createElement(SiDocker) },
        { name: "Kubernetes", icon: createElement(SiKubernetes) },
        { name: "React Native", icon: createElement(SiReact) },
        { name: "Flutter", icon: createElement(SiFlutter) },
      ],
    },
  },
  listing: {
    id: "our-work",
    header: {
      title: [
        [{ text: "Explore" }, { text: "Our" }, { text: "Digital" }, { text: "Product" }],
        [
          { text: "Development", variant: "italic" },
          { text: "Portfolio", variant: "italic" },
        ],
      ],
      description: [
        [
          {
            text: "Discover how we design and develop AI-powered solutions, SaaS applications, and custom software products that help businesses streamline operations, improve experiences, and scale faster.",
          },
        ],
      ],
    },
    allProjectsLabel: "All Projects",
    filtersLabel: "Filter projects by category",
    filters: [
      { id: "ai-machine-learning", label: "AI & Machine Learning" },
      { id: "saas-web-applications", label: "SaaS & Web Applications" },
      { id: "custom-software", label: "Custom Software" },
      { id: "web-mobile-applications", label: "Web & Mobile Applications" },
      { id: "automation-ai-agents", label: "Automation & AI Agents" },
    ],
    ctaLabel: "View Case Study",
    projects: [
      {
        slug: "healthcare-doctor-appointment-booking-app",
        title: "CareSlot – Healthcare Doctor Appointment Booking App",
        category: "Web & Mobile Applications",
        filterIds: ["web-mobile-applications", "custom-software"],
        description:
          "A healthcare mobile app for iOS and Android with real-time doctor appointment booking, medical records and doctor-patient messaging.",
        technologies: ["React Native", "Expo", "Node.js", "PostgreSQL", "Socket.IO"],
        image: {
          imagePath: HealthcareDoctorAppointmentBookingAppImage,
          alt: "CareSlot healthcare mobile app with doctor appointment booking, home dashboard and doctor profile screens",
          width: 2480,
          height: 1200,
        },
      },
      {
        slug: "ai-event-photo-matching-platform",
        title: "AI-Powered Event Photo Matching Platform",
        category: "AI & Machine Learning",
        filterIds: ["ai-machine-learning", "saas-web-applications"],
        description:
          "An AI-powered photo discovery platform that matches event attendees with their photos using intelligent facial recognition technology.",
        technologies: ["AWS Rekognition", "Next.js", "Node.js", "AWS Lambda"],
        image: {
          imagePath: AiEventPhotoMatchingPlatformImage,
          alt: "AI event photo matching platform with facial recognition and selfie verification",
          width: 2480,
          height: 1200,
        },
      },
      {
        slug: "sky-ai-voice-calling-agent",
        title: "Sky – AI Voice Calling Agent",
        category: "Automation & AI Agents",
        filterIds: ["automation-ai-agents", "ai-machine-learning", "saas-web-applications"],
        description:
          "An intelligent AI voice calling solution designed to automate conversations, manage customer interactions, and streamline business communication.",
        technologies: ["Python", "FastAPI", "Next.js", "OpenAI", "Plivo"],
        image: {
          imagePath: SkyAiVoiceCallingAgentImage,
          alt: "Sky AI voice calling agent platform with client and admin dashboards",
          width: 2480,
          height: 1200,
        },
      },
      {
        slug: "online-yoga-course-platform",
        title: "Online Yoga Course Platform",
        category: "SaaS & Web Applications",
        filterIds: ["saas-web-applications", "custom-software", "web-mobile-applications"],
        description:
          "A custom e-learning platform with online course sales, protected video streaming, Razorpay payments and student management.",
        technologies: ["Next.js", "React", "Node.js", "PostgreSQL"],
        image: {
          imagePath: OnlineYogaCoursePlatformImage,
          alt: "Custom online yoga course platform with course sales and protected video streaming",
          width: 2480,
          height: 1200,
        },
      },
      {
        slug: "ss-consultants-uk-cms-website",
        title: "SS Consultants UK – Lead Generation Website",
        category: "Web & Mobile Applications",
        filterIds: ["web-mobile-applications", "custom-software"],
        description:
          "A Next.js and Payload CMS website with heating service pages, a multi-step boiler quote form and SMS-verified leads.",
        technologies: ["Next.js", "Payload CMS", "PostgreSQL", "Twilio"],
        image: {
          imagePath: SsConsultantsUkCmsWebsiteImage,
          alt: "SS Consultants UK heating services website with a multi-step boiler quote form",
          width: 2480,
          height: 1200,
        },
      },
    ],
  },
  readyToScale: {
    header: {
      title: [
        [{ text: "Build" }, { text: "Scalable" }, { text: "AI-Powered" }],
        [{ text: "Software" }, { text: "with" }, { text: "Skyphr", variant: "italic" }],
      ],
      description: [
        [
          {
            text: "From AI-powered applications to scalable SaaS platforms, Skyphr helps businesses turn complex ideas into reliable digital products. Let's build a solution that moves your business forward.",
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
  contactUs: COMMON_CONTACT_US_SECTION_DATA,
};
