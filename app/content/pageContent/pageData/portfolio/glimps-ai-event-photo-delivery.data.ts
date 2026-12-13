import GlimpsHeroImage from "@/app/assets/webp/portfolio/glimps-ai-event-photo-delivery.webp";
import { GLIMPS_AI_EVENT_PHOTO_DELIVERY_FAQ_DATA } from "@/app/content/pageContent/faq.data";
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

export const GLIMPS_AI_EVENT_PHOTO_DELIVERY_CASE_STUDY_PAGE_DATA: CaseStudyPageDataInterface = {
  metadata: {
    title: "Glimps Case Study | AI Event Photo Matching | Skyphr",
    description:
      "Explore how Skyphr is building an AI photo sharing platform with AWS Rekognition, facial recognition, liveness detection and serverless cloud architecture.",
    openGraph: {
      title: "Glimps Case Study | AI Event Photo Matching | Skyphr",
      description:
        "Explore how Skyphr is building an AI photo sharing platform with AWS Rekognition, facial recognition, liveness detection and serverless cloud architecture.",
      images: "/og-image/glimps-ai-event-photo-delivery.png",
      type: "website",
    },
    twitter: {
      title: "Glimps Case Study | AI Event Photo Matching | Skyphr",
      description:
        "Explore how Skyphr is building an AI photo sharing platform with AWS Rekognition, facial recognition, liveness detection and serverless cloud architecture.",
      card: "summary_large_image",
      creator: "@skyphrhq",
      site: "@skyphrhq",
      images: "/og-image/glimps-ai-event-photo-delivery.png",
    },
    alternates: {
      canonical: `${SITE_BASE_URL}/portfolio/glimps-ai-event-photo-delivery`,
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
            text: "Skyphr is engineering Glimps, an AI-powered event photo sharing platform that uses facial recognition and liveness verification to automate photo discovery. Built with AWS cloud services and modern web technologies, the platform simplifies event photo delivery for photographers, studios and guests.",
          },
        ],
      ],
    },
    projectInfo: {
      title: "Project Details",
      items: [
        { label: "Category", value: "AI Development & SaaS Platforms" },
        { label: "Project Type", value: "AI-Powered Event Photography SaaS" },
        { label: "Status", value: "In Development" },
        { label: "Platform", value: "glimps.cloud" },
        {
          label: "Technology",
          value: "AWS Rekognition, AWS Lambda, AWS Amplify Liveness, AWS SQS, Cloudflare R2, Next.js 16",
        },
      ],
    },
    heroImage: {
      imagePath: GlimpsHeroImage,
      alt: "AI-powered event photo sharing platform with facial recognition and liveness verification",
      width: 2480,
      height: 1200,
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
            text: "Skyphr set out to build an intelligent event photo delivery platform that combines computer vision, facial recognition and cloud automation. Glimps helps photographers distribute personalised event galleries while giving guests a faster way to find their photographs.",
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
          "Create a mobile-first photo sharing application where guests scan a QR code, complete selfie verification and access their personalised event photographs without installing an app.",
      },
      {
        title: "Scalable Image Processing",
        description:
          "Build a cloud-based image processing workflow that supports thousands of high-resolution photographs through direct uploads, asynchronous processing and serverless infrastructure.",
      },
      {
        title: "Secure Facial Verification",
        description:
          "Integrate AI-powered liveness detection to verify guests before face matching, helping prevent image spoofing and unauthorised access to personal photo galleries.",
      },
      {
        title: "Photographer Management System",
        description:
          "Develop a dedicated SaaS dashboard for photographers to create events, manage galleries, organise teams, customise branding and monitor guest engagement.",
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
          "Photographers may upload 2,000 to 5,000+ high-resolution images after an event. Processing large media uploads through a conventional backend can introduce performance bottlenecks and infrastructure overhead.",
      },
      {
        title: "Asynchronous AI Processing",
        description:
          "Face indexing, image optimisation and notifications involve independent processing workloads. These operations needed a reliable background processing architecture without blocking application requests.",
      },
      {
        title: "Biometric Data Privacy",
        description:
          "Facial recognition applications require careful handling of guest reference selfies and personal photo galleries. Automatic selfie deletion and event-level privacy controls were essential platform requirements.",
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
            text: "Skyphr developed Glimps with intelligent photo matching, automated image processing and photographer management capabilities to simplify event photography workflows.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "AI Facial Recognition and Indexing",
        description:
          "Integrate AWS Rekognition to detect and index faces across uploaded event photographs, creating searchable event collections for automated photo discovery.",
      },
      {
        title: "Automated Photo Matching",
        description:
          "Match guest selfies against indexed event photographs using facial similarity search. The current workflow uses a 90%+ similarity threshold to help filter potential false matches.",
      },
      {
        title: "AI Liveness Detection",
        description:
          "Integrate AWS Amplify Liveness into the guest verification experience to confirm live human presence before facial matching and reduce attempts involving static images.",
      },
      {
        title: "QR Code Photo Sharing",
        description:
          "Generate event-specific QR codes that allow guests to access personalised photo galleries directly through their mobile browsers without downloading an application.",
      },
      {
        title: "Multi-Event Gallery Access",
        description:
          "Connect related occasions, including wedding ceremonies, receptions and multi-day celebrations, through master QR groups for a unified photo discovery experience.",
      },
      {
        title: "Direct Cloud Photo Uploads",
        description:
          "Build a high-volume photo uploader that transfers images directly to Cloudflare R2 through secure presigned URLs, supporting parallel uploads without routing media through the backend API.",
      },
      {
        title: "Photographer and Team Management",
        description:
          "Provide Admin, Photographer and Viewer roles with controlled event access, enabling studios to collaborate with photographers, editors and other team members.",
      },
      {
        title: "White-Label Gallery Experience",
        description:
          "Enable photography studios to customise their gallery interfaces using their own logos and accent colours, with an optional platform attribution badge.",
      },
      {
        title: "Event Analytics and Reporting",
        description:
          "Create an analytics dashboard to track guest activity, photo matching timelines, matched deliveries and engagement metrics, with downloadable CSV reports.",
      },
      {
        title: "Secure Photo Downloads and Retention",
        description:
          "Allow guests to download individual photographs or ZIP bundles in web and original print resolutions. Support automatic selfie deletion, gallery expiration and optional PIN protection.",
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
          {
            text: "Skyphr designed a connected workflow that combines cloud media uploads, facial recognition, identity verification and personalised photo delivery.",
          },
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
        title: "Personalised Photo Delivery",
        description:
          "Guests view their matched event photographs, select favourites and download individual images or ZIP bundles in their preferred resolution.",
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
            text: "The Glimps platform demonstrates how Skyphr combines AI engineering, cloud infrastructure and full-stack development to build intelligent digital products.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Computer Vision Integration",
        description:
          "Implement facial detection, indexing and similarity-based search using AWS Rekognition to automate photo discovery across large event galleries.",
      },
      {
        title: "AI-Powered Identity Verification",
        description:
          "Integrate active liveness detection into the guest journey to strengthen selfie verification before facial recognition searches.",
      },
      {
        title: "Scalable Cloud File Uploads",
        description:
          "Build direct-to-cloud media upload workflows using presigned URLs and object storage to support large image collections.",
      },
      {
        title: "Serverless Application Architecture",
        description:
          "Use AWS Lambda, SQS and EventBridge to coordinate background processing, scheduled operations and independent application workloads.",
      },
      {
        title: "Multi-Event SaaS Management",
        description:
          "Develop event management capabilities, QR code groups and configurable gallery access for photographers and photography studios.",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Implement separate permissions for administrators, photographers and viewers to support secure collaboration across studio teams.",
      },
      {
        title: "Analytics and Reporting",
        description:
          "Build centralised dashboards that provide event engagement insights, photo matching activity and downloadable operational reports.",
      },
      {
        title: "Secure Digital Experiences",
        description:
          "Combine authentication, gallery access controls, automatic selfie deletion and configurable gallery expiration to support privacy-focused photo distribution.",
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
            text: "Skyphr engineered Glimps using a serverless-first architecture that separates application requests, media storage and computer vision processing for flexible cloud operations.",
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
          "JWT authentication, role-based access permissions, protected upload URLs and automatic selfie deletion support secure application operations and data handling.",
        icon: createElement(LuLock),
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
        title: "UX/UI Design and Experience Planning",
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
        [{ text: "Powering" }, { text: "Glimps", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "Skyphr combined computer vision, serverless cloud services and modern web development technologies to engineer an intelligent event photo sharing application.",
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
          "Powers the mobile-first guest web application, including QR-based event access, selfie verification, personalised photo galleries and image downloads.",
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
          {
            text: "Glimps demonstrates how Skyphr applies AI development, computer vision and serverless software engineering to simplify complex business workflows and create scalable digital products.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Automated Photo Distribution",
        description:
          "Replace manual photo sorting and shared gallery distribution with AI-powered facial matching that helps guests discover their event photographs.",
      },
      {
        title: "Reduced Manual Workflows",
        description:
          "Automate face indexing and photo discovery to reduce the operational effort involved in organising and delivering large event galleries.",
      },
      {
        title: "Better Guest Experience",
        description:
          "Provide QR-based photo access, selfie verification and personalised galleries through a mobile-first web application.",
      },
      {
        title: "Streamlined Studio Management",
        description:
          "Bring event creation, photographer collaboration, gallery branding and engagement analytics into a centralised studio management platform.",
      },
      {
        title: "Scalable Cloud Processing",
        description:
          "Use serverless architecture and asynchronous processing to support large photo uploads and variable event workloads.",
      },
      {
        title: "Privacy-Focused Photo Delivery",
        description:
          "Combine liveness verification, automatic selfie deletion, gallery expiration and optional PIN protection for more controlled photo access.",
      },
    ],
  },
  faq: {
    header: {
      title: [[{ text: "Frequently" }, { text: "Asked" }], [{ text: "Questions", variant: "brand" }]],
      description: [
        [
          {
            text: "Find answers to common questions about Glimps, including AI facial recognition, selfie liveness verification, QR-based photo sharing, and the technology behind its scalable event photo delivery platform.",
          },
        ],
      ],
    },
    faqsItems: GLIMPS_AI_EVENT_PHOTO_DELIVERY_FAQ_DATA,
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
            text: "Explore how Skyphr transforms complex business ideas into scalable AI-powered software, custom SaaS platforms and intelligent digital products. Our team combines advanced AI integration, modern cloud architecture and full-stack engineering to build reliable solutions that streamline operations, automate workflows and support long-term business growth.",
          },
        ],
      ],
    },
    ctas: [
      {
        label: "Discuss Your AI Project",
        href: "/contact",
        variant: "CTA_PRIMARY",
      },
    ],
  },
  contactUs: COMMON_CONTACT_US_SECTION_DATA,
};
