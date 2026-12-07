import {
  ContactFormPrivacyNoticeDataInterface,
  CookieConsentDataInterface,
} from "@/app/utils/interface/data.interface";

export const COOKIE_CONSENT_DATA: CookieConsentDataInterface = {
  title: "Your privacy, your choice",
  description:
    "We use strictly necessary cookies to run this site. With your permission, we'd also like to use analytics, marketing and functional technologies to understand how the site is used and to measure our ads. Nothing optional runs until you choose. You can change or withdraw your choice any time from \"Cookie Preferences\" in the footer.",
  policyLink: {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  acceptAllLabel: "Accept all",
  rejectAllLabel: "Reject all",
  customiseLabel: "Customise",
  saveLabel: "Save my choices",
  closeLabel: "Close cookie preferences",
  preferencesTitle: "Cookie preferences",
  preferencesDescription:
    "Choose which optional technologies we may use. Your choice is saved for 6 months and you can change it at any time.",
  providersLabel: "Used by:",
  necessary: {
    title: "Strictly necessary",
    description: "Keeps the site secure and working, protects our forms from spam and remembers your cookie choice.",
    providers: "Skyphr (skyphr_consent), Cloudflare Turnstile",
    alwaysOnLabel: "Always on",
  },
  categories: [
    {
      id: "functional",
      title: "Functional",
      description:
        "Detects your country from your IP address so the phone code on our contact forms is filled in for you.",
      providers: "IPinfo",
    },
    {
      id: "analytics",
      title: "Analytics",
      description:
        "Helps us understand how visitors use the site (pages visited, clicks, scrolling and session recordings) so we can improve it.",
      providers: "Google Analytics, Microsoft Clarity",
    },
    {
      id: "marketing",
      title: "Marketing",
      description:
        "Measures how our ads perform and which campaigns bring visitors to the site. We don't use any marketing tools today; if we add them, they will only run if you switch this on.",
      providers: "None at present (for example Google Ads, Microsoft Advertising, LinkedIn or Meta in future)",
    },
  ],
  footerLinkLabel: "Cookie Preferences",
};

export const CONTACT_FORM_PRIVACY_NOTICE_DATA: ContactFormPrivacyNoticeDataInterface = {
  text: "We use your name, email, phone number, message and any attachment only to reply to your enquiry. Read our",
  linkLabel: "Privacy Policy",
  href: "/privacy-policy",
  suffix: "to learn how to access, correct or delete your data, or raise a grievance.",
};
