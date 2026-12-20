import AiEventPhotoMatchingHeroImage from "@/app/assets/webp/portfolio/ai-event-photo-matching-platform.webp";
import { AI_EVENT_PHOTO_MATCHING_PLATFORM_FAQ_DATA } from "@/app/content/pageContent/faq.data";
import { COMMON_CONTACT_US_SECTION_DATA } from "@/app/content/pageContent/pageData/home.data";
import { SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import { CaseStudyPageDataInterface } from "@/app/utils/interface/data.interface";
import { createElement } from "react";
import {
  LuCloud,
  LuLayers,
  LuLock,
  LuMonitorSmartphone,
  LuRefreshCw,
  LuScanFace,
  LuServer,
  LuUserCheck,
  LuWorkflow,
  LuZap,
} from "react-icons/lu";

export const AI_EVENT_PHOTO_MATCHING_PLATFORM_CASE_STUDY_PAGE_DATA: CaseStudyPageDataInterface = {
  metadata: {
    title: "AI Event Photo Matching Platform Case Study | Skyphr",
    description:
      "Explore how Skyphr built an AI event photo delivery platform with AWS Rekognition, facial recognition, liveness detection and serverless cloud architecture.",
    openGraph: {
      title: "AI Event Photo Matching Platform Case Study | Skyphr",
      description:
        "Explore how Skyphr built an AI event photo delivery platform with AWS Rekognition, facial recognition, liveness detection and serverless cloud architecture.",
      images: "/og-image/ai-event-photo-matching-platform.png",
      type: "website",
    },
    twitter: {
      title: "AI Event Photo Matching Platform Case Study | Skyphr",
      description:
        "Explore how Skyphr built an AI event photo delivery platform with AWS Rekognition, facial recognition, liveness detection and serverless cloud architecture.",
      card: "summary_large_image",
      creator: "@skyphrhq",
      site: "@skyphrhq",
      images: "/og-image/ai-event-photo-matching-platform.png",
    },
    alternates: {
      canonical: `${SITE_BASE_URL}/portfolio/ai-event-photo-matching-platform`,
    },
  },
  hero: {
    header: {
      title: [
        [
          { text: "AI-Powered" },
          { text: "Event" },
          { text: "Photo", variant: "brand" },
          { text: "Matching", variant: "brand" },
          { text: "Platform" },
          { text: "Development" },
        ],
      ],
      description: [
        [
          {
            text: "Skyphr built an AI-powered event photo delivery platform that uses facial recognition and liveness verification to automate photo discovery. Built with AWS cloud services and modern web technologies, the platform simplifies event photo delivery for photographers, studios and guests.",
          },
        ],
        [
          {
            text: "As a custom computer vision development and serverless SaaS engineering project, the platform pairs AWS Rekognition and AWS Amplify Liveness with AWS Lambda and SQS processing, a Node.js (Fastify) and PostgreSQL backend, Cloudflare R2 storage and a Next.js 16 guest app.",
          },
        ],
      ],
    },
    projectInfo: {
      title: "Project Details",
      items: [
        { label: "Category", value: "AI Development & SaaS Platforms" },
        { label: "Project Type", value: "AI-Powered Event Photography SaaS" },
        { label: "Platform", value: "Web SaaS (studio portal and guest web app)" },
        {
          label: "Technology",
          value: "AWS Rekognition, AWS Amplify Liveness, AWS Lambda, AWS SQS, Cloudflare R2, Node.js (Fastify), PostgreSQL (Prisma), Next.js 16",
        },
      ],
    },
    heroImage: {
      imagePath: AiEventPhotoMatchingHeroImage,
      alt: "AI-powered event photo sharing platform with facial recognition and liveness verification",
      width: 1900,
      height: 997,
    },
  },
  brief: {
    id: "the-brief",
    header: {
      title: [
        [{ text: "Building" }, { text: "an" }, { text: "AI-Powered" }],
        [{ text: "Photo", variant: "brand" }, { text: "Sharing", variant: "brand" }, { text: "Solution" }],
      ],
      description: [
        [
          {
            text: "Skyphr set out to build an intelligent event photo delivery platform that combines computer vision, facial recognition and cloud automation. The platform helps photographers distribute personalized event galleries while giving guests a faster way to find their photographs.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "AI-Powered Photo Discovery",
        description:
          "Develop an AI photo matching solution that identifies people across large event galleries using facial recognition, reducing the need for manual photo sorting and tagging.",
      },
      {
        title: "Seamless Guest Experience",
        description:
          "Create a mobile-first photo sharing application where guests scan a QR code, complete selfie verification and access their personalized event photographs without installing an app.",
      },
      {
        title: "Scalable Image Processing",
        description:
          "Build a cloud-based image processing workflow that supports thousands of high-resolution photographs through direct uploads, asynchronous processing and serverless infrastructure.",
      },
      {
        title: "Secure Facial Verification",
        description:
          "Integrate AI-powered liveness detection to verify guests before face matching, helping prevent image spoofing and unauthorized access to personal photo galleries.",
      },
      {
        title: "Photographer Management System",
        description:
          "Develop a dedicated SaaS dashboard for photographers to create events, manage galleries, organize teams, customize branding and monitor guest engagement.",
      },
      {
        title: "Serverless SaaS Architecture",
        description:
          "Engineer a scalable cloud architecture that processes image uploads and AI workloads independently while supporting unpredictable event traffic and resource usage controls.",
      },
    ],
  },
  challenges: {
    id: "the-challenges",
    header: {
      title: [
        [{ text: "Engineering" }, { text: "Challenges" }, { text: "in" }, { text: "AI" }, { text: "and" }],
        [{ text: "Computer", variant: "brand" }, { text: "Vision", variant: "brand" }, { text: "Development" }],
      ],
      description: [
        [
          {
            text: "Developing an AI-powered photo matching application required Skyphr to address complex computer vision, cloud infrastructure, data privacy and application scalability requirements.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Accurate Facial Recognition",
        description:
          "Matching faces across thousands of event photographs introduces challenges involving lighting conditions, group photos, side profiles and crowded backgrounds. The system needed reliable face indexing and similarity-based search.",
      },
      {
        title: "Secure Identity Verification",
        description:
          "Basic image uploads can be vulnerable to spoofing attempts. The platform required active liveness detection to verify that guests were physically present before accessing facial matching features.",
      },
      {
        title: "High-Volume Image Uploads",
        description:
          "Photographers often upload thousands of high-resolution images after a single event. Processing large media uploads through a conventional backend can introduce performance bottlenecks and infrastructure overhead.",
      },
      {
        title: "Asynchronous AI Processing",
        description:
          "Face indexing, image optimization and notifications involve independent processing workloads. These operations needed a reliable background processing architecture without blocking application requests.",
      },
      {
        title: "Biometric Data Privacy",
        description:
          "Facial recognition applications require careful handling of guest reference selfies and personal photo galleries. Isolating each event's face data and deleting reference selfies and face collections when an event expires were essential platform requirements.",
      },
      {
        title: "Cloud Scalability and Cost Management",
        description:
          "Event photography creates unpredictable traffic patterns. The architecture needed usage quotas, processing controls and scheduled workloads to help manage AWS service consumption and operational costs.",
      },
    ],
  },
  product: {
    id: "inside-the-product",
    header: {
      title: [
        [{ text: "Core" }, { text: "Features" }, { text: "of" }, { text: "the" }],
        [
          { text: "AI-Powered" },
          { text: "Event", variant: "brand" },
          { text: "Photo", variant: "brand" },
          { text: "Platform" },
        ],
      ],
      description: [
        [
          {
            text: "Skyphr developed the platform with intelligent photo matching, automated image processing and photographer management capabilities to simplify event photography workflows.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "AI Facial Recognition and Indexing",
        description:
          "AWS Rekognition detects and indexes faces across uploaded event photographs, creating searchable event collections for automated photo discovery.",
      },
      {
        title: "Automated Photo Matching",
        description:
          "Guest selfies are matched against indexed event photographs using facial similarity search. Only faces at or above a configured 90% similarity threshold are returned, which helps filter out potential false matches.",
      },
      {
        title: "AI Liveness Detection",
        description:
          "AWS Amplify Liveness runs inside the guest verification experience to confirm live human presence before facial matching and reduce attempts involving static images.",
      },
      {
        title: "QR Code Photo Sharing",
        description:
          "Event-specific QR codes allow guests to access personalized photo galleries directly through their mobile browsers without downloading an application.",
      },
      {
        title: "Multi-Event Gallery Access",
        description:
          "Master QR groups connect related occasions, including wedding ceremonies, receptions and multi-day celebrations, into one photo discovery experience.",
      },
      {
        title: "Direct Cloud Photo Uploads",
        description:
          "A high-volume photo uploader transfers images directly to Cloudflare R2 through short-lived presigned URLs, supporting parallel uploads without routing media through the backend API.",
      },
      {
        title: "Photographer and Team Management",
        description:
          "Admin, Photographer and Viewer roles control event access, enabling studios to collaborate with photographers, editors and other team members.",
      },
      {
        title: "White-Label Gallery Experience",
        description:
          "Photography studios can white-label their guest galleries with their own logos and accent colors, with an optional platform attribution badge.",
      },
      {
        title: "Event Analytics and Reporting",
        description:
          "An analytics dashboard tracks guest activity, photo matching timelines, matched deliveries and engagement metrics, with downloadable CSV reports.",
      },
      {
        title: "Secure Photo Downloads and Retention",
        description:
          "Guests can download individual photographs or ZIP bundles in web and original print resolutions. Galleries support expiration dates and optional PIN protection, and reference selfies are deleted when the event expires.",
      },
    ],
  },
  architecture: {
    id: "how-it-works",
    header: {
      title: [
        [
          { text: "An" },
          { text: "Automated" },
          { text: "AI" },
          { text: "Photo" },
          { text: "Matching", variant: "brand" },
          { text: "Workflow", variant: "brand" },
        ],
      ],
      description: [
        [
          { text: "Skyphr's " },
          { text: "AI/ML engineering team", href: "/services#ai-ml" },
          { text: " designed a connected workflow that combines cloud media uploads, facial recognition, identity verification and personalized photo delivery." },
        ],
      ],
    },
    steps: [
      {
        title: "Event Creation",
        description:
          "Photographers create an event through the studio dashboard, configure gallery settings and generate a QR code for guest access.",
      },
      {
        title: "High-Volume Photo Uploads",
        description:
          "Photographers upload event galleries through the studio interface. Images transfer directly to Cloudflare R2 using short-lived presigned URLs.",
      },
      {
        title: "Automated Face Indexing",
        description:
          "AWS Lambda and SQS coordinate asynchronous image processing, while AWS Rekognition detects and indexes faces into event-specific collections.",
      },
      {
        title: "QR-Based Guest Access",
        description:
          "Guests scan the event QR code and open the mobile-first photo discovery application directly through their browsers.",
      },
      {
        title: "Selfie Liveness Verification",
        description:
          "AWS Amplify Liveness verifies that a real person is present during selfie capture before the platform starts the facial matching process.",
      },
      {
        title: "AI Photo Matching",
        description:
          "The system searches the relevant event face collection and retrieves photographs that meet the configured facial similarity threshold.",
      },
      {
        title: "Personalized Photo Delivery",
        description:
          "Guests view their matched event photographs, select favorites and download individual images or ZIP bundles in their preferred resolution.",
        isHighlighted: true,
      },
    ],
    stack: {
      title: "Built With",
      items: [
        "React 19",
        "TypeScript",
        "Vite",
        "TanStack Router",
        "TanStack Query",
        "shadcn/ui",
        "Tailwind CSS v4",
        "Next.js 16",
        "AWS Amplify Liveness",
        "Node.js",
        "Fastify v5",
        "Prisma v6",
        "Zod",
        "JWT",
        "PostgreSQL",
        "Neon Serverless",
        "Cloudflare R2",
        "AWS Rekognition",
        "AWS Lambda",
        "AWS SQS",
        "AWS EventBridge",
        "AWS SAM",
        "Brevo API",
        "Nodemailer",
      ],
    },
  },
  results: {
    id: "platform-capabilities",
    header: {
      title: [
        [{ text: "Custom" }, { text: "AI" }, { text: "and" }, { text: "SaaS" }],
        [
          { text: "Development", variant: "brand" },
          { text: "Capabilities", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "The platform demonstrates how Skyphr combines AI engineering, cloud infrastructure and full-stack development to build intelligent digital products.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Computer Vision Integration",
        description:
          "Implemented facial detection, indexing and similarity-based search using AWS Rekognition to automate photo discovery across large event galleries.",
      },
      {
        title: "AI-Powered Identity Verification",
        description:
          "Integrated active liveness detection into the guest journey to strengthen selfie verification before facial recognition searches.",
      },
      {
        title: "Scalable Cloud File Uploads",
        description:
          "Built direct-to-cloud media upload workflows using presigned URLs and object storage to support large image collections.",
      },
      {
        title: "Serverless Application Architecture",
        description:
          "Used AWS Lambda and SQS to coordinate background processing and independent application workloads, with AWS EventBridge scheduling recurring operations.",
      },
      {
        title: "Multi-Event SaaS Management",
        description:
          "Developed event management capabilities, QR code groups and configurable gallery access for photographers and photography studios.",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Implemented separate permissions for administrators, photographers and viewers to support secure collaboration across studio teams.",
      },
      {
        title: "Analytics and Reporting",
        description:
          "Built centralized dashboards that provide event engagement insights, photo matching activity and downloadable operational reports.",
      },
      {
        title: "Secure Digital Experiences",
        description:
          "Combined authentication, gallery access controls, configurable gallery expiration and deletion of selfies and face data on event expiry to support privacy-focused photo distribution.",
      },
    ],
  },
  security: {
    id: "technical-architecture",
    header: {
      title: [
        [{ text: "Serverless" }, { text: "Architecture" }, { text: "for" }],
        [
          { text: "AI", variant: "brand" },
          { text: "Application", variant: "brand" },
          { text: "Development", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "Skyphr engineered the platform using a serverless-first architecture that separates application requests, media storage and computer vision processing for flexible cloud operations.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Event-Driven Processing Architecture",
        description:
          "AWS Lambda, SQS and EventBridge coordinate image processing, scheduled workflows and background tasks through asynchronous, retry-aware operations.",
        icon: createElement(LuWorkflow),
      },
      {
        title: "Cloud-Based Media Storage",
        description:
          "Cloudflare R2 stores high-resolution event photographs and supports direct browser uploads through presigned URLs, reducing media traffic through the backend API.",
        icon: createElement(LuCloud),
      },
      {
        title: "AWS Computer Vision Integration",
        description:
          "AWS Rekognition powers face detection, indexing and similarity-based searches across event-specific collections for AI-driven photo matching.",
        icon: createElement(LuScanFace),
      },
      {
        title: "Liveness Verification Integration",
        description:
          "AWS Amplify Liveness connects to the guest application to verify live human presence during selfie capture before facial matching.",
        icon: createElement(LuUserCheck),
      },
      {
        title: "Full-Stack Backend Engineering",
        description:
          "Node.js and Fastify power REST API services, while Prisma and PostgreSQL manage application records, event configurations and user access.",
        icon: createElement(LuServer),
      },
      {
        title: "Independent Web Applications",
        description:
          "Separate React and Next.js applications support photographer administration and mobile-first guest experiences, keeping each interface focused on its intended users.",
        icon: createElement(LuMonitorSmartphone),
      },
      {
        title: "Automated Cloud Workflows",
        description:
          "Background queues, scheduled operations, processing quotas and notification limits help coordinate workloads and manage resource consumption across events.",
        icon: createElement(LuRefreshCw),
      },
      {
        title: "Secure Application Infrastructure",
        description:
          "JWT authentication, role-based access permissions, short-lived presigned upload URLs and encryption in transit and at rest support secure application operations and data handling.",
        icon: createElement(LuLock),
      },
    ],
  },
  engineering: {
    id: "privacy-security-and-governance",
    header: {
      title: [
        [{ text: "Privacy," }, { text: "Security" }, { text: "and" }],
        [{ text: "Data", variant: "brand" }, { text: "Governance", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The platform handles guest selfies and face data, so privacy controls were part of the architecture from the start. These are the safeguards built into the platform, without claiming certifications it does not hold.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Encryption In Transit and At Rest",
        description:
          "All traffic between the studio portal, guest app and API runs over HTTPS/TLS, while event photographs in Cloudflare R2 and records in PostgreSQL are encrypted at rest.",
      },
      {
        title: "Event-Level Data Isolation",
        description:
          "Each event has its own AWS Rekognition face collection, so a guest selfie is only compared with that event's photographs, and studio data is scoped to its own studio in the API.",
      },
      {
        title: "Selfie and Face Data Lifecycle",
        description:
          "Guest reference selfies are stored only with their event. When the event expires, the platform deletes the selfies, the event's face collection and its photographs.",
      },
      {
        title: "Liveness Before Matching",
        description:
          "AWS Amplify Liveness checks for a live person before any face search runs, which helps reject printed photos and screen replays used to open someone else's gallery.",
      },
      {
        title: "Role-Based Studio Access",
        description:
          "Admin, Photographer and Viewer roles, JWT authentication and short-lived presigned upload URLs limit who can manage events, upload photographs or view galleries.",
      },
      {
        title: "DPDP and GDPR Considerations",
        description:
          "Event-scoped data, deletion on expiry and access controls are designed with India's DPDP Act and the GDPR in mind. The platform does not hold a formal privacy or biometric certification.",
      },
    ],
  },
  approach: {
    id: "development-process",
    header: {
      title: [
        [{ text: "Our" }, { text: "Approach" }, { text: "to" }, { text: "AI" }, { text: "and" }],
        [{ text: "SaaS" }, { text: "Product", variant: "brand" }, { text: "Engineering", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "Skyphr followed a structured product engineering approach covering discovery, experience design, cloud architecture, AI integration and full-stack application development.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Product Discovery and Planning",
        description:
          "Defined the platform requirements, photographer workflows, guest experience and core AI photo matching capabilities.",
      },
      {
        title: "UI/UX Design and Experience Planning",
        description:
          "Designed the mobile-first guest interface and photographer dashboard, focusing on simple QR access, intuitive gallery management and streamlined uploads.",
      },
      {
        title: "Cloud Architecture Design",
        description:
          "Planned the serverless infrastructure using AWS Lambda, SQS, EventBridge, Cloudflare R2 and AWS Rekognition to support asynchronous image processing.",
      },
      {
        title: "Backend and API Development",
        description:
          "Built the Fastify backend, database models, authentication workflows, event management features and secure media upload orchestration.",
      },
      {
        title: "AI and Computer Vision Integration",
        description:
          "Integrated AWS Rekognition for facial recognition and image indexing, alongside AWS Amplify Liveness for guest identity verification.",
      },
      {
        title: "Full-Stack Application Development",
        description:
          "Developed the photographer studio portal and Next.js guest application, connecting event administration, photo discovery and download functionality.",
      },
      {
        title: "Testing and Workflow Validation",
        description:
          "Focused on upload reliability, background processing, access permissions, facial matching workflows and responsive experiences across mobile devices.",
      },
    ],
  },
  technologies: {
    id: "technology-stack",
    header: {
      title: [
        [{ text: "Six" }, { text: "Core" }, { text: "Technologies" }],
        [{ text: "Powering" }, { text: "the" }, { text: "Platform", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "Skyphr combined computer vision, serverless cloud services and modern web development technologies to engineer an intelligent event photo delivery platform. Fastify, Prisma, PostgreSQL, AWS EventBridge and AWS SAM provide the supporting backend and infrastructure layer.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "AWS Rekognition",
        description:
          "Powers AI facial recognition, face indexing and similarity-based image searches, enabling automated photo matching across large event galleries.",
        icon: createElement(LuScanFace),
      },
      {
        title: "AWS Lambda",
        description:
          "Executes serverless image processing functions and background workflows, allowing the platform to process event photography without continuously running application servers.",
        icon: createElement(LuZap),
      },
      {
        title: "AWS Amplify Liveness",
        description:
          "Provides active selfie liveness verification within the guest experience, helping confirm live human presence before facial matching.",
        icon: createElement(LuUserCheck),
      },
      {
        title: "AWS SQS",
        description:
          "Manages asynchronous image processing jobs and background task coordination, supporting independent processing and retry handling for large event galleries.",
        icon: createElement(LuLayers),
      },
      {
        title: "Cloudflare R2",
        description:
          "Provides cloud object storage for high-resolution event photographs and direct browser uploads through secure presigned URLs.",
        icon: createElement(LuCloud),
      },
      {
        title: "Next.js 16",
        description:
          "Powers the mobile-first guest web application, including QR-based event access, selfie verification, personalized photo galleries and image downloads.",
        icon: createElement(LuMonitorSmartphone),
      },
    ],
  },
  impact: {
    id: "business-impact",
    header: {
      title: [
        [{ text: "Delivering" }, { text: "Business" }, { text: "Value" }, { text: "Through" }],
        [
          { text: "AI-Powered", variant: "brand" },
          { text: "Automation", variant: "brand" },
        ],
      ],
      description: [
        [
          { text: "This project demonstrates how Skyphr applies AI development, computer vision and serverless SaaS engineering to simplify complex business workflows and create scalable digital products. Teams building something similar can " },
          { text: "hire AI developers", href: "/hire/hire-ai-developers" },
          { text: " or " },
          { text: "Node.js backend developers", href: "/hire/hire-nodejs-developers" },
          { text: " from Skyphr." },
        ],
      ],
    },
    cards: [
      {
        title: "Automated Photo Distribution",
        description:
          "Replaces manual photo sorting and shared gallery distribution with AI-powered facial matching that helps guests discover their event photographs.",
      },
      {
        title: "Reduced Manual Workflows",
        description:
          "Automates face indexing and photo discovery to reduce the operational effort involved in organizing and delivering large event galleries.",
      },
      {
        title: "Better Guest Experience",
        description:
          "Provides QR-based photo access, selfie verification and personalized galleries through a mobile-first web application.",
      },
      {
        title: "Streamlined Studio Management",
        description:
          "Brings event creation, photographer collaboration, gallery branding and engagement analytics into a centralized studio management platform.",
      },
      {
        title: "Scalable Cloud Processing",
        description:
          "Uses serverless architecture and asynchronous processing to support large photo uploads and variable event workloads.",
      },
      {
        title: "Privacy-Focused Photo Delivery",
        description:
          "Combines liveness verification, event-level data isolation, gallery expiration and optional PIN protection for more controlled photo access.",
      },
    ],
  },
  faq: {
    header: {
      title: [[{ text: "Frequently" }, { text: "Asked" }], [{ text: "Questions", variant: "brand" }]],
      description: [
        [
          {
            text: "Find answers to common questions about this AI event photo matching platform, including AI facial recognition, selfie liveness verification, QR-based photo sharing, and the technology behind its scalable event photo delivery platform.",
          },
        ],
      ],
    },
    faqsItems: AI_EVENT_PHOTO_MATCHING_PLATFORM_FAQ_DATA,
  },
  readyToScale: {
    header: {
      title: [
        [{ text: "Build" }, { text: "Scalable" }, { text: "AI-Powered" }],
        [{ text: "Software", variant: "italic" }, { text: "with" }, { text: "Skyphr", variant: "italic" }],
      ],
      description: [
        [
          {
            text: "Planning an event photo delivery platform or another computer vision product? Skyphr offers custom computer vision development and serverless SaaS engineering, combining AI integration, modern cloud architecture and full-stack development to build reliable products that automate workflows and support long-term business growth.",
          },
        ],
      ],
    },
    ctas: [
      {
        label: "Discuss Your AI Project",
        href: "/contact",
        variant: "CTA_PRIMARY",
        classNames: "min-w-55",
      },
      {
        label: "View More Case Studies",
        href: "/portfolio",
        variant: "CTA_SECONDARY",
        classNames: "min-w-55",
      },
    ],
  },
  contactUs: COMMON_CONTACT_US_SECTION_DATA,
};
