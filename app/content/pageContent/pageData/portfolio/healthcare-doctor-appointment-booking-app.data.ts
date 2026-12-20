import CareSlotAppointmentsImage from "@/app/assets/webp/portfolio/careslot/careslot-appointments.webp";
import CareSlotBookingDateTimeStepImage from "@/app/assets/webp/portfolio/careslot/careslot-booking-date-time-step.webp";
import CareSlotBookingPatientStepImage from "@/app/assets/webp/portfolio/careslot/careslot-booking-patient-step.webp";
import CareSlotBookingRequestSentImage from "@/app/assets/webp/portfolio/careslot/careslot-booking-request-sent.webp";
import CareSlotBookingReviewStepImage from "@/app/assets/webp/portfolio/careslot/careslot-booking-review-step.webp";
import CareSlotDoctorProfileImage from "@/app/assets/webp/portfolio/careslot/careslot-doctor-profile.webp";
import CareSlotDoctorSearchImage from "@/app/assets/webp/portfolio/careslot/careslot-doctor-search.webp";
import CareSlotEditProfileImage from "@/app/assets/webp/portfolio/careslot/careslot-edit-profile.webp";
import CareSlotEmailSignInImage from "@/app/assets/webp/portfolio/careslot/careslot-email-sign-in.webp";
import CareSlotHomeDashboardImage from "@/app/assets/webp/portfolio/careslot/careslot-home-dashboard.webp";
import CareSlotProfileLanguageAppearanceImage from "@/app/assets/webp/portfolio/careslot/careslot-profile-language-appearance.webp";
import CareSlotHeroImage from "@/app/assets/webp/portfolio/healthcare-doctor-appointment-booking-app.webp";
import { HEALTHCARE_DOCTOR_APPOINTMENT_BOOKING_APP_FAQ_DATA } from "@/app/content/pageContent/faq.data";
import { COMMON_CONTACT_US_SECTION_DATA } from "@/app/content/pageContent/pageData/home.data";
import { SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import { CaseStudyPageDataInterface } from "@/app/utils/interface/data.interface";
import { createElement } from "react";
import {
  LuBellRing,
  LuCode,
  LuDatabase,
  LuLayers,
  LuLayoutDashboard,
  LuRadioTower,
  LuServer,
  LuSmartphone,
  LuZap,
} from "react-icons/lu";

export const HEALTHCARE_DOCTOR_APPOINTMENT_BOOKING_APP_CASE_STUDY_PAGE_DATA: CaseStudyPageDataInterface = {
  metadata: {
    title: "Healthcare Mobile App Development | Doctor Booking Platform",
    description:
      "Explore a healthcare mobile app built by Skyphr for doctor discovery, real-time appointment booking, patient records, medicine reminders and seamless doctor-patient communication.",
    openGraph: {
      title: "Healthcare Mobile App Development | Doctor Booking Platform",
      description:
        "Explore a healthcare mobile app built by Skyphr for doctor discovery, real-time appointment booking, patient records, medicine reminders and seamless doctor-patient communication.",
      images: "/og-image/healthcare-doctor-appointment-booking-app.png",
      type: "website",
    },
    twitter: {
      title: "Healthcare Mobile App Development | Doctor Booking Platform",
      description:
        "Explore a healthcare mobile app built by Skyphr for doctor discovery, real-time appointment booking, patient records, medicine reminders and seamless doctor-patient communication.",
      card: "summary_large_image",
      creator: "@skyphrhq",
      site: "@skyphrhq",
      images: "/og-image/healthcare-doctor-appointment-booking-app.png",
    },
    alternates: {
      canonical: `${SITE_BASE_URL}/portfolio/healthcare-doctor-appointment-booking-app`,
    },
  },
  hero: {
    header: {
      title: [
        [
          { text: "Healthcare" },
          { text: "Mobile" },
          { text: "App" },
          { text: "for" },
          { text: "Seamless" },
          { text: "Doctor" },
          { text: "Appointment", variant: "brand" },
          { text: "Booking", variant: "brand" },
        ],
      ],
      description: [
        [
          {
            text: "A comprehensive healthcare mobile application connecting patients with doctors through real-time appointment booking, medical records, prescription management and doctor-patient messaging over encrypted connections. Built for iOS and Android with a dedicated web dashboard for healthcare professionals.",
          },
        ],
        [
          {
            text: "As a custom healthcare software development project, CareSlot brings patient booking and everyday clinic management workflows into one digital health platform, built with React Native, Expo, TypeScript, Node.js, PostgreSQL and Socket.IO.",
          },
        ],
      ],
    },
    projectInfo: {
      title: "Project Details",
      items: [
        { label: "Industry", value: "Healthcare" },
        { label: "Category", value: "Mobile App Development" },
        { label: "Project Type", value: "Healthcare Appointment Booking Platform" },
        { label: "Platforms", value: "iOS, Android, Web" },
        {
          label: "Technology",
          value: "React Native, Expo, TypeScript, Node.js, PostgreSQL, Socket.IO, React, Tailwind CSS",
        },
      ],
    },
    heroImage: {
      imagePath: CareSlotHeroImage,
      alt: "Healthcare mobile app screens for doctor appointment booking, patient home dashboard and doctor profile",
      width: 1900,
      height: 997,
    },
  },
  brief: {
    id: "the-brief",
    header: {
      title: [
        [{ text: "Simplifying" }, { text: "Healthcare" }, { text: "Access" }, { text: "Through" }],
        [{ text: "Digital" }, { text: "Appointment", variant: "brand" }, { text: "Booking", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The goal was to build a connected healthcare platform that makes finding doctors, booking appointments and managing medical information easier. The solution combines a patient-focused mobile app with dedicated doctor and admin dashboards.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Healthcare Accessibility",
        description:
          "Help patients discover nearby doctors, explore specialties and access healthcare services through a simple mobile experience.",
      },
      {
        title: "Appointment Management",
        description:
          "Enable patients to check real-time availability, select appointment slots and manage upcoming or previous visits.",
      },
      {
        title: "Patient Experience",
        description:
          "Create a user-friendly healthcare application with simple navigation, multilingual support and convenient patient profiles.",
      },
      {
        title: "Medical Records",
        description:
          "Provide a centralised space for prescriptions, uploaded medical reports and important health information.",
      },
      {
        title: "Doctor Management",
        description:
          "Equip doctors with a web dashboard to manage appointments, patient information, availability and conversations.",
      },
      {
        title: "Connected Infrastructure",
        description:
          "Develop a real-time backend connecting mobile applications, doctor dashboards and administrative operations.",
      },
    ],
  },
  challenges: {
    id: "the-challenges",
    header: {
      title: [
        [{ text: "Addressing" }, { text: "Everyday" }, { text: "Challenges" }, { text: "in" }],
        [{ text: "Digital" }, { text: "Healthcare", variant: "brand" }, { text: "Access", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "Traditional appointment booking often involves phone calls, uncertain availability and scattered medical information. The platform needed to simplify these processes while supporting real-time updates, multilingual experiences and reliable healthcare data management.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Fragmented Appointment Booking",
        description:
          "Patients needed a simpler way to discover doctors, compare consultation fees and find available appointments without relying on repeated phone calls.",
      },
      {
        title: "Uncertain Slot Availability",
        description:
          "Appointment availability needed real-time synchronisation to prevent patients from booking time slots that had already been taken.",
      },
      {
        title: "Scattered Medical Information",
        description:
          "Prescriptions, medical reports and patient documents needed a centralised digital space for easier access and organisation.",
      },
      {
        title: "Multilingual Accessibility",
        description:
          "The application needed to support English, Hindi and Gujarati while maintaining readable layouts across different languages.",
      },
      {
        title: "Family Healthcare Management",
        description:
          "Patients needed the ability to manage appointments and medical records for parents, children and other family members through one account.",
      },
      {
        title: "Connected Doctor Operations",
        description:
          "Doctors required a dedicated dashboard to manage appointments, availability, patient files and real-time conversations efficiently.",
      },
    ],
  },
  screens: {
    id: "inside-the-product",
    header: {
      title: [
        [{ text: "A" }, { text: "Complete" }, { text: "Healthcare" }, { text: "Experience" }],
        [{ text: "Designed" }, { text: "Around" }, { text: "Patients", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The healthcare mobile application brings doctor discovery, appointment scheduling, patient profiles, medical records and doctor communication together in one connected experience. Each screen is designed to make everyday healthcare interactions simpler and more accessible.",
          },
        ],
      ],
    },
    screens: [
      {
        title: "Email Sign-In",
        headline: "Sign In With Just A Code.",
        description:
          "Patients sign in with a one-time code sent to their email. There is no password to remember, and the same code creates a new account on first use.",
        image: {
          imagePath: CareSlotEmailSignInImage,
          alt: "Healthcare mobile app email sign-in screen with one-time code verification",
          width: 860,
          height: 1864,
        },
      },
      {
        title: "Patient Home Dashboard",
        headline: "Your Health, At A Glance.",
        description:
          "A personalised healthcare dashboard displaying upcoming appointments, medical specialties and recommended nearby doctors for convenient healthcare access.",
        image: {
          imagePath: CareSlotHomeDashboardImage,
          alt: "Healthcare mobile app dashboard displaying doctor appointments and medical specialties",
          width: 860,
          height: 1864,
        },
      },
      {
        title: "Doctor Discovery & Search",
        headline: "Find The Right Doctor, Nearby.",
        description:
          "Patients can discover healthcare professionals by name, medical specialty or symptoms, with filters for location, consultation fees, ratings and availability.",
        image: {
          imagePath: CareSlotDoctorSearchImage,
          alt: "Doctor discovery interface with nearby healthcare professionals and ratings",
          width: 860,
          height: 1864,
        },
      },
      {
        title: "Doctor Profiles",
        headline: "Everything You Need Before You Book.",
        description:
          "Detailed doctor profiles display professional experience, patient reviews, consultation fees, available services, languages and clinic directions.",
        image: {
          imagePath: CareSlotDoctorProfileImage,
          alt: "Doctor profile screen showing experience, consultation fees and clinic details",
          width: 860,
          height: 1864,
        },
      },
      {
        title: "Real-Time Appointment Booking",
        headline: "See Available Slots, Live.",
        description:
          "A streamlined three-step booking experience with a 14-day calendar, real-time appointment availability and an immediate update when a selected slot becomes unavailable.",
        image: {
          imagePath: CareSlotBookingDateTimeStepImage,
          alt: "Healthcare appointment booking interface with real-time available time slots",
          width: 860,
          height: 1864,
        },
      },
      {
        title: "Family Healthcare Profiles",
        headline: "Care For Your Whole Family.",
        description:
          "Patients can add family members and manage their appointments, medical records and healthcare information through a single account.",
        image: {
          imagePath: CareSlotBookingPatientStepImage,
          alt: "Healthcare application family member and patient profile management screen",
          width: 860,
          height: 1864,
        },
      },
      {
        title: "Review & Confirm",
        headline: "Check Everything Before You Send.",
        description:
          "The final booking step brings the doctor, date, time, clinic address and patient together on one screen, with the consultation fee paid at the clinic.",
        image: {
          imagePath: CareSlotBookingReviewStepImage,
          alt: "Appointment review screen with doctor, visit time, clinic address and pay-at-clinic option",
          width: 860,
          height: 1864,
        },
      },
      {
        title: "Booking Confirmation",
        headline: "Your Appointment Is Confirmed.",
        description:
          "A clear confirmation screen displays the booking ID, selected doctor and appointment details, helping patients keep track of their scheduled clinic visits.",
        image: {
          imagePath: CareSlotBookingRequestSentImage,
          alt: "Doctor appointment booking confirmation screen in a healthcare mobile application",
          width: 860,
          height: 1864,
        },
      },
      {
        title: "Appointment History",
        headline: "All Your Visits, In One Place.",
        description:
          "Upcoming, past and cancelled appointments are organised into tabs, with each visit showing its date, time, doctor and current booking status.",
        image: {
          imagePath: CareSlotAppointmentsImage,
          alt: "Healthcare app appointments screen with upcoming, past and cancelled visits",
          width: 860,
          height: 1864,
        },
      },
      {
        title: "Language & Appearance",
        headline: "Your Language. Your Look.",
        description:
          "Supports English, Hindi and Gujarati alongside light and dark themes, making the healthcare application more accessible across different user preferences.",
        image: {
          imagePath: CareSlotProfileLanguageAppearanceImage,
          alt: "Healthcare app profile screen with English, Hindi and Gujarati language and light or dark theme settings",
          width: 860,
          height: 1864,
        },
      },
      {
        title: "Patient Profile",
        headline: "Your Details, Kept Up To Date.",
        description:
          "Patients manage their name, photo, date of birth, phone number, gender and blood group from a simple profile editor.",
        image: {
          imagePath: CareSlotEditProfileImage,
          alt: "Patient profile editor with date of birth, phone number, gender and blood group fields",
          width: 860,
          height: 1864,
        },
      },
    ],
  },
  architecture: {
    id: "how-it-works",
    header: {
      title: [
        [{ text: "Connecting" }, { text: "Patients," }, { text: "Doctors" }, { text: "and" }],
        [{ text: "Healthcare", variant: "brand" }, { text: "Operations", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The platform creates a connected healthcare booking workflow where patients discover doctors and schedule appointments, doctors manage their daily consultations, and administrators oversee doctor onboarding and platform operations.",
          },
        ],
      ],
    },
    steps: [
      {
        title: "Patient Registration",
        description:
          "Patients sign in to the mobile application with an email one-time code, without a password, and complete their personal profiles.",
      },
      {
        title: "Doctor Discovery",
        description:
          "Patients explore nearby healthcare professionals using specialty, symptom, location and availability-based search.",
      },
      {
        title: "Appointment Selection",
        description:
          "Patients choose an available date and time, select the patient profile and review booking details.",
      },
      {
        title: "Booking Management",
        description:
          "The system synchronises appointment availability and sends booking confirmations and visit reminders.",
      },
      {
        title: "Doctor Interaction",
        description:
          "Doctors manage daily appointments, review patient-uploaded documents and communicate through real-time messaging.",
      },
      {
        title: "Healthcare Records",
        description:
          "Patients access prescriptions, uploaded reports, appointment history and medicine reminders through their accounts.",
        isHighlighted: true,
      },
    ],
    stack: {
      title: "Built With",
      items: [
        "React Native",
        "Expo",
        "TypeScript",
        "NativeWind",
        "Reanimated 4",
        "React 19",
        "Vite",
        "Tailwind CSS",
        "Zustand",
        "TanStack Query",
        "Node.js",
        "Express 5",
        "Prisma",
        "PostgreSQL",
        "Socket.IO",
        "WebSockets",
        "Zod",
        "Expo Push",
        "Web Push",
        "pnpm",
        "Turborepo",
      ],
    },
  },
  results: {
    id: "platform-capabilities",
    header: {
      title: [
        [{ text: "Essential" }, { text: "Features" }, { text: "Powering" }, { text: "a" }],
        [{ text: "Connected" }, { text: "Healthcare", variant: "brand" }, { text: "Platform", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "Designed as a comprehensive doctor appointment booking solution, the platform combines patient-facing mobile functionality with doctor and admin web dashboards. These capabilities support healthcare discovery, appointment management and connected patient experiences.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Doctor Search & Discovery",
        description:
          "Location-based doctor discovery with specialty, symptom, rating, consultation fee and availability filters.",
      },
      {
        title: "Real-Time Appointment Booking",
        description:
          "Live appointment slots, three-step booking, availability synchronisation and instant booking status updates.",
      },
      {
        title: "Patient & Family Management",
        description:
          "Personal profiles, family member management, appointment history and organised healthcare information.",
      },
      {
        title: "Digital Health Records",
        description:
          "Prescription management, medical report uploads, document viewing and downloadable prescription PDFs.",
      },
      {
        title: "Real-Time Communication",
        description:
          "Integrated doctor-patient messaging with image sharing and push notifications for important updates.",
      },
      {
        title: "Multilingual Experience",
        description:
          "English, Hindi and Gujarati language support with light and dark themes and accessible interface options.",
      },
    ],
  },
  security: {
    id: "technical-architecture",
    header: {
      title: [
        [{ text: "Building" }, { text: "a" }, { text: "Real-Time" }, { text: "Architecture" }],
        [{ text: "for" }, { text: "Healthcare", variant: "brand" }, { text: "Applications", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The platform uses a scalable full-stack architecture combining React Native mobile development, dedicated web dashboards and a Node.js backend. REST APIs, WebSockets and PostgreSQL support connected application workflows and real-time appointment updates, while role-based access control and encryption in transit and at rest protect patient data.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Cross-Platform Mobile Architecture",
        description:
          "React Native and Expo power the iOS and Android applications through a shared TypeScript codebase and reusable components.",
        icon: createElement(LuSmartphone),
      },
      {
        title: "Web Dashboard Infrastructure",
        description:
          "React 19 and Vite provide dedicated interfaces for doctor appointment management and administrative platform operations.",
        icon: createElement(LuLayoutDashboard),
      },
      {
        title: "REST API Development",
        description:
          "Node.js and Express 5 handle application requests, authentication, appointment operations and communication between platform components.",
        icon: createElement(LuServer),
      },
      {
        title: "Real-Time Communication",
        description:
          "Socket.IO and WebSockets enable live appointment availability updates and real-time patient-doctor messaging.",
        icon: createElement(LuRadioTower),
      },
      {
        title: "Database Management",
        description:
          "PostgreSQL and Prisma provide structured data management for users, doctors, appointments and healthcare-related information.",
        icon: createElement(LuDatabase),
      },
      {
        title: "Notifications & File Storage",
        description:
          "Push notification services, scheduled background jobs and private, encrypted file storage support reminders, alerts and medical document management.",
        icon: createElement(LuBellRing),
      },
    ],
  },
  engineering: {
    id: "engineering-and-scalability",
    header: {
      title: [
        [{ text: "Engineering" }, { text: "a" }, { text: "Reliable" }, { text: "and" }],
        [{ text: "Accessible", variant: "brand" }, { text: "Healthcare", variant: "brand" }, { text: "Experience" }],
      ],
      description: [
        [
          {
            text: "The development focused on more than core functionality. The engineering approach prioritised secure authentication, responsive interfaces, reliable data synchronisation, accessibility and multilingual support to create a dependable healthcare application experience.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Secure Authentication",
        description:
          "Implemented email-based one-time verification, hashed verification codes, short-lived access tokens and refresh token authentication.",
      },
      {
        title: "Live Data Synchronisation",
        description:
          "WebSocket communication keeps appointment availability and patient-doctor interactions updated across connected applications.",
      },
      {
        title: "Optimised Application Performance",
        description:
          "TanStack Query and Zustand support efficient data fetching, caching and client-side state management.",
      },
      {
        title: "Accessible Mobile Interfaces",
        description:
          "Screen reader support, large text compatibility and Reduce Motion preferences improve the mobile experience.",
      },
      {
        title: "Multilingual UI Engineering",
        description:
          "Dedicated Hindi and Gujarati font support with layouts tested for translated content and longer text.",
      },
      {
        title: "Offline Medicine Reminders",
        description:
          "Scheduled local notifications allow medicine reminders to work even without an active internet connection.",
      },
    ],
  },
  outcomes: {
    id: "architecture-and-delivery-outcomes",
    header: {
      title: [
        [{ text: "Architecture" }, { text: "Decisions" }, { text: "and" }],
        [{ text: "Delivery", variant: "brand" }, { text: "Outcomes", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The key engineering decisions behind CareSlot, the trade-offs behind them and what each one changed for patients, doctors and clinic operations.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Server-Side Slot Locking",
        description:
          "The backend rejects a second booking for a slot that is already taken, so two patients tapping the same time at the same moment cannot double-book a doctor. Socket.IO then tells the other patient straight away.",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Patients, doctors and administrators have separate roles enforced by the API, so each role only reaches the appointments, records and actions it needs.",
      },
      {
        title: "Encryption In Transit and At Rest",
        description:
          "All traffic between the apps, dashboards and API runs over HTTPS/TLS, and the database and private file storage that hold medical reports are encrypted at rest.",
      },
      {
        title: "REST for Records, Sockets for Live Updates",
        description:
          "Bookings, records and authentication go through REST APIs, while WebSockets are kept for slot availability and messaging, so real-time traffic stays focused on the features that need it.",
      },
      {
        title: "Pay at the Clinic",
        description:
          "Consultation fees are paid at the clinic, which keeps card and UPI details outside the platform and lets clinics keep their existing billing workflow.",
      },
      {
        title: "Reminders That Work Offline",
        description:
          "Medicine reminders are scheduled as local notifications on the device, so they keep firing without an internet connection or a call to the backend.",
      },
    ],
  },
  approach: {
    id: "development-process",
    header: {
      title: [
        [{ text: "From" }, { text: "Healthcare" }, { text: "Requirements" }, { text: "to" }, { text: "a" }],
        [{ text: "Connected" }, { text: "Digital", variant: "brand" }, { text: "Platform", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "Skyphr approached the project through a structured product development process, combining interface planning, cross-platform mobile engineering, backend development and real-time integrations to deliver connected experiences for patients, doctors and administrators.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Product Planning",
        description:
          "Defined patient, doctor and admin workflows, core functionality and the requirements for a connected healthcare booking platform.",
      },
      {
        title: "UI/UX Design",
        description:
          "Planned intuitive navigation, appointment booking journeys, patient dashboards and accessible multilingual interfaces.",
      },
      {
        title: "Mobile App Development",
        description:
          "Developed the cross-platform patient application using React Native, Expo and reusable TypeScript components.",
      },
      {
        title: "Backend & API Engineering",
        description:
          "Built REST APIs, authentication systems, PostgreSQL database structures and application business logic.",
      },
      {
        title: "Real-Time Integration",
        description:
          "Connected WebSocket communication, appointment updates, messaging, push notifications and scheduled reminders.",
      },
      {
        title: "Testing & Refinement",
        description:
          "Refined application interactions, loading states, multilingual layouts, accessibility and cross-platform behaviour.",
      },
    ],
  },
  technologies: {
    id: "technology-stack",
    header: {
      title: [
        [{ text: "Modern" }, { text: "Technologies" }, { text: "Behind" }],
        [{ text: "the" }, { text: "Healthcare", variant: "brand" }, { text: "Application", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The platform combines modern mobile, web and backend technologies to support cross-platform application development, real-time communication, structured healthcare data and efficient application management.",
          },
        ],
      ],
    },
    cards: [
      { title: "React Native", description: "Mobile development", icon: createElement(LuSmartphone) },
      { title: "Expo", description: "Mobile framework", icon: createElement(LuLayers) },
      { title: "Node.js", description: "Backend runtime", icon: createElement(LuServer) },
      { title: "PostgreSQL", description: "Database", icon: createElement(LuDatabase) },
      { title: "Socket.IO", description: "Real-time communication", icon: createElement(LuZap) },
      { title: "TypeScript", description: "Development language", icon: createElement(LuCode) },
    ],
  },
  impact: {
    id: "business-impact",
    header: {
      title: [
        [{ text: "Making" }, { text: "Healthcare" }, { text: "Access" }, { text: "More" }],
        [{ text: "Convenient", variant: "brand" }, { text: "and" }, { text: "Connected", variant: "brand" }],
      ],
      description: [
        [
          {
            text: "The completed platform brings essential healthcare interactions into one digital ecosystem. From doctor discovery and appointment scheduling to prescriptions and patient communication, it creates a more organised experience for patients while simplifying everyday doctor operations.",
          },
        ],
      ],
    },
    cards: [
      {
        title: "Simplified Healthcare Access",
        description:
          "Patients can discover nearby doctors, compare consultation details and explore healthcare services from one mobile application.",
      },
      {
        title: "Convenient Appointment Booking",
        description:
          "A structured three-step booking experience with real-time slot availability makes scheduling clinic visits more straightforward.",
      },
      {
        title: "Organised Medical Information",
        description:
          "Prescriptions, medical reports and patient documents can be accessed and managed within a centralised digital environment.",
      },
      {
        title: "Better Patient Communication",
        description:
          "Real-time messaging and push notifications create a connected communication channel between patients and doctors.",
      },
      {
        title: "Streamlined Doctor Operations",
        description:
          "Dedicated web dashboards allow doctors to review appointments, manage availability and access patient-uploaded files.",
      },
      {
        title: "Inclusive Mobile Experience",
        description:
          "Multilingual functionality, accessibility features and offline medicine reminders support a wider range of patient needs.",
      },
    ],
  },
  faq: {
    header: {
      title: [
        [{ text: "Frequently" }, { text: "Asked" }, { text: "Questions" }, { text: "About" }],
        [{ text: "Healthcare", variant: "brand" }, { text: "App", variant: "brand" }, { text: "Development" }],
      ],
      description: [
        [
          {
            text: "Explore the development approach, technical capabilities and functionality behind this healthcare mobile application, including doctor appointment booking, patient management, real-time communication and cross-platform development.",
          },
        ],
      ],
    },
    faqsItems: HEALTHCARE_DOCTOR_APPOINTMENT_BOOKING_APP_FAQ_DATA,
  },
  readyToScale: {
    header: {
      title: [
        [{ text: "Build" }, { text: "Scalable" }, { text: "Healthcare" }, { text: "Mobile" }],
        [{ text: "Applications", variant: "italic" }, { text: "with" }, { text: "Skyphr", variant: "italic" }],
      ],
      description: [
        [
          {
            text: "Looking to develop a healthcare mobile application, a doctor appointment booking platform or a wider digital health platform? Skyphr offers custom healthcare software development, combining mobile app development, backend engineering and real-time integrations to support patient experiences and everyday clinic management workflows.",
          },
        ],
      ],
    },
    ctas: [
      {
        label: "Discuss Your Healthcare App",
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
