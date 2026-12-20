import OnlineYogaCoursePlatformHeroImage from "@/app/assets/webp/portfolio/online-yoga-course-platform.webp";
import { ONLINE_YOGA_COURSE_PLATFORM_FAQ_DATA } from "@/app/content/pageContent/faq.data";
import { COMMON_CONTACT_US_SECTION_DATA } from "@/app/content/pageContent/pageData/home.data";
import { SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import { CaseStudyPageDataInterface } from "@/app/utils/interface/data.interface";
import { createElement } from "react";
import {
  LuCirclePlay,
  LuClapperboard,
  LuCreditCard,
  LuDatabase,
  LuImage,
  LuKeyRound,
  LuLayoutDashboard,
  LuMail,
  LuMonitorSmartphone,
  LuServer,
  LuShieldCheck,
  LuWallet,
} from "react-icons/lu";

export const ONLINE_YOGA_COURSE_PLATFORM_CASE_STUDY_PAGE_DATA: CaseStudyPageDataInterface = {
  metadata: {
    title: "Online Yoga Course Platform Case Study | Skyphr",
    description:
      "Skyphr built a custom online yoga course platform for Kratika Saraswat, with course sales, protected video streaming, Razorpay payments and student management.",
    openGraph: {
      title: "Online Yoga Course Platform Case Study | Skyphr",
      description:
        "Skyphr built a custom online yoga course platform for Kratika Saraswat, with course sales, protected video streaming, Razorpay payments and student management.",
      images: "/og-image/online-yoga-course-platform.png",
      type: "website",
    },
    twitter: {
      title: "Online Yoga Course Platform Case Study | Skyphr",
      description:
        "Skyphr built a custom online yoga course platform for Kratika Saraswat, with course sales, protected video streaming, Razorpay payments and student management.",
      card: "summary_large_image",
      creator: "@skyphrhq",
      site: "@skyphrhq",
      images: "/og-image/online-yoga-course-platform.png",
    },
    alternates: {
      canonical: `${SITE_BASE_URL}/portfolio/online-yoga-course-platform`,
    },
  },
  hero: {
    header: {
      title: [
        [
          { text: "A Custom" },
          { text: "E-Learning" },
          { text: "Platform" },
          { text: "That Turns" },
          { text: "Followers into" },
          { text: "Students", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "Skyphr designed and developed a custom online yoga course platform for Kratika Saraswat, transforming her independent teaching business into a complete digital learning experience. Built as a custom LMS for wellness creators, it combines online course sales, protected video course hosting, downloadable PDF programs, automated Razorpay payments, and student management in one scalable product.",
          },
        ],
      ],
    },
    heroImage: {
      imagePath: OnlineYogaCoursePlatformHeroImage,
      alt: "A Custom E-Learning Platform That Turns Followers into Students",
      width: 1900,
      height: 997,
    },
    projectInfo: {
      title: "Project Info",
      items: [
        { label: "Product", value: "Custom Online Course Platform" },
        { label: "Industry", value: "Wellness & E-Learning" },
        { label: "Services", value: "UI/UX Design, Web Development, LMS Development" },
        { label: "Platform", value: "Web, Mobile Web" },
        { label: "Technology", value: "Next.js, React, Node.js, Express.js, PostgreSQL, Prisma ORM, Vite" },
        { label: "Integrations", value: "Razorpay, Cloudflare Stream, Cloudinary" },
      ],
    },
  },
  brief: {
    id: "the-brief",
    header: {
      title: [
        [{ text: "Building an" }, { text: "Independent" }],
        [{ text: "Online" }, { text: "Learning", variant: "brand" }, { text: "Platform", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "Kratika Saraswat wanted to transform her independent yoga teaching business into a digital learning platform. Skyphr developed a custom e-learning solution that brings course discovery, online payments, protected lessons, and student management together under one brand.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Own the student journey",
        description:
          "Move course discovery, purchases, and learning experiences from disconnected third-party services into one brand-owned platform, giving the instructor complete control over student relationships and digital course delivery.",
      },
      {
        title: "Direct Course Monetization",
        description:
          "Create an independent online course platform where students can purchase yoga programs and downloadable PDF resources directly, without relying on third-party marketplaces or fragmented payment experiences.",
      },
      {
        title: "Protect Premium Content",
        description:
          "Prevent unauthorized sharing of paid yoga lessons by limiting playback to verified, enrolled students, so premium learning content stays behind the paywall instead of circulating as public video links.",
      },
      {
        title: "Improve Student Engagement",
        description:
          "Build a structured learning experience with dedicated course pages, organized lessons, student dashboards, and progress tracking, helping beginners discover programs and maintain consistency throughout their yoga practice.",
      },
      {
        title: "Simplify Course Management",
        description:
          "Provide the instructor with a dedicated administration dashboard to create courses, organize lessons, upload videos, manage PDF programs, update affiliate products, and monitor student enrollments independently.",
      },
      {
        title: "Build for Future Growth",
        description:
          "Develop a scalable custom e-learning platform that supports additional video courses, digital products, affiliate recommendations, and consultation bookings without requiring a complete platform redevelopment.",
      },
    ],
  },
  challenges: {
    id: "where-students-were-getting-lost",
    header: {
      title: [
        [{ text: "Challenges" }, { text: "with" }, { text: "Disconnected" }],
        [
          { text: "Learning", variant: "brand" },
          { text: "Experiences", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "The existing learning journey involved multiple platforms for discovering courses, making payments, accessing lessons, and contacting the instructor. A centralized online learning platform was needed to simplify these experiences and improve student engagement.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Scattered Channels",
        description:
          "Course videos, social media content, feedback, and consultation bookings were spread across separate platforms, making it difficult for students to discover programs and manage their learning journey in one place.",
      },
      {
        title: "No Direct Course Sales",
        description:
          "There was no unified course catalog or automated checkout experience. Students needed a straightforward way to purchase yoga programs and digital resources directly from the instructor.",
      },
      {
        title: "Complicated Enrollment",
        description:
          "Purchases and course access were handled through disconnected experiences, creating unnecessary steps between payment and learning. Automated enrollment was essential for delivering purchased courses seamlessly.",
      },
      {
        title: "Unprotected Video Content",
        description:
          "Sharing unlisted video links or downloadable files created risks of unauthorized distribution. Paid yoga lessons required protected video streaming to keep course content accessible to enrolled students.",
      },
      {
        title: "Limited Student Engagement",
        description:
          "Without structured lessons, progress tracking, and a dedicated student dashboard, learners lacked a consistent way to follow programs and resume their practice across devices.",
      },
      {
        title: "Manual Course Management",
        description:
          "The instructor needed an independent administration system to manage courses, videos, PDF programs, student records, affiliate products, and revenue without depending on developers.",
      },
    ],
  },
  product: {
    id: "inside-the-product",
    header: {
      title: [
        [{ text: "Inside the" }, { text: "Custom" }],
        [{ text: "Online" }, { text: "Learning", variant: "brand" }, { text: "Platform", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "We developed an online course platform with Razorpay checkout, protected lessons, digital product sales, and student management, organized into dedicated modules that keep the learning experience consistent across desktop and mobile devices.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Course Pages & Catalog",
        description:
          "A structured online course catalog presents yoga programs through dedicated pages featuring lesson curriculums, session counts, duration, difficulty levels, and preview videos, helping students understand each program before making a purchase.",
      },
      {
        title: "Student Dashboard",
        description:
          "A personalized learning dashboard gives students access to purchased courses, downloadable programs, and account information, creating a centralized space to manage their online learning experience.",
      },
      {
        title: "Lesson Progress Tracking",
        description:
          "Students can track completed lessons and resume their yoga sessions from where they stopped. This functionality creates a more organized learning journey across mobile and desktop devices.",
      },
      {
        title: "Free Practice Hub",
        description:
          "A dedicated free practice section introduces beginners to the instructor's teaching approach through accessible video content, helping visitors explore yoga lessons before enrolling in paid programs.",
      },
      {
        title: "Consultation Booking",
        description:
          "An integrated consultation experience allows students to discover and book one-on-one sessions with the instructor, bringing personalized guidance and online course purchases into the same digital platform.",
      },
      {
        title: "Digital PDF Store",
        description:
          "The platform supports downloadable yoga guides, printable programs, and routine planners, allowing the instructor to sell digital learning resources alongside video-based courses.",
      },
      {
        title: "Affiliate Product Shelf",
        description:
          "A curated product section showcases recommended yoga mats, blocks, and practice accessories with outbound affiliate tracking, creating additional product discovery opportunities within the platform.",
      },
      {
        title: "Reviews & Social Proof",
        description:
          "Student testimonials, ratings, and verified course reviews help visitors evaluate programs before purchasing, creating a transparent experience that builds confidence in the instructor and her courses.",
      },
    ],
  },
  architecture: {
    id: "how-it-fits-together",
    header: {
      title: [
        [{ text: "How" }, { text: "the" }, { text: "E-Learning" }],
        [
          { text: "Platform", variant: "brand" },
          { text: "Works", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "The platform connects content management, application infrastructure, payment processing, and student learning into one integrated ecosystem. Each component works together to deliver a reliable online course experience from discovery and purchase to protected lesson access.",
          },
        ],
      ],
    },
    steps: [
      {
        title: "Content Management",
        description:
          "The instructor manages yoga courses, lesson videos, downloadable PDF programs, testimonials, and affiliate recommendations through a dedicated administration system designed for independent course management.",
      },
      {
        title: "Platform Core",
        description:
          "A custom Next.js frontend connects with a Node.js and Express backend, PostgreSQL database, and React administration dashboard to manage authentication, course catalogs, purchases, and student progress.",
      },
      {
        title: "Secure Payments",
        description:
          "Razorpay Checkout processes course and digital product purchases through supported Indian payment methods, while server-side webhook verification confirms successful transactions before granting student access.",
      },
      {
        title: "Protected Delivery",
        description:
          "Lesson videos are hosted on Cloudflare Stream and played back through access-checked sessions issued by the backend. Cloudinary manages media assets, while automated emails handle account verification and purchase receipts.",
      },
      {
        title: "Student Experience",
        description:
          "Students can explore yoga courses, purchase programs, access enrolled lessons, track completed sessions, download PDF resources, and submit verified reviews from mobile phones and desktop devices.",
        isHighlighted: true,
      },
    ],
    stack: {
      title: "Built With",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma ORM",
        "Razorpay",
        "Cloudflare Stream",
        "Cloudinary",
        "Tailwind CSS",
        "Vite",
      ],
    },
  },
  results: {
    id: "what-the-platform-delivers",
    header: {
      title: [
        [{ text: "What" }, { text: "a" }, { text: "Custom" }, { text: "E-Learning" }],
        [
          { text: "Platform", variant: "brand" },
          { text: "Delivers", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "Kratika Yoga now operates through an independent digital learning platform that combines course monetization, protected video delivery, digital product sales, and student management, providing a scalable foundation for running and expanding an online yoga education business.",
          },
        ],
      ],
    },
    // keyResult: { value: "98", label: "Mobile performance score" },
    cards: [
      {
        title: "One Connected Journey",
        description:
          "Students can discover courses, explore program details, complete purchases, access learning materials, and track progress through one online learning platform instead of navigating multiple disconnected services.",
      },
      {
        title: "Direct Course Monetization",
        description:
          "Integrated Razorpay payments enable direct purchases of video courses and downloadable PDF programs through supported Indian payment methods, while automated enrollment connects successful transactions with course access.",
      },
      {
        title: "Protected Content Delivery",
        description:
          "Paid lessons play only inside verified student sessions, and a copied playback link expires instead of working indefinitely, keeping the course library available to paying students.",
      },
      {
        title: "Independent Management",
        description:
          "A dedicated instructor dashboard provides tools to manage courses, upload lessons, publish digital products, update affiliate recommendations, and monitor learner and revenue information independently.",
      },
      {
        title: "Better Learning Continuity",
        description:
          "Student authentication, enrolled-course dashboards, and lesson progress tracking create a consistent learning environment where students can return to their programs across devices.",
      },
      {
        title: "Built for Future Growth",
        description:
          "The custom LMS architecture provides a foundation for introducing additional yoga programs, digital resources, video lessons, and learning experiences without rebuilding the entire platform.",
      },
    ],
  },
  security: {
    id: "technical-engineering-and-security",
    header: {
      title: [
        [{ text: "Secure" }, { text: "Course" }, { text: "Delivery" }, { text: "from" }],
        [
          { text: "Payment", variant: "brand" },
          { text: "to", variant: "brand" },
          { text: "Playback", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "We engineered a connected security architecture that verifies purchases, validates student enrollments, and controls access to paid video content, so payment processing and lesson playback work together throughout the online learning experience.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Payment Verification",
        description:
          "Razorpay Checkout handles course and digital product purchases, while HMAC-verified server-side webhooks validate payment events before the backend automatically grants access to purchased programs.",
        icon: createElement(LuCreditCard),
      },
      {
        title: "Student Authentication",
        description:
          "Email OTP verification, secure login sessions, password reset functionality, and role-based access control provide a structured authentication system for students and platform administration.",
        icon: createElement(LuKeyRound),
      },
      {
        title: "Enrollment Validation",
        description:
          "PostgreSQL and Prisma ORM manage student accounts, course purchases, and enrollment records. The backend checks authenticated sessions and verified purchase records before authorizing protected lesson access.",
        icon: createElement(LuDatabase),
      },
      {
        title: "Signed HLS Streaming",
        description:
          "Cloudflare Stream delivers adaptive-bitrate HLS video through signed, time-limited playback tokens that the backend generates only after enrollment verification, providing anti-piracy HLS streaming without exposing permanent video URLs.",
        icon: createElement(LuCirclePlay),
      },
      {
        title: "Media Management",
        description:
          "Cloudinary supports thumbnail and media management, while Cloudflare Stream handles video uploads and delivery, providing dedicated infrastructure for managing the platform's learning content.",
        icon: createElement(LuImage),
      },
      {
        title: "Brand & Data Ownership",
        description:
          "The custom platform gives the instructor control over the storefront, student relationships, course catalog, and purchase records without depending on a third-party course marketplace for core operations.",
        icon: createElement(LuShieldCheck),
      },
    ],
  },
  approach: {
    id: "development-approach",
    header: {
      title: [
        [{ text: "Our" }, { text: "Approach" }, { text: "to" }, { text: "Building" }, { text: "the" }],
        [{ text: "Online" }, { text: "Course", variant: "brand" }, { text: "Platform", variant: "brand" }],
      ],
      description: [
        [
          { text: "We approached Kratika Yoga as a complete digital product, focusing on student experience, course monetization, backend reliability, and secure content delivery. Every stage drew on Skyphr's " },
          { text: "web application development", href: "/services#application" },
          { text: " and " },
          { text: "custom software development", href: "/services#software" },
          { text: " services to build a scalable custom e-learning platform." },
        ],
      ],
    },
    cards: [
      {
        title: "Discovery & Planning",
        description:
          "We identified the instructor's business requirements, student journey, course structure, monetization model, and content delivery needs to establish the product scope and technical architecture.",
      },
      {
        title: "UI/UX Design",
        description:
          "We planned a mobile-first interface for course discovery, program purchases, student dashboards, lesson navigation, and consultations, creating a consistent experience across desktop and mobile devices.",
      },
      {
        title: "Frontend Development",
        description:
          "We developed the student-facing application using Next.js, React, TypeScript, and Tailwind CSS, focusing on responsive layouts, accessible navigation, and smooth course discovery.",
      },
      {
        title: "Backend Development",
        description:
          "We engineered a Node.js and Express backend supported by PostgreSQL and Prisma ORM to manage authentication, student records, courses, purchases, and learning progress.",
      },
      {
        title: "Payment & Video Integration",
        description:
          "We connected Razorpay for secure payment processing and Cloudflare Stream for signed HLS video delivery, linking verified transactions with authenticated course access.",
      },
      {
        title: "Admin Dashboard Development",
        description:
          "We developed a dedicated React administration dashboard for course creation, lesson management, video uploads, PDF publishing, affiliate products, and learner analytics.",
      },
      {
        title: "Platform Integration",
        description:
          "We connected the storefront, student portal, payment engine, protected video infrastructure, and instructor dashboard into one integrated online learning ecosystem.",
      },
    ],
  },
  technologies: {
    id: "technology-and-development-expertise",
    header: {
      title: [
        [{ text: "Technologies" }, { text: "Behind" }, { text: "the" }],
        [{ text: "Custom" }, { text: "E-Learning", variant: "brand" }, { text: "Platform", variant: "brand" }],
      ],
      description: [
        [
          { text: "The platform combines modern frontend and backend technologies with dedicated payment and media infrastructure, supporting course management, student authentication, digital purchases, and secure lesson playback. Teams planning a similar build can " },
          { text: "hire Next.js developers", href: "/hire/hire-nextjs-developers" },
          { text: " or " },
          { text: "Node.js developers", href: "/hire/hire-nodejs-developers" },
          { text: " from Skyphr." },
        ],
      ],
    },
    cards: [
      {
        title: "Frontend Development",
        description:
          "Next.js, React, TypeScript, and Tailwind CSS power the responsive student-facing application, providing a structured interface for course discovery, learning dashboards, and digital product experiences.",
        icon: createElement(LuMonitorSmartphone),
      },
      {
        title: "Backend Engineering",
        description:
          "Node.js, Express.js, PostgreSQL, and Prisma ORM support the application's business logic, authentication, database operations, purchase records, and student enrollment management.",
        icon: createElement(LuServer),
      },
      {
        title: "Payment Integration",
        description:
          "Razorpay Checkout and server-side webhooks manage online transactions, payment verification, and automated enrollment for video courses and downloadable digital products.",
        icon: createElement(LuWallet),
      },
      {
        title: "Video Infrastructure",
        description:
          "Cloudflare Stream handles video uploads, encoding, and adaptive-bitrate delivery, giving the platform protected video course hosting without running its own media servers.",
        icon: createElement(LuClapperboard),
      },
      {
        title: "Media & Communication",
        description:
          "Cloudinary manages thumbnails and media assets, while SMTP transactional emails support OTP verification, account communication, and purchase receipts.",
        icon: createElement(LuMail),
      },
      {
        title: "Admin Application",
        description:
          "React, Vite, TypeScript, and Tailwind CSS power the dedicated instructor dashboard for managing courses, lessons, videos, PDF products, affiliate recommendations, and business analytics.",
        icon: createElement(LuLayoutDashboard),
      },
    ],
  },
  impact: {
    id: "business-impact",
    header: {
      title: [
        [{ text: "From" }, { text: "Independent" }, { text: "Instructor" }, { text: "to" }],
        [{ text: "Digital" }, { text: "Learning", variant: "brand" }, { text: "Business", variant: "brand" }],
      ],
      description: [
        [
          { text: "Kratika Yoga now operates through a brand-owned online learning platform that brings marketing, course sales, content delivery, and student management into one connected digital product. See more products like it in the " },
          { text: "Skyphr portfolio", href: "/portfolio" },
          { text: "." },
        ],
      ],
    },
    cards: [
      {
        title: "Complete Platform Ownership",
        description:
          "The instructor operates an independent online course business with control over the website, student relationships, course catalog, and digital learning experience.",
      },
      {
        title: "Centralized Course Management",
        description:
          "Video courses, downloadable PDF programs, student enrollments, and affiliate recommendations are managed through a dedicated instructor administration dashboard.",
      },
      {
        title: "Automated Course Delivery",
        description:
          "Verified Razorpay transactions connect with backend enrollment processes, allowing students to access purchased learning materials without manual payment confirmation.",
      },
      {
        title: "Protected Learning Content",
        description:
          "Premium yoga lessons stay available to paying students only, helping protect the instructor's digital content from unauthorized sharing and resale.",
      },
      {
        title: "Expandable Digital Products",
        description:
          "The platform supports multiple revenue offerings through video courses, downloadable PDF programs, and affiliate product recommendations within one branded experience.",
      },
      {
        title: "Scalable Digital Foundation",
        description:
          "The custom e-learning architecture provides the flexibility to introduce new programs, expand the learning catalog, and improve student experiences as the business grows.",
      },
    ],
  },
  faq: {
    header: {
      title: [
        [{ text: "Frequently" }, { text: "Asked" }, { text: "Questions" }, { text: "About" }],
        [
          { text: "the" },
          { text: "Kratika", variant: "italic" },
          { text: "Yoga", variant: "italic" },
          { text: "Platform", variant: "italic" },
        ],
      ],
      description: [],
    },
    faqsItems: ONLINE_YOGA_COURSE_PLATFORM_FAQ_DATA,
  },
  readyToScale: {
    header: {
      title: [
        [{ text: "Ready" }, { text: "to" }, { text: "Build" }],
        [{ text: "Your" }, { text: "Own" }, { text: "Custom" }],
        [
          { text: "E-Learning", variant: "italic" },
          { text: "Platform?", variant: "italic" },
        ],
      ],
      description: [
        [
          {
            text: "Launch your online learning business with a custom e-learning platform designed around your courses, students, and business model. Skyphr builds custom LMS platforms for wellness creators and independent educators, with secure Razorpay payments, anti-piracy HLS streaming, and an admin dashboard you can run yourself.",
          },
        ],
      ],
    },
    ctas: [
      {
        label: "Build Your Learning Platform",
        href: "/contact",
        variant: "CTA_PRIMARY",
      },
      {
        label: "Book a Free Consultation",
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
