import SkyAiVoiceAgentHeroImage from "@/app/assets/webp/portfolio/sky-ai-voice-calling-agent.webp";
import { SKY_AI_VOICE_CALLING_AGENT_FAQ_DATA } from "@/app/content/pageContent/faq.data";
import { COMMON_CONTACT_US_SECTION_DATA } from "@/app/content/pageContent/pageData/home.data";
import { SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import { CaseStudyPageDataInterface } from "@/app/utils/interface/data.interface";
import { createElement } from "react";
import {
  LuBrain,
  LuDatabase,
  LuLayoutDashboard,
  LuMic,
  LuMonitorSmartphone,
  LuPhone,
  LuPhoneCall,
  LuServer,
  LuShieldCheck,
  LuWorkflow,
} from "react-icons/lu";

export const SKY_AI_VOICE_CALLING_AGENT_CASE_STUDY_PAGE_DATA: CaseStudyPageDataInterface = {
  metadata: {
    title: "Sky AI Voice Agent Case Study | Skyphr",
    description:
      "How Skyphr built Sky, a multi-tenant AI voice agent and AI phone receptionist for inbound call automation, lead qualification and Cal.com phone booking.",
    openGraph: {
      title: "Sky AI Voice Agent — Autonomous AI Phone Receptionist | Skyphr",
      description:
        "Sky is a multi-tenant voice AI platform that answers inbound calls 24/7, qualifies leads, books Cal.com appointments and hands callers to human teams.",
      images: "/og-image/sky-ai-voice-calling-agent.png",
      type: "website",
    },
    twitter: {
      title: "Sky AI Voice Agent — Autonomous AI Phone Receptionist | Skyphr",
      description:
        "Sky is a multi-tenant voice AI platform that answers inbound calls 24/7, qualifies leads, books Cal.com appointments and hands callers to human teams.",
      card: "summary_large_image",
      creator: "@skyphrhq",
      site: "@skyphrhq",
      images: "/og-image/sky-ai-voice-calling-agent.png",
    },
    alternates: {
      canonical: `${SITE_BASE_URL}/portfolio/sky-ai-voice-calling-agent`,
    },
  },
  hero: {
    header: {
      title: [
        [{ text: "Sky" }, { text: "AI" }, { text: "Voice", variant: "brand" }, { text: "Agent", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "24/7 Autonomous AI Phone Receptionist, Lead Qualifier and Appointment Booking Platform.",
          },
        ],
        [
          {
            text: "Sky is a multi-tenant AI voice agent engineered by Skyphr to help service businesses handle inbound phone calls around the clock. It uses conversational AI to respond to callers, understand their needs, qualify leads, book appointments and transfer calls to human teams when required.",
          },
        ],
      ],
    },
    projectInfo: {
      title: "Project Details",
      items: [
        { label: "Category", value: "AI & Automation" },
        { label: "Project Type", value: "AI Voice Agent Platform with Client & Admin Dashboards" },
        { label: "Architecture", value: "Multi-Tenant B2B SaaS Platform" },
        { label: "Product URL", value: "sky.skyphr.com" },
        { label: "Technology", value: "Python 3.12, FastAPI, Next.js 15, Plivo, VideoSDK, OpenAI" },
      ],
    },
    heroImage: {
      imagePath: SkyAiVoiceAgentHeroImage,
      alt: "Sky AI Voice Agent Case Study Hero Image",
       width: 1900,
      height: 997,
    },
  },
  brief: {
    id: "the-brief",
    header: {
      title: [
        [{ text: "Building" }, { text: "an" }, { text: "AI" }, { text: "Receptionist" }, { text: "for" }],
        [{ text: "Always-On", variant: "brand" }, { text: "Business" }, { text: "Communication", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The objective was to build an autonomous AI phone receptionist that could handle inbound business calls, capture useful lead information and manage appointment workflows without depending on staff to answer every call. The platform also needed separate client and operations dashboards.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "24/7 Call Handling",
        description:
          "Build an AI voice agent that can answer inbound business calls at any time, including outside normal working hours, and maintain natural conversations with callers.",
      },
      {
        title: "Conversational Lead Qualification",
        description:
          "Understand caller intent and collect structured details such as name, phone number, email, company, project scope and budget to support follow-up.",
      },
      {
        title: "Appointment Management",
        description:
          "Connect the voice experience to live calendar availability so callers can book, reschedule or cancel appointments during a phone conversation.",
      },
      {
        title: "Human Call Handoffs",
        description:
          "Support live call transfers when a caller needs a staff member, raises an urgent issue or meets configured escalation conditions.",
      },
      {
        title: "Centralized Call Intelligence",
        description:
          "Give business owners access to call records, transcripts, AI-generated summaries, outcome labels, leads and appointment information.",
      },
      {
        title: "Multi-Tenant SaaS Management",
        description:
          "Create a platform where each business can operate with its own phone numbers, agent configuration, knowledge base, calendar connection, usage information and isolated records.",
      },
    ],
  },
  challenges: {
    id: "the-challenges",
    header: {
      title: [
        [{ text: "Engineering" }, { text: "Reliable" }, { text: "AI" }],
        [{ text: "Phone" }, { text: "Call", variant: "brand" }, { text: "Automation", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The central challenge was not simply creating a voice bot. Sky needed to operate as a dependable business phone system, connecting real telephone calls with conversational AI, structured data extraction, calendar actions and secure multi-tenant management.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Reliable Inbound Call Coverage",
        description:
          "Businesses need calls handled when staff are unavailable or already speaking with another customer. The system had to support an always-on inbound calling workflow with natural conversation handling and a path to human assistance.",
      },
      {
        title: "Natural, Low-Latency Conversations",
        description:
          "A phone conversation depends on timely responses and natural turn-taking. The voice pipeline needed to connect telephony with real-time audio processing while supporting caller interruptions.",
      },
      {
        title: "Converting Conversations into Lead Data",
        description:
          "Call transcripts contain unstructured information. The platform needed to identify useful details, including caller identity, contact information, company, project scope and budget, and convert them into structured lead records.",
      },
      {
        title: "Booking During Active Calls",
        description:
          "Appointment scheduling required checking live availability and carrying out booking, rescheduling or cancellation actions while the caller was still on the phone. Webhook verification and race-condition protection were important to keeping booking records consistent.",
      },
      {
        title: "Isolating Business and Customer Data",
        description:
          "A shared SaaS platform must prevent one business from accessing another tenant's call records, leads, recordings and configuration. Tenant-level data separation and scoped access control were core architectural requirements.",
      },
      {
        title: "Coordinating Background Operations",
        description:
          "Post-call summaries, notifications, report exports, booking reconciliation and usage rollups should not delay the live voice experience. These operations needed a separate background processing workflow with retries and scheduled execution.",
      },
    ],
  },
  product: {
    id: "inside-the-product",
    header: {
      title: [
        [{ text: "Exploring" }, { text: "the" }, { text: "AI" }],
        [{ text: "Voice", variant: "brand" }, { text: "Agent", variant: "brand" }, { text: "Platform" }],
      ],
      description: [
        [
          {
            text: "Sky combines a real-time AI phone receptionist with business dashboards and internal operations tools. The product brings call handling, lead management, appointment scheduling, agent configuration and usage monitoring into one platform.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "AI Inbound Call Receptionist",
        description:
          "The voice agent answers incoming business calls and interacts with callers through a conversational voice workflow. It is designed to handle common enquiries and collect information without requiring a staff member to answer every call.",
      },
      {
        title: "Live Human Call Transfer",
        description:
          "When a caller needs direct assistance or a configured escalation condition is met, Sky can transfer the active call to a human team member while preserving the context needed for the handoff.",
      },
      {
        title: "Automated Lead Extraction",
        description:
          "After a call, OpenAI-powered structured extraction processes the transcript and identifies available lead details, including name, phone number, email, company, project scope and budget.",
      },
      {
        title: "Appointment Booking and Calendar Sync",
        description:
          "The Cal.com integration checks live availability and supports booking, rescheduling and cancellation workflows. Verified webhooks keep booking status synchronized with the platform.",
      },
      {
        title: "Call Logs and AI Summaries",
        description:
          "Each completed call can produce a timestamped transcript, an AI-generated executive summary and an outcome label. Business owners can search and filter call records by date range, language and call outcome.",
      },
      {
        title: "Lead Management Pipeline",
        description:
          "The client dashboard includes a lead board that tracks prospects through the New, Qualified and Converted stages. Teams can add internal notes and export lead information.",
      },
      {
        title: "Business-Specific Agent Configuration",
        description:
          "Each tenant can have its own agent profile, phone number, knowledge base, calendar integration and alert rules. Agent prompt profiles are versioned to support controlled configuration.",
      },
      {
        title: "Usage Monitoring and Alerts",
        description:
          "The platform tracks call and minute usage for each business and supports automated threshold alerts, helping clients monitor their usage.",
      },
      {
        title: "Client Dashboard",
        description:
          "The Next.js client portal brings together call activity, transcripts, AI summaries, leads, calendar bookings, agent settings and usage analytics.",
      },
      {
        title: "Internal Operations Console",
        description:
          "The Vite and React admin console supports guided client onboarding, phone number provisioning, agent profile management and system audit trails.",
      },
    ],
  },
  architecture: {
    id: "how-it-works",
    header: {
      title: [
        [
          { text: "From" },
          { text: "an" },
          { text: "Inbound" },
          { text: "Phone" },
          { text: "Call" },
          { text: "to a" },
          { text: "Qualified", variant: "brand" },
          { text: "Lead", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "Sky connects the caller's phone conversation to the business workflows that follow. The process combines real-time voice handling with post-call intelligence, appointment actions and centralized records.",
          },
        ],
      ],
    },
    steps: [
      {
        title: "An Inbound Call Arrives",
        description:
          "A customer calls the business phone number provisioned through the platform. Plivo handles the telephony routing and connects the call to the voice workflow.",
      },
      {
        title: "The AI Voice Agent Responds",
        description:
          "The voice pipeline uses VideoSDK for real-time audio interaction and OpenAI-powered capabilities where required. The agent responds to the caller and gathers information through conversation.",
      },
      {
        title: "The Agent Understands the Caller's Need",
        description:
          "The conversation helps identify the caller's intent and relevant details. The agent can handle the configured enquiry flow and determine when a human handoff is needed.",
      },
      {
        title: "The Call Is Routed or Transferred When Needed",
        description:
          "If the caller requires a staff member or meets an escalation condition, Sky can initiate a live warm transfer to a human phone line.",
      },
      {
        title: "Appointment Actions Are Completed",
        description:
          "When scheduling is part of the conversation, Sky checks live availability through Cal.com and can book, reschedule or cancel an appointment. Verified webhooks synchronize booking updates.",
      },
      {
        title: "Call Information Is Processed",
        description:
          "After the call, background jobs process the transcript, generate a summary, extract structured lead details and assign an outcome label.",
      },
      {
        title: "The Business Reviews the Results",
        description:
          "Call information, leads, summaries and bookings become available through the client dashboard. Notifications and reports can be handled by the background processing system.",
        isHighlighted: true,
      },
    ],
    stack: {
      title: "Built With",
      items: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Supabase",
        "Procrastinate",
        "Next.js",
        "React",
        "TypeScript",
        "Vite",
        "Plivo",
        "VideoSDK",
        "OpenAI",
        "Cal.com",
        "Resend",
        "Cloudflare R2",
      ],
    },
  },
  results: {
    id: "platform-capabilities",
    header: {
      title: [
        [{ text: "Core" }, { text: "Features" }, { text: "for" }, { text: "AI" }, { text: "Calling" }],
        [{ text: "and" }, { text: "Business", variant: "brand" }, { text: "Automation", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The platform combines conversational voice capabilities with the operational tools required to manage inbound enquiries and follow-up workflows.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Autonomous Inbound Calling",
        description:
          "Handle inbound business calls through an AI-powered phone receptionist. The voice pipeline connects telephony with real-time audio interaction to support conversational call handling.",
      },
      {
        title: "Live Voice Interaction",
        description:
          "Use a real-time voice pipeline designed for low-latency audio streaming and natural turn-taking. The system also supports interruption handling as part of the caller experience.",
      },
      {
        title: "Warm Call Transfers",
        description:
          "Route calls to human team members when a caller requests assistance or a configured escalation rule applies. The handoff is designed to retain relevant call context.",
      },
      {
        title: "Structured Lead Extraction",
        description:
          "Convert completed call transcripts into structured lead information with OpenAI extraction pipelines. Available fields include caller name, phone, email, company, project scope and budget.",
      },
      {
        title: "Live Appointment Scheduling",
        description:
          "Connect calls with Cal.com to check current calendar availability and perform appointment booking, rescheduling and cancellation workflows.",
      },
      {
        title: "Verified Booking Updates",
        description:
          "Use HMAC-verified webhooks to validate incoming scheduling events and keep booking information synchronized between Cal.com and the platform database.",
      },
      {
        title: "Transcripts and Call Summaries",
        description:
          "Generate timestamped call transcripts and concise AI summaries so teams can review conversations without relying only on raw audio or lengthy transcripts.",
      },
      {
        title: "Call Outcome Filtering",
        description:
          "Apply outcome labels such as booked, qualified lead, callback requested, spam or unqualified. Search and filter call records by date range, language and outcome.",
      },
      {
        title: "Lead Pipeline and Exports",
        description:
          "Manage prospects through a structured New → Qualified → Converted pipeline, add internal team notes and generate bulk CSV exports asynchronously.",
      },
      {
        title: "Tenant-Level Usage Management",
        description:
          "Track call and minute usage for individual businesses, apply threshold alerts and keep each tenant's configuration and operational data separated.",
      },
    ],
  },
  security: {
    id: "technical-architecture",
    header: {
      title: [
        [{ text: "A" }, { text: "Multi-Tenant" }, { text: "Architecture" }, { text: "for" }],
        [
          { text: "Real-Time", variant: "brand" },
          { text: "Voice", variant: "brand" },
          { text: "AI", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "Sky was engineered as a set of decoupled applications supported by an asynchronous backend. The architecture separates live voice interactions from post-call processing so that reporting, notifications and data operations do not need to run inside the real-time call path.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Backend API Layer",
        description:
          "The backend uses Python 3.12 and FastAPI to provide REST APIs and webhook handling. Async SQLAlchemy 2.0 supports database operations, while Pydantic schemas validate application data.",
        icon: createElement(LuServer),
      },
      {
        title: "Real-Time Voice and Telephony Layer",
        description:
          "Plivo provides inbound telephony and SIP routing, while VideoSDK supports the real-time voice agent pipeline. This integration forms the connection between telephone calls and conversational audio processing.",
        icon: createElement(LuPhoneCall),
      },
      {
        title: "AI Processing Layer",
        description:
          "OpenAI is used for structured lead extraction and call summaries. The AI processing workflow converts conversation information into data that can be reviewed and managed through the client portal.",
        icon: createElement(LuBrain),
      },
      {
        title: "Database and Persistence Layer",
        description:
          "PostgreSQL, hosted through Supabase, stores application data. SQLAlchemy 2.0 handles asynchronous database access, and Alembic manages database migrations across the application.",
        icon: createElement(LuDatabase),
      },
      {
        title: "Background Worker and Scheduler",
        description:
          "Procrastinate provides a PostgreSQL-backed distributed task queue. The worker system handles post-call summaries, notifications, CSV generation, booking synchronization and usage rollups through asynchronous jobs and scheduled tasks.",
        icon: createElement(LuWorkflow),
      },
      {
        title: "Client Application",
        description:
          "The client dashboard is built with Next.js 15, React 19 and TypeScript. Tailwind CSS and shadcn/ui support the interface, while TanStack Query and Recharts support data handling and visual reporting.",
        icon: createElement(LuMonitorSmartphone),
      },
      {
        title: "Internal Admin Application",
        description:
          "The internal operations console uses Vite, React 19 and TypeScript. React Router, TanStack Table and shadcn/ui support the onboarding and operational management interface.",
        icon: createElement(LuLayoutDashboard),
      },
      {
        title: "Security and Access Control",
        description:
          "The platform uses JWT authentication with HttpOnly refresh cookies, Argon2id password hashing, brute-force login lockout and mandatory TOTP two-factor authentication for administrators. Cloudflare Access provides perimeter protection.",
        icon: createElement(LuShieldCheck),
      },
    ],
  },
  approach: {
    id: "development-process",
    header: {
      title: [
        [{ text: "Engineering" }, { text: "the" }, { text: "Product" }, { text: "from" }],
        [
          { text: "Voice" },
          { text: "Workflow" },
          { text: "to" },
          { text: "SaaS", variant: "brand" },
          { text: "Platform", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "Sky's development approach focused on connecting the live calling experience with the backend, business dashboards, integrations and operational controls required for a multi-tenant product.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Discovery and Workflow Planning",
        description:
          "We defined the core inbound call journey, including caller interaction, lead qualification, appointment handling, human escalation and post-call processing. These workflows informed the platform's application boundaries and requirements.",
      },
      {
        title: "Multi-Tenant Architecture",
        description:
          "We structured the platform around separate tenant boundaries, business-specific configurations and scoped access. The architecture was designed to keep client data, agent profiles, phone numbers and usage records compartmentalized.",
      },
      {
        title: "Backend and Data Layer",
        description:
          "We implemented the FastAPI backend, PostgreSQL data layer, asynchronous SQLAlchemy operations, Pydantic validation and Alembic migrations. The API layer supports the client portal and external service integrations.",
      },
      {
        title: "Voice and Telephony Integration",
        description:
          "We connected Plivo telephony with the VideoSDK real-time voice pipeline to support inbound calls, conversational audio handling and live call transfers.",
      },
      {
        title: "AI and Scheduling Workflows",
        description:
          "We integrated OpenAI for structured lead extraction and call summaries, and Cal.com for live appointment availability and booking actions. HMAC-verified webhooks help synchronize calendar events.",
      },
      {
        title: "Client and Admin Applications",
        description:
          "We built the Next.js client dashboard for business operations and a separate Vite and React admin console for onboarding, phone provisioning, agent profiles and audit trails.",
      },
      {
        title: "Background Processing and Quality Assurance",
        description:
          "We implemented Procrastinate workers and scheduled tasks for post-call operations, notifications, exports and reconciliation. Pytest, Playwright and Sentry support testing and error monitoring.",
      },
    ],
  },
  technologies: {
    id: "technology-stack",
    header: {
      title: [
        [{ text: "Technologies" }, { text: "Behind" }, { text: "the" }, { text: "AI" }],
        [
          { text: "Voice", variant: "brand" },
          { text: "Calling", variant: "brand" },
          { text: "Platform", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "The platform uses a Python backend, separate React-based applications, real-time voice and telephony services, AI processing, calendar integrations and cloud infrastructure.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Python & FastAPI",
        description: "Powers the asynchronous backend, API services, webhook handling, and background processing.",
        icon: createElement(LuServer),
      },
      {
        title: "Next.js",
        description:
          "Drives the client dashboard for call logs, lead management, appointment bookings, and usage analytics.",
        icon: createElement(LuMonitorSmartphone),
      },
      {
        title: "PostgreSQL",
        description: "Stores tenant data, call records, transcripts, leads, appointments, and platform configurations.",
        icon: createElement(LuDatabase),
      },
      {
        title: "OpenAI",
        description:
          "Enables conversational AI, intelligent call handling, transcript analysis, and structured lead extraction.",
        icon: createElement(LuBrain),
      },
      {
        title: "Plivo",
        description: "Handles inbound telephony, phone number routing, and business call connectivity.",
        icon: createElement(LuPhone),
      },
      {
        title: "VideoSDK",
        description: "Powers real-time voice communication and audio streaming for natural AI phone conversations.",
        icon: createElement(LuMic),
      },
    ],
  },
  useCases: {
    id: "use-cases-and-industry-deployments",
    header: {
      title: [
        [{ text: "AI" }, { text: "Voice" }, { text: "Agent" }, { text: "Use" }, { text: "Cases" }, { text: "for" }],
        [{ text: "Inbound", variant: "brand" }, { text: "Call", variant: "brand" }, { text: "Automation", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "Sky runs as one multi-tenant voice AI platform, configured per business. These are the inbound call workflows it is set up to handle, from Ahmedabad real estate client calls to clinic front desks. Each card describes a target deployment workflow, not a named client.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Real Estate and Builders in Ahmedabad and Gujarat",
        description:
          "Answers buyer enquiry calls, qualifies budget and unit preferences, books site visits through Cal.com and warm-transfers hot leads to the sales team.",
      },
      {
        title: "Clinics and Healthcare Practices",
        description:
          "Works as an AI phone receptionist for overflow calls, books and reschedules appointment slots, and saves a structured summary of each caller's request.",
      },
      {
        title: "Field Services and Contractors",
        description:
          "Captures after-hours calls, escalates urgent jobs to an on-call number through configured rules, and flags callback requests for the next shift.",
      },
      {
        title: "B2B Agencies and Consultancies",
        description:
          "Qualifies inbound enquiries against the agency's criteria and hands qualified prospects straight to a Cal.com discovery call.",
      },
    ],
  },
  impact: {
    id: "business-impact",
    header: {
      title: [
        [{ text: "Turning" }, { text: "Inbound" }, { text: "Calls" }, { text: "into" }],
        [{ text: "Managed", variant: "brand" }, { text: "Business" }, { text: "Workflows", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "Sky brings phone answering, lead capture, appointment management and call reporting into one operational platform. Its implemented capabilities help service businesses manage inbound enquiries and give teams structured information for follow-up.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Always-On Call Availability",
        description:
          "The AI phone receptionist can answer inbound calls around the clock, helping businesses handle enquiries outside normal staff availability.",
      },
      {
        title: "More Structured Lead Information",
        description:
          "OpenAI-powered extraction turns relevant details from completed conversations into structured lead records, making caller information easier for teams to review and follow up.",
      },
      {
        title: "Connected Appointment Workflows",
        description:
          "Live Cal.com integration allows the platform to check availability and manage booking changes during calls, connecting phone enquiries with calendar operations.",
      },
      {
        title: "Human Support When Required",
        description:
          "Warm call transfers provide a route from automated conversations to human assistance when callers need direct support or an escalation condition is met.",
      },
      {
        title: "Centralized Call Visibility",
        description:
          "Transcripts, AI summaries, outcome labels and searchable call logs give business owners a central place to review inbound call activity.",
      },
      {
        title: "Operational Oversight",
        description:
          "The client dashboard brings leads, bookings, agent configuration and usage information together, while the internal admin console supports onboarding and platform operations.",
      },
    ],
  },
  faq: {
    header: {
      title: [
        [{ text: "AI" }, { text: "Voice" }, { text: "Agent" }],
        [
          { text: "Development", variant: "brand" },
          { text: "FAQs", variant: "brand" },
        ],
      ],
      description: [],
    },
    faqsItems: SKY_AI_VOICE_CALLING_AGENT_FAQ_DATA,
  },
  readyToScale: {
    header: {
      title: [
        [{ text: "Build" }, { text: "a" }, { text: "Smarter" }, { text: "Inbound" }],
        [
          { text: "Calling" },
          { text: "Experience", variant: "italic" },
          { text: "with" },
          { text: "AI", variant: "italic" },
        ],
      ],
      description: [
        [
          {
            text: "Give every inbound enquiry a clear path forward with an AI voice agent built for business conversations. Explore Sky or talk to Skyphr about developing conversational AI, voice automation and integrated business workflows.",
          },
        ],
      ],
    },
    ctas: [
      {
        label: "Book a Live Demo",
        href: "https://cal.com/skyphr/sky-demo",
        variant: "CTA_PRIMARY",
        external: true,
        target: "_blank",
        rel: "noopener noreferrer",
      },
      {
        label: "Explore Sky",
        href: "/ai-voice-agent",
        variant: "CTA_SECONDARY",
        classNames: "min-w-55",
      },
    ],
  },
  contactUs: COMMON_CONTACT_US_SECTION_DATA,
};
