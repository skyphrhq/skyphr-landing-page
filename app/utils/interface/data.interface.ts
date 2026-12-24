import {
  CommonPageDataInterface,
  ContactUsSectionInterface,
  CTA,
  DevelopmentProcessStep,
  FAQSection,
  HeroSection,
  ImageOptionsInterface,
  ReadyToScaleSectionDataInterface,
  SectionHeader,
  TextChunk,
  VideoOptionsInterface,
} from "@/app/utils/interface/page.interface";
import type { CMSImageData } from "@/types/type";
import type { Metadata } from "next";
import { StaticImageData } from "next/image";
import type { IconType } from "react-icons";

// Promo card shown beside the link columns of a mega panel (never in a compact dropdown)
export interface NavFeaturedCard {
  title: string;
  subtitle: string;
  cta: {
    label: string;
    href: string;
    target?: "_blank" | "_self";
  };
}

export interface NavbarLinksInterface {
  id: string;
  label: string;
  // One short line shown under the label in a dropdown
  description?: string;
  href: string;
  priority: number;
  type: "button" | "link" | "listing"; // The "Listing" will be only visible in the sitemap.xml and not in the navbar
  isLink?: boolean;
  dropDown: NavbarLinksInterface[];
  target?: "_blank" | "_self";
  featured?: NavFeaturedCard;
  // Mega panel category only: CARDS shows its links as product cards (NavProductCard) instead of a link list
  panelLayout?: "LINKS" | "CARDS";
  // Shown on the link's product card when its category uses panelLayout: "CARDS"
  icon?: IconType;
  // Product logo on its card, shown instead of `icon` when set (e.g. the Sky app logo)
  logo?: StaticImageData;
  // Product card preview: NIGHT = live Sky call (navSkyPreview), INDIGO = SkyLens audit (navSkyLensPreview)
  cardTheme?: "NIGHT" | "INDIGO";
}

// ===============================
// BLOG
// ===============================
// A blog post as the blog CMS saves it in data/blogs/<slug>.json (the file is the source of truth).
// Image `url`s are rewritten from "./public/..." file paths to site URLs when the file is read.
export interface BlogCmsSeo {
  title: string;
  description: string;
  keywords?: string[];
  canonicalUrl?: string;
  // Meta robots string, e.g. "index, follow"
  robots?: string;
  openGraph?: {
    title?: string;
    description?: string;
    image?: CMSImageData;
    type?: "article" | "website";
  };
  twitter?: {
    card?: "summary" | "summary_large_image";
    title?: string;
    description?: string;
    image?: CMSImageData;
  };
  // Ready-made JSON-LD written in the CMS; empty `data` falls back to the generated schema
  schema?: {
    type?: string;
    data?: Record<string, unknown>;
  };
}

export interface BlogCmsListing {
  title: string;
  description: string;
  image: CMSImageData;
  authorName: string;
  // ISO date; may be empty, then the BlogPosting datePublished from seo.schema is used
  date: string;
  isFeatured: boolean;
}

// `type` is the section `name` from skyphr-cms-config/blog.config.json, `data` the block's props
export interface BlogCmsSection {
  type: string;
  data: Record<string, unknown>;
}

export interface BlogCmsPost {
  seo: BlogCmsSeo;
  listing: BlogCmsListing;
  sections: BlogCmsSection[];
}

export interface BlogPostData extends BlogCmsPost {
  // File name without .json
  slug: string;
  // Resolved publish date (listing.date, else the schema's datePublished, else the Blog Hero publishedAt), "" if none is set
  publishedAt: string;
}

export interface BlogListingSection {
  header: SectionHeader;
  // External publication link under the header (Skyphr Insights on Medium); opens in a new tab
  publicationLink?: { label: string; href: string };
  readMoreLabel: string;
  featuredLabel: string;
  emptyStateLabel: string;
}

export interface BlogListingPageDataInterface {
  metadata: Metadata;
  listing: BlogListingSection;
}

export interface FeaturedWorkInterface {
  id: string;
  imagePath: StaticImageData;
  alt: string;
}

export interface ServiceDataInterface {
  id: string;
  title: string;
  category: string;
  description: string;
  bgGradient: string;
}

export interface OurServiceCardDataArrayInterface {
  title: string;
  description: string;
  className?: string;
  imageOptions: ImageOptionsInterface;
  // Service pages shown as pills, taken from the matching group in the navbar
  services: NavbarLinksInterface[];
  style: {
    baseColor: string;
    darkColor: string;
  };
}

export interface FaqCommonCardData {
  question: string;
  answer: React.ReactNode;
}

export interface HireHeroSection extends HeroSection {
  highlights: string[];
}

export interface HirePageDataInterface extends Omit<CommonPageDataInterface, "hero" | "services"> {
  hero: HireHeroSection;
}

export interface SkyAiHeroTag {
  label: string;
  icon: React.ReactNode;
}

export interface SkyAiHeroSection extends HeroSection {
  wordmark: {
    text: string;
    highlightedText: string;
  };
  exploreLink?: {
    label: string;
    href: string;
  };
  tags?: SkyAiHeroTag[];
}

export interface SkyAiSubNavChild {
  label: string;
  href: string;
  icon?: React.ReactNode;
  description?: string;
}

export interface SkyAiSubNavItem {
  label: string;
  // Ignored when `children` is set: the item becomes a dropdown trigger instead of a link
  href: string;
  icon: React.ReactNode;
  trailingIcon: "chevron" | "arrow";
  children?: SkyAiSubNavChild[];
}

export interface SkyAiTechLogo {
  name: string;
  icon?: React.ReactNode;
  // Wordmark-only brands (e.g. Anthropic) and per-logo sizing tweaks
  labelClassName?: string;
  iconClassName?: string;
}

export interface SkyAiTechStrip {
  label: string[];
  logos: SkyAiTechLogo[];
}

export interface SkyAiServiceCard {
  id?: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  points: string[];
  link: {
    label: string;
    href: string;
  };
}

export interface SkyAiServicesSection {
  id?: string;
  badge: string;
  header: SectionHeader;
  cards: SkyAiServiceCard[];
  // Closing card at the end of the grid
  ctaCard?: {
    title: string;
    description: string;
    cta: Pick<CTA, "label" | "target" | "rel"> & { href: string };
  };
}

export interface SkyAiChallengeCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  imageOptions: {
    imagePath: StaticImageData;
    width: number;
    height: number;
    alt: string;
  };
}

export interface SkyAiChallengesSection {
  id?: string;
  badge: string;
  header: SectionHeader;
  cards: SkyAiChallengeCard[];
  ctaCard?: {
    title: string;
    description: string;
    cta: { label: string; href: string; target?: string; rel?: string };
  };
}

export interface SkyAiBuiltByStat {
  value: string;
  label: string;
}

export interface SkyAiBuiltByStackChip {
  label: string;
  icon: React.ReactNode;
}

export interface SkyAiSkyAgentCard {
  status?: string;
  title: string;
  description: string;
  stats: SkyAiBuiltByStat[];
  stack: SkyAiBuiltByStackChip[];
  imageOptions: {
    imagePath: StaticImageData;
    width: number;
    height: number;
    alt: string;
  };
  pageLink?: { label: string; href: string };
  // Secondary button next to `pageLink`, e.g. the "Try Sky" call link
  callCta?: CTA;
}

export interface SkyAiLensIssue {
  label: string;
  severity: "high" | "medium";
}

export interface SkyAiLensCard {
  status: string;
  title: string;
  description: string;
  cta: { label: string; href: string; target?: string; rel?: string };
  score: number;
  scoreLabel: string;
  issues: SkyAiLensIssue[];
}

export interface SkyAiBuiltBySection {
  id?: string;
  badge: string;
  header: SectionHeader;
  skyCard: SkyAiSkyAgentCard;
  lensCard: SkyAiLensCard;
  ctaCard: NonNullable<SkyAiServicesSection["ctaCard"]>;
}

export interface SkyAiProcessStep {
  title: string;
  description: string;
  // deliverables: string[];
}

export interface SkyAiProcessPrinciple {
  label: string;
  icon: React.ReactNode;
}

export interface SkyAiProcessSection {
  id?: string;
  badge: string;
  header: SectionHeader;
  steps: SkyAiProcessStep[];
  deliverablesLabel: string;
  principles: {
    label: string;
    items: SkyAiProcessPrinciple[];
  };
}

export interface SkyAiSecurityCard extends DevelopmentProcessStep {
  icon: React.ReactNode;
}

export interface SkyAiSecuritySection {
  id?: string;
  badge: { label: string; icon: React.ReactNode };
  header: SectionHeader;
  cards: SkyAiSecurityCard[];
}

export interface SkyAiPageDataInterface extends Omit<CommonPageDataInterface, "hero" | "services"> {
  hero: SkyAiHeroSection;
  subNav?: SkyAiSubNavItem[];
  techStrip?: SkyAiTechStrip;
  services?: SkyAiServicesSection;
  challenges?: SkyAiChallengesSection;
  builtBy?: SkyAiBuiltBySection;
  buildProcess?: SkyAiProcessSection;
  security?: SkyAiSecuritySection;
}

// ===============================
// SKY AI VOICE AGENT PAGE (/ai-voice-agent)
// ===============================
export type SkyVoiceSpeaker = "caller" | "sky";

export interface SkyVoiceScriptLine {
  speaker: SkyVoiceSpeaker;
  text: string;
}

export interface SkyVoiceParticipant {
  name: string;
  role: string;
}

export interface SkyVoiceBookedItem {
  label: string;
  icon: React.ReactNode;
}

export interface SkyVoiceCallConsoleData {
  caller: SkyVoiceParticipant;
  sky: SkyVoiceParticipant & { initial: string };
  statusLabels: { idle: string; live: string; ended: string };
  activityLabels: { speaking: string; listening: string };
  controlLabels: {
    start: string;
    end: string;
    replay: string;
    startAria: string;
    endAria: string;
    replayAria: string;
  };
  transcript: { title: string; emptyText: string };
  languages: SkyVoiceLanguages;
}

// One demo call in one language. Every language has the same lines, in the same order
export interface SkyVoiceLanguage {
  // BCP 47 code: used in the URL (?lang=hi) and as the `lang` attribute
  code: string;
  // Language name in its own script
  label: string;
  note: string;
  booked: { title: string; detail: string; items: SkyVoiceBookedItem[] };
  script: SkyVoiceScriptLine[];
}

export interface SkyVoiceLanguages {
  label: string;
  queryParam: string;
  defaultCode: string;
  moreLanguagesCount: number;
  demoLink: { label: string; href: string; target?: string; rel?: string };
  options: SkyVoiceLanguage[];
}

export interface SkyVoiceHeroSection extends HeroSection {
  id?: string;
  chip?: string;
  console: SkyVoiceCallConsoleData;
  stackNote?: string;
  // Short proof points under the CTAs ("Answers 24/7", ...)
  highlights?: string[];
}

// Home "Our Products" card for Sky: copy, CTAs and the call snippet are taken from AI_VOICE_AGENT_PAGE_DATA,
// so the card never drifts from the /ai-voice-agent page
export interface SkyVoiceSpotlight {
  title: TextChunk[][];
  description: string;
  // Book a demo (primary) + call Sky (tel:)
  ctas: CTA[];
  pageLink: { label: string; href: string };
  liveLabel: string;
  sky: SkyVoiceParticipant;
  caller: SkyVoiceParticipant;
  // Replayed on a loop: each line appears in turn (Sky "types" first), then the booked ticket
  script: SkyVoiceScriptLine[];
  booked: SkyVoiceLanguage["booked"];
}

// "What happens in 90 seconds": one call, split into timed steps, each with its own stage visual
export interface SkyVoiceCallFlowStep {
  time: string;
  title: string;
  description: string;
}

export interface SkyVoiceCallFlowMessage extends SkyVoiceScriptLine {
  name: string;
}

export interface SkyVoiceCallFlowDetail {
  label: string;
  value: string;
}

export interface SkyVoiceCallFlowRecordItem extends SkyVoiceCallFlowDetail {
  icon: React.ReactNode;
}

export interface SkyVoiceCallFlowStages {
  ring: { title: string; number: string; status: string };
  greet: { message: SkyVoiceCallFlowMessage; profileTitle: string; profile: SkyVoiceCallFlowDetail[] };
  understand: { message: SkyVoiceCallFlowMessage; detailsTitle: string; details: SkyVoiceCallFlowDetail[] };
  book: {
    calendarTitle: string;
    days: string[];
    times: string[];
    // Slot ids are `${day}-${time}`, e.g. "Thu-4:30"
    busySlots: string[];
    bookedSlot: string;
    message: SkyVoiceCallFlowMessage;
    status: string;
  };
  save: {
    lead: { name: string; company: string; tag: string };
    summary: string;
    items: SkyVoiceCallFlowRecordItem[];
  };
}

export interface SkyVoiceCallFlowSection {
  id?: string;
  header: SectionHeader;
  steps: SkyVoiceCallFlowStep[];
  stages: SkyVoiceCallFlowStages;
}

// "Who it's for": one entry per industry, shown as a tab (desktop) or an accordion row (mobile)
export interface SkyVoiceIndustry {
  id: string;
  icon: React.ReactNode;
  name: string;
  who: string;
  problem: string;
  handles: string[];
  // Optional important line shown in red right after the "handles" list
  important?: string;
  greeting: string;
  books: string;
  // Shown under the detail, e.g. for the industry Skyphr itself is in
  note?: string;
}

export interface SkyVoiceWhoForSection {
  id?: string;
  header: SectionHeader;
  labels: {
    tablist: string;
    books: string;
    problem: string;
    handles: string;
    answers: string;
    sky: string;
  };
  industries: SkyVoiceIndustry[];
  cta: { title: string; description: string; button: CTA };
}

// Card used by "After the call" and "Trust and control": icon, title, paragraph, then a bottom block
export interface SkyVoiceInfoCardData {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface SkyVoiceAfterCallCard extends SkyVoiceInfoCardData {
  points: string[];
}

// One saved call as your team sees it: summary (pending → ready), outcome, lead fields and the transcript
export type SkyVoiceCallOutcomeId = "BOOKED" | "LEAD" | "ENQUIRY" | "DROPPED" | "SILENT";

export interface SkyVoiceCallOutcome {
  id: SkyVoiceCallOutcomeId;
  label: string;
  description: string;
}

export interface SkyVoiceCallRecordLine {
  time: string;
  speaker: SkyVoiceSpeaker;
  name: string;
  text: string;
}

export interface SkyVoiceCallRecord {
  title: string;
  caller: { name: string; detail: string };
  meta: string;
  outcome: { label: string; id: SkyVoiceCallOutcomeId };
  summary: { label: string; pendingLabel: string; readyLabel: string; text: string };
  leadTitle: string;
  lead: SkyVoiceCallFlowDetail[];
  transcriptTitle: string;
  transcript: SkyVoiceCallRecordLine[];
}

export interface SkyVoiceAfterCallSection {
  id?: string;
  header: SectionHeader;
  cards: SkyVoiceAfterCallCard[];
  record?: SkyVoiceCallRecord;
  outcomesTitle?: string;
  outcomes?: SkyVoiceCallOutcome[];
}

// Icon + title + one line, used in the transfer and hours sections
export interface SkyVoiceFeaturePoint {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// "Hands off to your team": human transfer, contacts rung in priority order with fallback
export type SkyVoiceTransferAttempt = "BUSY" | "NO_ANSWER" | "SKIPPED" | "CONNECTED";

export interface SkyVoiceTransferContact {
  name: string;
  role: string;
  // 1 rings first
  priority: number;
  // What happens to this contact in the demo call
  attempt: SkyVoiceTransferAttempt;
  attemptLabel: string;
  hours?: string;
}

export interface SkyVoiceTransferSection {
  id?: string;
  header: SectionHeader;
  points: SkyVoiceFeaturePoint[];
  demo: {
    title: string;
    request: { speaker: SkyVoiceSpeaker; name: string; text: string };
    priorityLabel: string;
    ringingLabel: string;
    contacts: SkyVoiceTransferContact[];
    reportTitle: string;
    report: SkyVoiceCallFlowDetail[];
  };
}

// "Transfer hours": team hours + one contact's hours, combined into when that contact can take a transfer
// Times are "HH:MM" (24h); a day with no ranges is closed. Overnight windows are already split across the two days
export interface SkyVoiceHoursDay {
  day: string;
  team: [string, string][];
  contact: [string, string][];
  // Small note on the row, e.g. "Split shift" or "Overnight, continues Sat"
  note?: string;
}

export interface SkyVoiceHoursSection {
  id?: string;
  header: SectionHeader;
  points: SkyVoiceFeaturePoint[];
  schedule: {
    title: string;
    timezone: string;
    legend: { team: string; contact: string; effective: string };
    closedLabel: string;
    days: SkyVoiceHoursDay[];
    // Shown under the grid: what happens to a contact outside their hours
    footnote: string;
  };
}

export interface SkyVoiceTrustPrinciple extends SkyVoiceInfoCardData {
  practice: string;
}

export interface SkyVoiceTrustSection {
  id?: string;
  header: SectionHeader;
  practiceLabel: string;
  principles: SkyVoiceTrustPrinciple[];
}

// Product video right after the /ai-voice-agent hero: a card that grows to fill the screen on scroll (1200px and up)
export interface SkyVoiceDemoVideoSection {
  id?: string;
  // Leave out until the file is in public/videos/: the card then shows only its gradient
  video?: VideoOptionsInterface;
  // Screen-reader / tooltip text of the pause-play button
  pauseLabel: string;
  playLabel: string;
}

export interface AiVoiceAgentPageDataInterface extends Omit<CommonPageDataInterface, "hero"> {
  hero: SkyVoiceHeroSection;
  demoVideo?: SkyVoiceDemoVideoSection;
  callFlow?: SkyVoiceCallFlowSection;
  whoFor?: SkyVoiceWhoForSection;
  transfer?: SkyVoiceTransferSection;
  hours?: SkyVoiceHoursSection;
  afterCall?: SkyVoiceAfterCallSection;
  trust?: SkyVoiceTrustSection;
}

// Cookie consent banner + preferences panel copy (app/content/pageContent/cookieConsent.data.ts)
export type CookieConsentCategoryId = "functional" | "analytics" | "marketing";

export interface CookieConsentCategory {
  id: CookieConsentCategoryId;
  title: string;
  description: string;
  providers: string;
}

export interface CookieConsentDataInterface {
  title: string;
  description: string;
  policyLink: { label: string; href: string };
  acceptAllLabel: string;
  rejectAllLabel: string;
  customiseLabel: string;
  saveLabel: string;
  closeLabel: string;
  preferencesTitle: string;
  preferencesDescription: string;
  providersLabel: string;
  necessary: { title: string; description: string; providers: string; alwaysOnLabel: string };
  categories: CookieConsentCategory[];
  footerLinkLabel: string;
}

// Short DPDP notice shown under the contact form's submit button
export interface ContactFormPrivacyNoticeDataInterface {
  text: string;
  linkLabel: string;
  href: string;
  suffix: string;
}

// ===============================
// CASE STUDY (/portfolio/<slug>)
// ===============================
export interface CaseStudyHeroSection {
  // Rows of the <h1>; `variant: "brand"` colours a word brand blue ("Students")
  header: SectionHeader;
  // Wide product shot under the title; the section renders without it
  heroImage?: ImageOptionsInterface;
  // "Project info" card on the right of the title (Client, Industry, Services...); hidden when empty
  projectInfo?: CaseStudyProjectInfo;
}

export interface CaseStudyProjectInfoItem {
  label: string;
  value: string;
}

export interface CaseStudyProjectInfo {
  title: string;
  items: CaseStudyProjectInfoItem[];
}

export interface CaseStudyCard {
  title: string;
  description: string;
  // Brand-blue card, e.g. the last step of "How It Fits Together"
  isHighlighted?: boolean;
  // Icon tile on icon cards (security, technologies): createElement(LuShieldCheck) in the data file
  icon?: React.ReactNode;
}

// Heading + description + a grid of cards: The Brief, Where Students Were Getting Lost, Inside the Product
export interface CaseStudyCardSection {
  id: string;
  header: SectionHeader;
  cards: CaseStudyCard[];
}

export interface CaseStudyStack {
  title: string;
  items: string[];
}

// "How It Fits Together": the flow from content to student, then the stack it's built with
export interface CaseStudyArchitectureSection {
  id: string;
  header: SectionHeader;
  steps: CaseStudyCard[];
  stack: CaseStudyStack;
}

// Dark headline card of the results ("98" / "Mobile performance score")
export interface CaseStudyKeyResult {
  value: string;
  label: string;
}

export interface CaseStudyResultsSection {
  id: string;
  header: SectionHeader;
  // Shown first, as the dark card; leave it out until there's a real, measured number
  keyResult?: CaseStudyKeyResult;
  cards: CaseStudyCard[];
}

// One app screen of the "Inside the Product" showcase: copy on the left, the screenshot on the right
export interface CaseStudyScreen {
  // Screen name shown above the headline ("Welcome & Onboarding"); the number comes from the array index
  title: string;
  headline: string;
  description: string;
  // Portrait app screenshot; until it's added the card shows an empty phone frame
  image?: ImageOptionsInterface;
}

// "Inside the Product" for app case studies: one row per screen instead of the product card grid
export interface CaseStudyScreenShowcaseSection {
  id: string;
  header: SectionHeader;
  screens: CaseStudyScreen[];
}

export interface CaseStudyPageDataInterface {
  metadata: Metadata;
  hero: CaseStudyHeroSection;
  brief: CaseStudyCardSection;
  challenges: CaseStudyCardSection;
  // Inside the Product as a card grid; app case studies use `screens` instead
  product?: CaseStudyCardSection;
  // Inside the Product as app screens, text left / screenshot right
  screens?: CaseStudyScreenShowcaseSection;
  architecture: CaseStudyArchitectureSection;
  results: CaseStudyResultsSection;
  // Dark icon cards (Technical Engineering & Security)
  security?: CaseStudyCardSection;
  // Plain cards right after `security` (Engineering & Scalability)
  engineering?: CaseStudyCardSection;
  // Plain cards right after `engineering` (Architecture Decisions & Delivery Outcomes: verified decisions and trade-offs, no
  // unverified metrics)
  outcomes?: CaseStudyCardSection;
  // Use Cases & Industry Deployments: target workflows per industry (never named clients), rendered before impact
  useCases?: CaseStudyCardSection;
  // Numbered vertical timeline (Development Approach)
  approach?: CaseStudyCardSection;
  // Light icon cards (Technology & Development Expertise)
  technologies?: CaseStudyCardSection;
  // Bento grid, the first card is the large brand-blue one (Business Impact)
  impact?: CaseStudyCardSection;
  faq?: FAQSection;
  readyToScale?: ReadyToScaleSectionDataInterface;
  contactUs?: ContactUsSectionInterface;
}

// ===============================
// PORTFOLIO LISTING (/portfolio)
// ===============================
// One logo in the hero's tech slider; icon is createElement(Si…) in the data file
export interface PortfolioTechnology {
  name: string;
  icon: React.ReactNode;
}

export interface PortfolioTechSlider {
  // Screen-reader name of the slider (it has no visible heading)
  label: string;
  technologies: PortfolioTechnology[];
}

// Shared hero (title rows, description, CTAs) + the core tech slider under the CTAs
export interface PortfolioHeroSection extends HeroSection {
  techSlider: PortfolioTechSlider;
}

export interface PortfolioFilter {
  id: string;
  label: string;
}

export interface PortfolioProjectCard {
  // Case study URL slug (/portfolio/<slug>), as registered in pageData/portfolio/index.ts
  slug: string;
  title: string;
  // Label shown on the card, e.g. "AI & Machine Learning"
  category: string;
  // PortfolioFilter ids the project appears under; "All Projects" always shows it
  filterIds: string[];
  description: string;
  technologies: string[];
  image: ImageOptionsInterface;
}

export interface PortfolioListingSection {
  // Anchor the hero's "Explore Our Work" CTA scrolls to
  id: string;
  header: SectionHeader;
  allProjectsLabel: string;
  // Screen-reader name of the filter button group
  filtersLabel: string;
  // Filters with no matching project are not rendered
  filters: PortfolioFilter[];
  ctaLabel: string;
  projects: PortfolioProjectCard[];
}

export interface PortfolioPageDataInterface {
  metadata: Metadata;
  hero: PortfolioHeroSection;
  listing: PortfolioListingSection;
  readyToScale: ReadyToScaleSectionDataInterface;
  contactUs: ContactUsSectionInterface;
}

// ===============================
// FAQ PAGE (/faq)
// ===============================
// "View full service / product details →" under a category's questions
export interface FaqPageCategoryLink {
  label: string;
  href: string;
}

// One category: a filter tab, an <h2> and its questions. faqsItems are picked from faq.data.tsx with PickFaqItems
export interface FaqPageCategory {
  id: string;
  label: string;
  faqsItems: FaqCommonCardData[];
  link: FaqPageCategoryLink;
}

export interface FaqPageListingSection {
  id: string;
  // Visible label of the search input
  searchLabel: string;
  searchPlaceholder: string;
  // Screen-reader name of the filter tab group
  filtersLabel: string;
  allCategoriesLabel: string;
  // Live-region text; "{count}" is replaced with the number of questions shown
  resultsLabel: string;
  emptyState: {
    title: string;
    description: string;
    clearLabel: string;
  };
  categories: FaqPageCategory[];
}

export interface FaqPageDataInterface {
  metadata: Metadata;
  hero: HeroSection;
  listing: FaqPageListingSection;
  readyToScale: ReadyToScaleSectionDataInterface;
}

// Seasonal Christmas copy (app/content/pageContent/christmas.data.ts)
export interface ChristmasThemeData {
  footerNote: string;
  notFoundNote: string;
}
