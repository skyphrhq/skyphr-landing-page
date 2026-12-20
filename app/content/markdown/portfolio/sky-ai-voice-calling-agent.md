---
title: "Sky AI Voice Agent Case Study | Skyphr"
description: "How Skyphr built Sky, a multi-tenant AI voice agent and AI phone receptionist for inbound call automation, lead qualification and Cal.com phone booking."
---

# Sky AI Voice Agent

24/7 Autonomous AI Phone Receptionist, Lead Qualifier and Appointment Booking Platform.

Sky is a multi-tenant AI voice agent engineered by Skyphr to help service businesses handle inbound phone calls around the clock. It uses conversational AI to respond to callers, understand their needs, qualify leads, book appointments and transfer calls to human teams when required.

## Project Details

- **Category:** AI & Automation
- **Project Type:** AI Voice Agent Platform with Client & Admin Dashboards
- **Architecture:** Multi-Tenant B2B SaaS Platform
- **Product URL:** sky.skyphr.com
- **Technology:** Python 3.12, FastAPI, Next.js 15, Plivo, VideoSDK, OpenAI

## Building an AI Receptionist for Always-On Business Communication

The objective was to build an autonomous AI phone receptionist that could handle inbound business calls, capture useful lead information and manage appointment workflows without depending on staff to answer every call. The platform also needed separate client and operations dashboards.

- **24/7 Call Handling:** Build an AI voice agent that can answer inbound business calls at any time, including outside normal working hours, and maintain natural conversations with callers.
- **Conversational Lead Qualification:** Understand caller intent and collect structured details such as name, phone number, email, company, project scope and budget to support follow-up.
- **Appointment Management:** Connect the voice experience to live calendar availability so callers can book, reschedule or cancel appointments during a phone conversation.
- **Human Call Handoffs:** Support live call transfers when a caller needs a staff member, raises an urgent issue or meets configured escalation conditions.
- **Centralized Call Intelligence:** Give business owners access to call records, transcripts, AI-generated summaries, outcome labels, leads and appointment information.
- **Multi-Tenant SaaS Management:** Create a platform where each business can operate with its own phone numbers, agent configuration, knowledge base, calendar connection, usage information and isolated records.

## Engineering Reliable AI Phone Call Automation

The central challenge was not simply creating a voice bot. Sky needed to operate as a dependable business phone system, connecting real telephone calls with conversational AI, structured data extraction, calendar actions and secure multi-tenant management.

- **Reliable Inbound Call Coverage:** Businesses need calls handled when staff are unavailable or already speaking with another customer. The system had to support an always-on inbound calling workflow with natural conversation handling and a path to human assistance.
- **Natural, Low-Latency Conversations:** A phone conversation depends on timely responses and natural turn-taking. The voice pipeline needed to connect telephony with real-time audio processing while supporting caller interruptions.
- **Converting Conversations into Lead Data:** Call transcripts contain unstructured information. The platform needed to identify useful details, including caller identity, contact information, company, project scope and budget, and convert them into structured lead records.
- **Booking During Active Calls:** Appointment scheduling required checking live availability and carrying out booking, rescheduling or cancellation actions while the caller was still on the phone. Webhook verification and race-condition protection were important to keeping booking records consistent.
- **Isolating Business and Customer Data:** A shared SaaS platform must prevent one business from accessing another tenant's call records, leads, recordings and configuration. Tenant-level data separation and scoped access control were core architectural requirements.
- **Coordinating Background Operations:** Post-call summaries, notifications, report exports, booking reconciliation and usage rollups should not delay the live voice experience. These operations needed a separate background processing workflow with retries and scheduled execution.

## Exploring the AI Voice Agent Platform

Sky combines a real-time AI phone receptionist with business dashboards and internal operations tools. The product brings call handling, lead management, appointment scheduling, agent configuration and usage monitoring into one platform.

- **AI Inbound Call Receptionist:** The voice agent answers incoming business calls and interacts with callers through a conversational voice workflow. It is designed to handle common enquiries and collect information without requiring a staff member to answer every call.
- **Live Human Call Transfer:** When a caller needs direct assistance or a configured escalation condition is met, Sky can transfer the active call to a human team member while preserving the context needed for the handoff.
- **Automated Lead Extraction:** After a call, OpenAI-powered structured extraction processes the transcript and identifies available lead details, including name, phone number, email, company, project scope and budget.
- **Appointment Booking and Calendar Sync:** The Cal.com integration checks live availability and supports booking, rescheduling and cancellation workflows. Verified webhooks keep booking status synchronized with the platform.
- **Call Logs and AI Summaries:** Each completed call can produce a timestamped transcript, an AI-generated executive summary and an outcome label. Business owners can search and filter call records by date range, language and call outcome.
- **Lead Management Pipeline:** The client dashboard includes a lead board that tracks prospects through the New, Qualified and Converted stages. Teams can add internal notes and export lead information.
- **Business-Specific Agent Configuration:** Each tenant can have its own agent profile, phone number, knowledge base, calendar integration and alert rules. Agent prompt profiles are versioned to support controlled configuration.
- **Usage Monitoring and Alerts:** The platform tracks call and minute usage for each business and supports automated threshold alerts, helping clients monitor their usage.
- **Client Dashboard:** The Next.js client portal brings together call activity, transcripts, AI summaries, leads, calendar bookings, agent settings and usage analytics.
- **Internal Operations Console:** The Vite and React admin console supports guided client onboarding, phone number provisioning, agent profile management and system audit trails.

## From an Inbound Phone Call to a Qualified Lead

Sky connects the caller's phone conversation to the business workflows that follow. The process combines real-time voice handling with post-call intelligence, appointment actions and centralized records.

1. **An Inbound Call Arrives:** A customer calls the business phone number provisioned through the platform. Plivo handles the telephony routing and connects the call to the voice workflow.
2. **The AI Voice Agent Responds:** The voice pipeline uses VideoSDK for real-time audio interaction and OpenAI-powered capabilities where required. The agent responds to the caller and gathers information through conversation.
3. **The Agent Understands the Caller's Need:** The conversation helps identify the caller's intent and relevant details. The agent can handle the configured enquiry flow and determine when a human handoff is needed.
4. **The Call Is Routed or Transferred When Needed:** If the caller requires a staff member or meets an escalation condition, Sky can initiate a live warm transfer to a human phone line.
5. **Appointment Actions Are Completed:** When scheduling is part of the conversation, Sky checks live availability through Cal.com and can book, reschedule or cancel an appointment. Verified webhooks synchronize booking updates.
6. **Call Information Is Processed:** After the call, background jobs process the transcript, generate a summary, extract structured lead details and assign an outcome label.
7. **The Business Reviews the Results:** Call information, leads, summaries and bookings become available through the client dashboard. Notifications and reports can be handled by the background processing system.

**Built With:** Python, FastAPI, PostgreSQL, Supabase, Procrastinate, Next.js, React, TypeScript, Vite, Plivo, VideoSDK, OpenAI, Cal.com, Resend, Cloudflare R2

## Core Features for AI Calling and Business Automation

The platform combines conversational voice capabilities with the operational tools required to manage inbound enquiries and follow-up workflows.

- **Autonomous Inbound Calling:** Handle inbound business calls through an AI-powered phone receptionist. The voice pipeline connects telephony with real-time audio interaction to support conversational call handling.
- **Live Voice Interaction:** Use a real-time voice pipeline designed for low-latency audio streaming and natural turn-taking. The system also supports interruption handling as part of the caller experience.
- **Warm Call Transfers:** Route calls to human team members when a caller requests assistance or a configured escalation rule applies. The handoff is designed to retain relevant call context.
- **Structured Lead Extraction:** Convert completed call transcripts into structured lead information with OpenAI extraction pipelines. Available fields include caller name, phone, email, company, project scope and budget.
- **Live Appointment Scheduling:** Connect calls with Cal.com to check current calendar availability and perform appointment booking, rescheduling and cancellation workflows.
- **Verified Booking Updates:** Use HMAC-verified webhooks to validate incoming scheduling events and keep booking information synchronized between Cal.com and the platform database.
- **Transcripts and Call Summaries:** Generate timestamped call transcripts and concise AI summaries so teams can review conversations without relying only on raw audio or lengthy transcripts.
- **Call Outcome Filtering:** Apply outcome labels such as booked, qualified lead, callback requested, spam or unqualified. Search and filter call records by date range, language and outcome.
- **Lead Pipeline and Exports:** Manage prospects through a structured New → Qualified → Converted pipeline, add internal team notes and generate bulk CSV exports asynchronously.
- **Tenant-Level Usage Management:** Track call and minute usage for individual businesses, apply threshold alerts and keep each tenant's configuration and operational data separated.

## A Multi-Tenant Architecture for Real-Time Voice AI

Sky was engineered as a set of decoupled applications supported by an asynchronous backend. The architecture separates live voice interactions from post-call processing so that reporting, notifications and data operations do not need to run inside the real-time call path.

- **Backend API Layer:** The backend uses Python 3.12 and FastAPI to provide REST APIs and webhook handling. Async SQLAlchemy 2.0 supports database operations, while Pydantic schemas validate application data.
- **Real-Time Voice and Telephony Layer:** Plivo provides inbound telephony and SIP routing, while VideoSDK supports the real-time voice agent pipeline. This integration forms the connection between telephone calls and conversational audio processing.
- **AI Processing Layer:** OpenAI is used for structured lead extraction and call summaries. The AI processing workflow converts conversation information into data that can be reviewed and managed through the client portal.
- **Database and Persistence Layer:** PostgreSQL, hosted through Supabase, stores application data. SQLAlchemy 2.0 handles asynchronous database access, and Alembic manages database migrations across the application.
- **Background Worker and Scheduler:** Procrastinate provides a PostgreSQL-backed distributed task queue. The worker system handles post-call summaries, notifications, CSV generation, booking synchronization and usage rollups through asynchronous jobs and scheduled tasks.
- **Client Application:** The client dashboard is built with Next.js 15, React 19 and TypeScript. Tailwind CSS and shadcn/ui support the interface, while TanStack Query and Recharts support data handling and visual reporting.
- **Internal Admin Application:** The internal operations console uses Vite, React 19 and TypeScript. React Router, TanStack Table and shadcn/ui support the onboarding and operational management interface.
- **Security and Access Control:** The platform uses JWT authentication with HttpOnly refresh cookies, Argon2id password hashing, brute-force login lockout and mandatory TOTP two-factor authentication for administrators. Cloudflare Access provides perimeter protection.

## Engineering the Product from Voice Workflow to SaaS Platform

Sky's development approach focused on connecting the live calling experience with the backend, business dashboards, integrations and operational controls required for a multi-tenant product.

1. **Discovery and Workflow Planning:** We defined the core inbound call journey, including caller interaction, lead qualification, appointment handling, human escalation and post-call processing. These workflows informed the platform's application boundaries and requirements.
2. **Multi-Tenant Architecture:** We structured the platform around separate tenant boundaries, business-specific configurations and scoped access. The architecture was designed to keep client data, agent profiles, phone numbers and usage records compartmentalized.
3. **Backend and Data Layer:** We implemented the FastAPI backend, PostgreSQL data layer, asynchronous SQLAlchemy operations, Pydantic validation and Alembic migrations. The API layer supports the client portal and external service integrations.
4. **Voice and Telephony Integration:** We connected Plivo telephony with the VideoSDK real-time voice pipeline to support inbound calls, conversational audio handling and live call transfers.
5. **AI and Scheduling Workflows:** We integrated OpenAI for structured lead extraction and call summaries, and Cal.com for live appointment availability and booking actions. HMAC-verified webhooks help synchronize calendar events.
6. **Client and Admin Applications:** We built the Next.js client dashboard for business operations and a separate Vite and React admin console for onboarding, phone provisioning, agent profiles and audit trails.
7. **Background Processing and Quality Assurance:** We implemented Procrastinate workers and scheduled tasks for post-call operations, notifications, exports and reconciliation. Pytest, Playwright and Sentry support testing and error monitoring.

## Technologies Behind the AI Voice Calling Platform

The platform uses a Python backend, separate React-based applications, real-time voice and telephony services, AI processing, calendar integrations and cloud infrastructure.

- **Python & FastAPI:** Powers the asynchronous backend, API services, webhook handling, and background processing.
- **Next.js:** Drives the client dashboard for call logs, lead management, appointment bookings, and usage analytics.
- **PostgreSQL:** Stores tenant data, call records, transcripts, leads, appointments, and platform configurations.
- **OpenAI:** Enables conversational AI, intelligent call handling, transcript analysis, and structured lead extraction.
- **Plivo:** Handles inbound telephony, phone number routing, and business call connectivity.
- **VideoSDK:** Powers real-time voice communication and audio streaming for natural AI phone conversations.

## AI Voice Agent Use Cases for Inbound Call Automation

Sky runs as one multi-tenant voice AI platform, configured per business. These are the inbound call workflows it is set up to handle, from Ahmedabad real estate client calls to clinic front desks. Each card describes a target deployment workflow, not a named client.

- **Real Estate and Builders in Ahmedabad and Gujarat:** Answers buyer enquiry calls, qualifies budget and unit preferences, books site visits through Cal.com and warm-transfers hot leads to the sales team.
- **Clinics and Healthcare Practices:** Works as an AI phone receptionist for overflow calls, books and reschedules appointment slots, and saves a structured summary of each caller's request.
- **Field Services and Contractors:** Captures after-hours calls, escalates urgent jobs to an on-call number through configured rules, and flags callback requests for the next shift.
- **B2B Agencies and Consultancies:** Qualifies inbound enquiries against the agency's criteria and hands qualified prospects straight to a Cal.com discovery call.

## Turning Inbound Calls into Managed Business Workflows

Sky brings phone answering, lead capture, appointment management and call reporting into one operational platform. Its implemented capabilities help service businesses manage inbound enquiries and give teams structured information for follow-up.

- **Always-On Call Availability:** The AI phone receptionist can answer inbound calls around the clock, helping businesses handle enquiries outside normal staff availability.
- **More Structured Lead Information:** OpenAI-powered extraction turns relevant details from completed conversations into structured lead records, making caller information easier for teams to review and follow up.
- **Connected Appointment Workflows:** Live Cal.com integration allows the platform to check availability and manage booking changes during calls, connecting phone enquiries with calendar operations.
- **Human Support When Required:** Warm call transfers provide a route from automated conversations to human assistance when callers need direct support or an escalation condition is met.
- **Centralized Call Visibility:** Transcripts, AI summaries, outcome labels and searchable call logs give business owners a central place to review inbound call activity.
- **Operational Oversight:** The client dashboard brings leads, bookings, agent configuration and usage information together, while the internal admin console supports onboarding and platform operations.

## AI Voice Agent Development FAQs

### What is the Sky AI Voice Agent?

Sky is an AI voice calling platform built by Skyphr. It acts as an autonomous phone receptionist for inbound business calls, helping answer enquiries, qualify leads, manage appointments and transfer callers to human staff when required.

### How does an AI voice agent handle inbound business calls?

An AI voice agent connects a telephone call to a real-time voice processing workflow. In Sky, Plivo handles telephony routing and VideoSDK supports the real-time voice pipeline, allowing the system to interact with callers through conversation.

### Can Sky qualify leads automatically?

Yes. Sky uses OpenAI-powered structured extraction to process completed call transcripts and identify available lead information, including caller name, phone number, email, company, project scope and budget.

### Can the AI receptionist book appointments during a call?

Yes. Sky integrates with Cal.com to check live availability and support appointment booking, rescheduling and cancellation during the call. HMAC-verified webhooks help synchronize booking updates with the platform.

### Can an AI voice agent transfer a call to a human?

Yes. Sky supports live warm call transfers. When a caller requests a team member or a configured escalation condition applies, the system can transfer the active call to a human phone line with relevant context.

### Does Sky provide call transcripts and AI summaries?

Yes. Completed calls can generate timestamped transcripts, concise AI-generated summaries and outcome labels. Business owners can review and filter call records through the client dashboard.

### How does Sky keep different businesses' data separate?

Sky uses a multi-tenant architecture with tenant-level isolation across its 31 database models and scoped API authorization. Its security implementation also includes JWT authentication, Argon2id password hashing and administrator TOTP two-factor authentication.

### What technologies were used to build Sky?

The documented stack includes Python 3.12, FastAPI, PostgreSQL, SQLAlchemy, Next.js 15, React 19, Vite, Plivo, VideoSDK, OpenAI, Cal.com and Procrastinate, alongside the platform's hosting, notification, security and testing tools.

### Does Sky include a dashboard for business owners?

Yes. The Next.js client dashboard provides access to call activity, transcripts, AI summaries, lead management, calendar bookings, agent settings and usage analytics.

### Can Sky support multiple businesses on one platform?

Yes. Sky is designed as a multi-tenant B2B SaaS platform. Each business can have its own provisioned phone numbers, agent configuration, knowledge base, calendar integration, alert rules and usage tracking.

### What happens to tasks after a call ends?

Post-call operations run through the Procrastinate background worker and scheduler. Documented tasks include call summarization, structured lead extraction, notifications, CSV report generation, booking synchronization and usage rollups.

### Can Sky handle Ahmedabad real estate client calls?

Yes. For builders and real estate teams in Ahmedabad and across Gujarat, Sky can answer buyer enquiry calls around the clock, ask about budget, location and unit preferences, book site visits through Cal.com and warm-transfer serious buyers to the sales team. This is a deployment workflow Sky is configured for, not a named client case.

### Which industries can use Sky for inbound call automation?

Sky suits any business whose phone calls follow a repeatable pattern. Clinics use it as an AI phone receptionist for overflow calls and Cal.com phone appointment booking, field service teams use it to capture after-hours calls and escalate urgent jobs, and B2B agencies use it to qualify enquiries and hand prospects to a discovery call.

### How is Sky configured for a new industry or business?

Because Sky is a multi-tenant voice AI platform, each business gets its own agent profile, phone number, knowledge base, Cal.com calendar connection, transfer rules and alert thresholds. Setting it up for a new industry means writing that business's questions, qualification criteria and escalation rules into its versioned agent profile, without changing the platform itself.

### Can Sky be used as a custom AI receptionist for a service business?

Sky is built for service-business inbound call workflows, including answering enquiries, capturing lead details, scheduling appointments and escalating calls to human staff. Businesses can explore the live product to assess its fit for their call-handling requirements.

## Build a Smarter Inbound Calling Experience with AI

Give every inbound enquiry a clear path forward with an AI voice agent built for business conversations. Explore Sky or talk to Skyphr about developing conversational AI, voice automation and integrated business workflows.

[Book a Live Demo](https://cal.com/skyphr/sky-demo)

[Explore Sky](/ai-voice-agent)
