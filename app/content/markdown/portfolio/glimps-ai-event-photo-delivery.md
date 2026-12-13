---
title: "Glimps Case Study | AI Event Photo Matching | Skyphr"
description: "Explore how Skyphr is building an AI photo sharing platform with AWS Rekognition, facial recognition, liveness detection and serverless cloud architecture."
---

# AI-Powered Event Photo Matching Platform Development

Skyphr is engineering Glimps, an AI-powered event photo sharing platform that uses facial recognition and liveness verification to automate photo discovery. Built with AWS cloud services and modern web technologies, the platform simplifies event photo delivery for photographers, studios and guests.

## Project Details

- **Category:** AI Development & SaaS Platforms
- **Project Type:** AI-Powered Event Photography SaaS
- **Status:** In Development
- **Platform:** glimps.cloud
- **Technology:** AWS Rekognition, AWS Lambda, AWS Amplify Liveness, AWS SQS, Cloudflare R2, Next.js 16

## Building an AI-Powered Photo Sharing Solution

Skyphr set out to build an intelligent event photo delivery platform that combines computer vision, facial recognition and cloud automation. Glimps helps photographers distribute personalised event galleries while giving guests a faster way to find their photographs.

- **AI-Powered Photo Discovery:** Develop an AI photo matching solution that identifies people across large event galleries using facial recognition, reducing the need for manual photo sorting and tagging.
- **Seamless Guest Experience:** Create a mobile-first photo sharing application where guests scan a QR code, complete selfie verification and access their personalised event photographs without installing an app.
- **Scalable Image Processing:** Build a cloud-based image processing workflow that supports thousands of high-resolution photographs through direct uploads, asynchronous processing and serverless infrastructure.
- **Secure Facial Verification:** Integrate AI-powered liveness detection to verify guests before face matching, helping prevent image spoofing and unauthorised access to personal photo galleries.
- **Photographer Management System:** Develop a dedicated SaaS dashboard for photographers to create events, manage galleries, organise teams, customise branding and monitor guest engagement.
- **Serverless SaaS Architecture:** Engineer a scalable cloud architecture that processes image uploads and AI workloads independently while supporting unpredictable event traffic and resource usage controls.

## Engineering Challenges in AI and Computer Vision Development

Developing an AI-powered photo matching application required Skyphr to address complex computer vision, cloud infrastructure, data privacy and application scalability requirements.

- **Accurate Facial Recognition:** Matching faces across thousands of event photographs introduces challenges involving lighting conditions, group photos, side profiles and crowded backgrounds. The system needed reliable face indexing and similarity-based search.
- **Secure Identity Verification:** Basic image uploads can be vulnerable to spoofing attempts. The platform required active liveness detection to verify that guests were physically present before accessing facial matching features.
- **High-Volume Image Uploads:** Photographers may upload 2,000 to 5,000+ high-resolution images after an event. Processing large media uploads through a conventional backend can introduce performance bottlenecks and infrastructure overhead.
- **Asynchronous AI Processing:** Face indexing, image optimisation and notifications involve independent processing workloads. These operations needed a reliable background processing architecture without blocking application requests.
- **Biometric Data Privacy:** Facial recognition applications require careful handling of guest reference selfies and personal photo galleries. Automatic selfie deletion and event-level privacy controls were essential platform requirements.
- **Cloud Scalability and Cost Management:** Event photography creates unpredictable traffic patterns. The architecture needed usage quotas, processing controls and scheduled workloads to help manage AWS service consumption and operational costs.

## Core Features of the AI-Powered Event Photo Platform

Skyphr developed Glimps with intelligent photo matching, automated image processing and photographer management capabilities to simplify event photography workflows.

- **AI Facial Recognition and Indexing:** Integrate AWS Rekognition to detect and index faces across uploaded event photographs, creating searchable event collections for automated photo discovery.
- **Automated Photo Matching:** Match guest selfies against indexed event photographs using facial similarity search. The current workflow uses a 90%+ similarity threshold to help filter potential false matches.
- **AI Liveness Detection:** Integrate AWS Amplify Liveness into the guest verification experience to confirm live human presence before facial matching and reduce attempts involving static images.
- **QR Code Photo Sharing:** Generate event-specific QR codes that allow guests to access personalised photo galleries directly through their mobile browsers without downloading an application.
- **Multi-Event Gallery Access:** Connect related occasions, including wedding ceremonies, receptions and multi-day celebrations, through master QR groups for a unified photo discovery experience.
- **Direct Cloud Photo Uploads:** Build a high-volume photo uploader that transfers images directly to Cloudflare R2 through secure presigned URLs, supporting parallel uploads without routing media through the backend API.
- **Photographer and Team Management:** Provide Admin, Photographer and Viewer roles with controlled event access, enabling studios to collaborate with photographers, editors and other team members.
- **White-Label Gallery Experience:** Enable photography studios to customise their gallery interfaces using their own logos and accent colours, with an optional platform attribution badge.
- **Event Analytics and Reporting:** Create an analytics dashboard to track guest activity, photo matching timelines, matched deliveries and engagement metrics, with downloadable CSV reports.
- **Secure Photo Downloads and Retention:** Allow guests to download individual photographs or ZIP bundles in web and original print resolutions. Support automatic selfie deletion, gallery expiration and optional PIN protection.

## An Automated AI Photo Matching Workflow

Skyphr designed a connected workflow that combines cloud media uploads, facial recognition, identity verification and personalised photo delivery.

1. **Event Creation:** Photographers create an event through the studio dashboard, configure gallery settings and generate a QR code for guest access.
2. **High-Volume Photo Uploads:** Photographers upload event galleries through the studio interface. Images transfer directly to Cloudflare R2 using short-lived presigned URLs.
3. **Automated Face Indexing:** AWS Lambda and SQS coordinate asynchronous image processing, while AWS Rekognition detects and indexes faces into event-specific collections.
4. **QR-Based Guest Access:** Guests scan the event QR code and open the mobile-first photo discovery application directly through their browsers.
5. **Selfie Liveness Verification:** AWS Amplify Liveness verifies that a real person is present during selfie capture before the platform starts the facial matching process.
6. **AI Photo Matching:** The system searches the relevant event face collection and retrieves photographs that meet the configured facial similarity threshold.
7. **Personalised Photo Delivery:** Guests view their matched event photographs, select favourites and download individual images or ZIP bundles in their preferred resolution.

**Built With:** React 19, TypeScript, Vite, TanStack Router, TanStack Query, shadcn/ui, Tailwind CSS v4, Next.js 16, AWS Amplify Liveness, Node.js, Fastify v5, Prisma v6, Zod, JWT, PostgreSQL, Neon Serverless, Cloudflare R2, AWS Rekognition, AWS Lambda, AWS SQS, AWS EventBridge, AWS SAM, Brevo API, Nodemailer

## Custom AI and SaaS Development Capabilities

The Glimps platform demonstrates how Skyphr combines AI engineering, cloud infrastructure and full-stack development to build intelligent digital products.

- **Computer Vision Integration:** Implement facial detection, indexing and similarity-based search using AWS Rekognition to automate photo discovery across large event galleries.
- **AI-Powered Identity Verification:** Integrate active liveness detection into the guest journey to strengthen selfie verification before facial recognition searches.
- **Scalable Cloud File Uploads:** Build direct-to-cloud media upload workflows using presigned URLs and object storage to support large image collections.
- **Serverless Application Architecture:** Use AWS Lambda, SQS and EventBridge to coordinate background processing, scheduled operations and independent application workloads.
- **Multi-Event SaaS Management:** Develop event management capabilities, QR code groups and configurable gallery access for photographers and photography studios.
- **Role-Based Access Control:** Implement separate permissions for administrators, photographers and viewers to support secure collaboration across studio teams.
- **Analytics and Reporting:** Build centralised dashboards that provide event engagement insights, photo matching activity and downloadable operational reports.
- **Secure Digital Experiences:** Combine authentication, gallery access controls, automatic selfie deletion and configurable gallery expiration to support privacy-focused photo distribution.

## Serverless Architecture for AI Application Development

Skyphr engineered Glimps using a serverless-first architecture that separates application requests, media storage and computer vision processing for flexible cloud operations.

- **Event-Driven Processing Architecture:** AWS Lambda, SQS and EventBridge coordinate image processing, scheduled workflows and background tasks through asynchronous, retry-aware operations.
- **Cloud-Based Media Storage:** Cloudflare R2 stores high-resolution event photographs and supports direct browser uploads through presigned URLs, reducing media traffic through the backend API.
- **AWS Computer Vision Integration:** AWS Rekognition powers face detection, indexing and similarity-based searches across event-specific collections for AI-driven photo matching.
- **Liveness Verification Integration:** AWS Amplify Liveness connects to the guest application to verify live human presence during selfie capture before facial matching.
- **Full-Stack Backend Engineering:** Node.js and Fastify power REST API services, while Prisma and PostgreSQL manage application records, event configurations and user access.
- **Independent Web Applications:** Separate React and Next.js applications support photographer administration and mobile-first guest experiences, keeping each interface focused on its intended users.
- **Automated Cloud Workflows:** Background queues, scheduled operations, processing quotas and notification limits help coordinate workloads and manage resource consumption across events.
- **Secure Application Infrastructure:** JWT authentication, role-based access permissions, protected upload URLs and automatic selfie deletion support secure application operations and data handling.

## Our Approach to AI and SaaS Product Engineering

Skyphr followed a structured product engineering approach covering discovery, experience design, cloud architecture, AI integration and full-stack application development.

1. **Product Discovery and Planning:** Defined the platform requirements, photographer workflows, guest experience and core AI photo matching capabilities.
2. **UX/UI Design and Experience Planning:** Designed the mobile-first guest interface and photographer dashboard, focusing on simple QR access, intuitive gallery management and streamlined uploads.
3. **Cloud Architecture Design:** Planned the serverless infrastructure using AWS Lambda, SQS, EventBridge, Cloudflare R2 and AWS Rekognition to support asynchronous image processing.
4. **Backend and API Development:** Built the Fastify backend, database models, authentication workflows, event management features and secure media upload orchestration.
5. **AI and Computer Vision Integration:** Integrated AWS Rekognition for facial recognition and image indexing, alongside AWS Amplify Liveness for guest identity verification.
6. **Full-Stack Application Development:** Developed the photographer studio portal and Next.js guest application, connecting event administration, photo discovery and download functionality.
7. **Testing and Workflow Validation:** Focused on upload reliability, background processing, access permissions, facial matching workflows and responsive experiences across mobile devices.

## Six Core Technologies Powering Glimps

Skyphr combined computer vision, serverless cloud services and modern web development technologies to engineer an intelligent event photo sharing application.

- **AWS Rekognition:** Powers AI facial recognition, face indexing and similarity-based image searches, enabling automated photo matching across large event galleries.
- **AWS Lambda:** Executes serverless image processing functions and background workflows, allowing the platform to process event photography without continuously running application servers.
- **AWS Amplify Liveness:** Provides active selfie liveness verification within the guest experience, helping confirm live human presence before facial matching.
- **AWS SQS:** Manages asynchronous image processing jobs and background task coordination, supporting independent processing and retry handling for large event galleries.
- **Cloudflare R2:** Provides cloud object storage for high-resolution event photographs and direct browser uploads through secure presigned URLs.
- **Next.js 16:** Powers the mobile-first guest web application, including QR-based event access, selfie verification, personalised photo galleries and image downloads.

## Delivering Business Value Through AI-Powered Automation

Glimps demonstrates how Skyphr applies AI development, computer vision and serverless software engineering to simplify complex business workflows and create scalable digital products.

- **Automated Photo Distribution:** Replace manual photo sorting and shared gallery distribution with AI-powered facial matching that helps guests discover their event photographs.
- **Reduced Manual Workflows:** Automate face indexing and photo discovery to reduce the operational effort involved in organising and delivering large event galleries.
- **Better Guest Experience:** Provide QR-based photo access, selfie verification and personalised galleries through a mobile-first web application.
- **Streamlined Studio Management:** Bring event creation, photographer collaboration, gallery branding and engagement analytics into a centralised studio management platform.
- **Scalable Cloud Processing:** Use serverless architecture and asynchronous processing to support large photo uploads and variable event workloads.
- **Privacy-Focused Photo Delivery:** Combine liveness verification, automatic selfie deletion, gallery expiration and optional PIN protection for more controlled photo access.

## Frequently Asked Questions

Find answers to common questions about Glimps, including AI facial recognition, selfie liveness verification, QR-based photo sharing, and the technology behind its scalable event photo delivery platform.

### What is Glimps and how does its AI photo matching platform work?

Glimps is an AI-powered event photo sharing platform that uses facial recognition to help guests find their photographs. Guests scan an event QR code, complete selfie liveness verification and receive a personalised gallery based on facial matching.

### Which AI technology powers the Glimps photo matching system?

Glimps uses AWS Rekognition for face detection, indexing and similarity-based searches across event galleries. AWS Amplify Liveness is integrated into the guest verification workflow.

### How does facial recognition development help automate event photography?

Facial recognition can automate photo identification by detecting and matching faces across large image collections. This reduces the need for manual tagging and helps photographers deliver personalised event galleries.

### How does Glimps prevent fake selfie verification?

The platform integrates AWS Amplify Liveness to verify live human presence during selfie capture. This helps reduce spoofing attempts involving printed photographs or images displayed on another device.

### Do guests need to download an application to access their photographs?

No. Guests can scan the event QR code and access the mobile-first web application through their browser. They can complete verification, view matched photographs and download their images without installing a separate app.

### How does the platform handle thousands of event photographs?

Glimps uses direct-to-cloud uploads through Cloudflare R2 and asynchronous processing through AWS Lambda and SQS. AWS Rekognition handles face indexing and matching across event-specific collections.

### How does Glimps protect guest biometric information?

The supplied architecture automatically deletes guest reference selfies after face search completes. It also supports gallery expiration settings and optional PIN protection for private events.

### Can Skyphr build similar AI-powered SaaS applications?

Yes. Skyphr provides AI development, custom software development, SaaS application development and cloud engineering services. The team can engineer solutions involving computer vision, AI integrations, automation and scalable application architecture.

## Build Scalable AI-Powered Software with Skyphr

Explore how Skyphr transforms complex business ideas into scalable AI-powered software, custom SaaS platforms and intelligent digital products. Our team combines advanced AI integration, modern cloud architecture and full-stack engineering to build reliable solutions that streamline operations, automate workflows and support long-term business growth.

[Discuss Your AI Project](/contact)
