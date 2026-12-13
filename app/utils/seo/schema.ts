import { FOUNDER_PERSON_DATA } from "@/app/content/pageContent/pageData/founder.data";
import { GOOGLE_MAPS_URL, SAME_AS_URLS, SITE_ALTERNATE_NAMES } from "@/app/content/pageContent/socilaLinks.data";
import { SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import { ParseBlogFaqs } from "@/app/utils/helpers/blogContent";
import { GetNodeText } from "@/app/utils/helpers/helper";
import type { BlogPostData, FaqCommonCardData } from "@/app/utils/interface/data.interface";
import { type ReactNode } from "react";

export type JsonLd = Record<string, unknown>;

const cleanText = (value: ReactNode) => GetNodeText(value).replace(/\s+/g, " ").trim();

export const absoluteSchemaUrl = (path: string) => {
  if (/^https?:\/\//.test(path)) {
    return path;
  }

  return `${SITE_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};

// Page title → entity name: the part before the first "|" ("RAG Development Services | Retrieval-Augmented Generation | Skyphr" → "RAG Development Services")
export const getSchemaName = (title: string) => title.split("|")[0].trim();

export const ORGANIZATION_ID = `${SITE_BASE_URL}/#organization`;
export const FOUNDER_PERSON_ID = `${SITE_BASE_URL}/about-us#varun-patel`;

export const generateOrganizationSchema = (): JsonLd => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORGANIZATION_ID,
  name: "Skyphr",
  alternateName: SITE_ALTERNATE_NAMES,
  legalName: "Skyphr",
  taxID: "24HARPP4908J1Z2",
  url: `${SITE_BASE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: absoluteSchemaUrl("/favicon/android-chrome-512x512.png"),
    width: 512,
    height: 512,
  },
  image: absoluteSchemaUrl("/og-image/home-page.png"),
  description:
    "Skyphr is a digital product, software, and AI engineering company in Ahmedabad, India, offering UI/UX design, website development, custom software, SaaS product development, and AI agents and integrations.",
  // Inline the founder so pages without the About page's Person node (e.g. the homepage) still resolve the name
  founder: {
    "@type": "Person",
    "@id": FOUNDER_PERSON_ID,
    name: FOUNDER_PERSON_DATA.name,
    jobTitle: FOUNDER_PERSON_DATA.jobTitle,
    url: absoluteSchemaUrl("/about-us"),
    sameAs: FOUNDER_PERSON_DATA.sameAs,
  },
  email: "sales@skyphr.com",
  telephone: "+91 92748 29076",
  address: {
    "@type": "PostalAddress",
    streetAddress: "A-568, Money Plant High St, Gota",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "382470",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+91 92748 29076",
    email: "sales@skyphr.com",
    url: "https://cal.com/skyphr/30min",
    availableLanguage: ["English"],
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  areaServed: "Worldwide",
  foundingDate: "2026",
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    minValue: 5,
    maxValue: 25,
  },
  knowsAbout: [
    "UI/UX design",
    "Website development",
    "Custom software development",
    "SaaS product development",
    "AI agents and AI integrations",
  ],
  hasMap: GOOGLE_MAPS_URL,
  sameAs: SAME_AS_URLS,
});

export const generateWebsiteSchema = (): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_BASE_URL}/#website`,
  name: "Skyphr",
  alternateName: SITE_ALTERNATE_NAMES,
  url: `${SITE_BASE_URL}/`,
  inLanguage: "en-US",
  publisher: {
    "@id": ORGANIZATION_ID,
  },
});

export const generateBreadcrumbSchema = (items: { name: string; path: string }[]): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteSchemaUrl(item.path),
  })),
});

// A listing page's entries (e.g. the case studies on /portfolio), in the order they're shown
export const generateItemListSchema = (items: { name: string; path: string }[]): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    url: absoluteSchemaUrl(item.path),
  })),
});

export const generateServiceSchema = ({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${absoluteSchemaUrl(path)}#service`,
  name: getSchemaName(name),
  description,
  url: absoluteSchemaUrl(path),
  provider: {
    "@id": `${SITE_BASE_URL}/#organization`,
  },
  areaServed: "Worldwide",
});

// /portfolio/<slug>: the case study itself, linked to its WebPage node and to Skyphr as the creator
export const generateCaseStudySchema = ({
  name,
  description,
  path,
  image,
  keywords,
}: {
  name: string;
  description: string;
  path: string;
  image: string;
  keywords?: string[];
}): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": `${absoluteSchemaUrl(path)}#case-study`,
  name,
  description,
  url: absoluteSchemaUrl(path),
  image: absoluteSchemaUrl(image),
  genre: "Case study",
  inLanguage: "en-US",
  ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
  creator: {
    "@id": ORGANIZATION_ID,
  },
  publisher: {
    "@id": ORGANIZATION_ID,
  },
  mainEntityOfPage: {
    "@id": `${absoluteSchemaUrl(path)}#webpage`,
  },
});

export const generateFaqSchema = (faqs: FaqCommonCardData[]): JsonLd | null => {
  const mainEntity = faqs
    .map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: cleanText(faq.answer),
      },
    }))
    .filter((faq) => faq.name && faq.acceptedAnswer.text);

  if (!mainEntity.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
};

export const generateContactPageSchema = ({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${absoluteSchemaUrl(path)}#contactpage`,
  name: title,
  description,
  url: absoluteSchemaUrl(path),
  publisher: {
    "@id": `${SITE_BASE_URL}/#organization`,
  },
});

export const generateWebPageSchema = ({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${absoluteSchemaUrl(path)}#webpage`,
  name: title,
  description,
  url: absoluteSchemaUrl(path),
  publisher: {
    "@id": `${SITE_BASE_URL}/#organization`,
  },
});

export const generateArticleSchema = ({
  title,
  description,
  path,
  authorName,
  publishedAt,
  updatedAt,
  image,
}: {
  title: string;
  description: string;
  path: string;
  authorName: string;
  publishedAt: string;
  updatedAt?: string;
  image: string;
}): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: title,
  description,
  url: absoluteSchemaUrl(path),
  image: absoluteSchemaUrl(image),
  datePublished: publishedAt,
  dateModified: updatedAt || publishedAt,
  author: {
    "@type": "Person",
    name: authorName,
  },
  publisher: {
    "@id": `${SITE_BASE_URL}/#organization`,
  },
});

// FAQPage from the post's "FAQ Section" blocks (the section `name` in skyphr-cms-config/blog.config.json)
const generateBlogFaqSchema = (post: BlogPostData) =>
  generateFaqSchema(
    post.sections
      .filter((section) => section.type === "FAQ Section" && typeof section.data.faqs === "string")
      .flatMap((section) => ParseBlogFaqs(section.data.faqs as string)),
  );

// The CMS lets editors write the post's JSON-LD; use it as-is when present, otherwise generate BlogPosting + breadcrumbs.
// Either way breadcrumbs and an FAQ block's FAQPage are added, unless the CMS JSON-LD already has them.
export const generateBlogPostSchemas = (post: BlogPostData): JsonLd[] => {
  const cmsSchema = post.seo.schema?.data;
  const path = `/blog/${post.slug}`;
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.listing.title, path },
  ]);

  if (cmsSchema && Object.keys(cmsSchema).length) {
    const cmsSchemaText = JSON.stringify(cmsSchema);

    return compactSchemas([
      cmsSchema,
      cmsSchemaText.includes('"BreadcrumbList"') ? null : breadcrumbSchema,
      cmsSchemaText.includes('"FAQPage"') ? null : generateBlogFaqSchema(post),
    ]);
  }

  return compactSchemas([
    post.publishedAt
      ? generateArticleSchema({
          title: post.listing.title,
          description: post.listing.description,
          path,
          authorName: post.listing.authorName,
          publishedAt: post.publishedAt,
          image: post.listing.image.url,
        })
      : null,
    breadcrumbSchema,
    generateBlogFaqSchema(post),
  ]);
};

export const compactSchemas = (schemas: Array<JsonLd | null | undefined>) => schemas.filter(Boolean) as JsonLd[];

export const generateSoftwareApplicationSchema = ({
  id,
  name,
  alternateName,
  description,
  url,
  applicationCategory = "BusinessApplication",
  operatingSystem = "Cloud-based (SaaS)",
  featureList,
  inLanguage,
}: {
  id: string;
  name: string;
  alternateName?: string;
  description: string;
  url: string;
  applicationCategory?: string;
  operatingSystem?: string;
  featureList?: string[];
  inLanguage?: string[];
}): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": id,
  name,
  ...(alternateName ? { alternateName } : {}),
  description,
  url,
  applicationCategory,
  operatingSystem,
  ...(inLanguage ? { inLanguage } : {}),
  // No `offers`: Sky has no public price, and an Offer with price "0" is shown by Google as "Free"
  creator: {
    "@id": ORGANIZATION_ID,
  },
  ...(featureList?.length ? { featureList } : {}),
});

export const generatePersonSchema = ({
  id,
  name,
  jobTitle,
  description,
  path,
  image,
  homeLocation,
  knowsAbout,
  sameAs,
}: {
  id: string;
  name: string;
  jobTitle: string;
  description: string;
  path: string;
  image: string;
  homeLocation: string;
  knowsAbout: string[];
  sameAs: string[];
}): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": id,
  name,
  jobTitle,
  worksFor: {
    "@id": ORGANIZATION_ID,
  },
  url: absoluteSchemaUrl(path),
  image: absoluteSchemaUrl(image),
  description,
  homeLocation: {
    "@type": "Place",
    name: homeLocation,
  },
  knowsAbout,
  sameAs,
});
