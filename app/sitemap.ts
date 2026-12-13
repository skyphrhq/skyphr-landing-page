import { EXTRA_PAGE_LINKS_DATA, NAVBAR_LINKS_DATA } from "@/app/content/pageContent/navbar.data";
import { GET_SORTED_BLOG_POSTS } from "@/app/content/pageContent/pageData/blog";
import { CASE_STUDY_PAGE_DATA_BY_SLUG } from "@/app/content/pageContent/pageData/portfolio";
import { SITE_BASE_URL } from "@/app/utils/constants/common.constant";
import type { NavbarLinksInterface } from "@/app/utils/interface/data.interface";
import type { MetadataRoute } from "next";

const siteUrl = SITE_BASE_URL;

const createSiteMapEntry = (page: NavbarLinksInterface): MetadataRoute.Sitemap[number] => {
  return {
    url: `${siteUrl}${page.href === "/" ? "" : page.href}`,
    lastModified: new Date(),
    changeFrequency: page.href.startsWith("/hire") ? "weekly" : "monthly",
    priority: page.priority,
  };
};

const generateSiteMapEntries = (page: NavbarLinksInterface): MetadataRoute.Sitemap => {
  const entries: MetadataRoute.Sitemap = [];

  // External links (e.g. SkyLens on its own subdomain) don't belong in this site's sitemap
  if (page.isLink && page.href.startsWith("/")) {
    entries.push(createSiteMapEntry(page));
  }

  return [...entries, ...page.dropDown.flatMap((subPage) => generateSiteMapEntries(subPage))];
};

// One entry per post saved by the CMS in data/blogs/, dated by its publish date
const BLOG_POST_SITEMAP_PAGES: MetadataRoute.Sitemap = GET_SORTED_BLOG_POSTS().map((post) => ({
  url: `${siteUrl}/blog/${post.slug}`,
  lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date(),
  changeFrequency: "monthly",
  priority: 0.6,
}));

// One entry per case study registered in pageData/portfolio/index.ts
const CASE_STUDY_SITEMAP_PAGES: MetadataRoute.Sitemap = Object.keys(CASE_STUDY_PAGE_DATA_BY_SLUG).map((slug) => ({
  url: `${siteUrl}/portfolio/${slug}`,
  lastModified: new Date(),
  changeFrequency: "monthly",
  priority: 0.7,
}));

// /services and /hire are dropdown triggers in the navbar (isLink: false), so the navbar walk above skips them,
// but both are indexable hub pages linking to every /services/<slug> and /hire/<slug> page
const HUB_SITEMAP_PAGES: MetadataRoute.Sitemap = ["/services", "/hire"].map((href) => ({
  url: `${siteUrl}${href}`,
  lastModified: new Date(),
  changeFrequency: "weekly",
  priority: 0.8,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = [
    ...NAVBAR_LINKS_DATA.flatMap((page) => generateSiteMapEntries(page)),
    ...HUB_SITEMAP_PAGES,
    ...EXTRA_PAGE_LINKS_DATA.flatMap((page) => generateSiteMapEntries(page)),
    ...CASE_STUDY_SITEMAP_PAGES,
    ...BLOG_POST_SITEMAP_PAGES,
  ];

  // The same page can sit in several navbar menus (e.g. /ai-voice-agent); list each URL once
  const seenUrls = new Set<string>();
  return entries.filter((entry) => !seenUrls.has(entry.url) && Boolean(seenUrls.add(entry.url)));
}
