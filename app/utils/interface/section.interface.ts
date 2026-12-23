import type {
  BlogListingSection,
  BlogPostData,
  CaseStudyArchitectureSection,
  CaseStudyCardSection,
  CaseStudyHeroSection,
  CaseStudyResultsSection,
  CaseStudyScreenShowcaseSection,
  FaqPageListingSection,
  PortfolioHeroSection,
  PortfolioListingSection,
  PortfolioProjectCard,
  SkyAiBuiltBySection,
  SkyAiChallengesSection,
  SkyAiHeroSection,
  SkyAiProcessSection,
  SkyAiSecuritySection,
  SkyAiServicesSection,
  SkyVoiceAfterCallSection,
  SkyVoiceCallFlowSection,
  SkyVoiceDemoVideoSection,
  SkyVoiceHeroSection,
  SkyVoiceHoursSection,
  SkyVoiceTransferSection,
  SkyVoiceTrustSection,
  SkyVoiceWhoForSection,
} from "@/app/utils/interface/data.interface";
import type {
  AboutSection,
  ContactUsSectionInterface,
  DeliveryApproachSectionData,
  DevelopmentProcessSectionData,
  FAQSection,
  FeaturedWorkDataInterface,
  FeaturesIncludeSectionData,
  HeroSection,
  IndustriesServeSectionData,
  LatestCaseStudiesSection,
  OurApproachInterface,
  OurInsightsSection,
  OurProductsSection,
  OurTeamSectionInterface as OurTeamSectionDataInterface,
  OurValuesInterface,
  ProcessSection,
  ReadyToScaleSectionDataInterface,
  ServicesSection,
  TechnologyStackSectionData,
  TestimonialSection,
  UseCaseSectionData,
  WhatWeBuildSectionData,
  WhyChooseSectionData,
} from "@/app/utils/interface/page.interface";

export interface HeroSectionElementInterface {
  data: HeroSection;
  classNames?: string;
}

export interface AboutSectionElementInterface {
  data: AboutSection;
  classNames?: string;
}

export interface OurServiceSectionInterface {
  data: ServicesSection;
  classNames?: string;
}

export interface OurProcessSectionInterface {
  data: ProcessSection;
  classNames?: string;
}

export interface ClientTestimonialSectionInterface {
  data: TestimonialSection;
  classNames?: string;
}

export interface FrequentlyAskedQuestionsInterface {
  data: FAQSection;
  classNames?: string;
}

export interface OurInsightsSectionInterface {
  data: OurInsightsSection;
  posts: BlogPostData[];
  classNames?: string;
}

export interface LatestCaseStudiesSectionInterface {
  data: LatestCaseStudiesSection;
  projects: PortfolioProjectCard[];
  classNames?: string;
}

export interface AboutUsHeroSectionInterface {
  data: HeroSection;
  classNames?: string;
}

export interface ReadyToScaleSectionInterface {
  data: ReadyToScaleSectionDataInterface;
  classNames?: string;
  // COMPACT keeps the heading below the page's <h1> (blog posts); DEFAULT is the large display size
  headingSize?: "DEFAULT" | "COMPACT";
}

export interface FeaturedWorksSectionInterface {
  data: FeaturedWorkDataInterface;
  classNames?: string;
  showShadow?: boolean;
}

export interface OurValuesSectionInterface {
  data: OurValuesInterface;
  classNames?: string;
}

export interface ContactHeroSectionInterface {
  data: HeroSection;
  onStartProjectClick: () => void;
  classNames?: string;
}

export interface ServicesSectionHeroInterface {
  data: HeroSection;
  classNames?: string;
}

export interface OurApproachSectionInterface {
  data: OurApproachInterface;
  classNames?: string;
}

export interface ContactUsSectionDataInterface {
  data: ContactUsSectionInterface;
  classNames?: string;
  // COMPACT keeps the heading below the page's <h1> (blog posts); DEFAULT is the large display size
  headingSize?: "DEFAULT" | "COMPACT";
}

export interface OurTeamSectionInterface {
  data: OurTeamSectionDataInterface;
  classNames?: string;
}

export interface DevelopmentProcessSectionInterface {
  data: DevelopmentProcessSectionData;
  classNames?: string;
}

export interface FeaturesIncludeSectionProps {
  data: FeaturesIncludeSectionData;
  classNames?: string;
}

export interface WhatWeBuildSectionProps {
  data: WhatWeBuildSectionData;
  classNames?: string;
}

export interface UseCaseSectionProps {
  data: UseCaseSectionData;
  classNames?: string;
}

export interface IndustriesServeSectionInterface {
  data: IndustriesServeSectionData;
  classNames?: string;
}

export interface DeliveryApproachSectionInterface {
  data: DeliveryApproachSectionData;
  classNames?: string;
}

export interface TechnologyStackSectionProps {
  data: TechnologyStackSectionData;
  classNames?: string;
}

export interface WhyChooseSectionProps {
  data: WhyChooseSectionData;
  classNames?: string;
}

export interface SkyAiHeroSectionInterface {
  data: SkyAiHeroSection;
  classNames?: string;
}

export interface SkyAiServicesSectionInterface {
  data: SkyAiServicesSection;
  classNames?: string;
}

export interface SkyAiChallengesSectionInterface {
  data: SkyAiChallengesSection;
  classNames?: string;
}

export interface SkyAiBuiltBySectionInterface {
  data: SkyAiBuiltBySection;
  classNames?: string;
}

export interface SkyAiProcessSectionInterface {
  data: SkyAiProcessSection;
  classNames?: string;
}

export interface SkyAiSecuritySectionInterface {
  data: SkyAiSecuritySection;
  classNames?: string;
}

export interface SkyVoiceHeroSectionInterface {
  data: SkyVoiceHeroSection;
  classNames?: string;
}

export interface SkyVoiceDemoVideoSectionInterface {
  data: SkyVoiceDemoVideoSection;
  classNames?: string;
}

export interface SkyVoiceCallFlowSectionInterface {
  data: SkyVoiceCallFlowSection;
  classNames?: string;
}

export interface SkyVoiceWhoForSectionInterface {
  data: SkyVoiceWhoForSection;
  classNames?: string;
}

export interface SkyVoiceAfterCallSectionInterface {
  data: SkyVoiceAfterCallSection;
  classNames?: string;
}

export interface SkyVoiceTransferSectionInterface {
  data: SkyVoiceTransferSection;
  classNames?: string;
}

export interface SkyVoiceHoursSectionInterface {
  data: SkyVoiceHoursSection;
  classNames?: string;
}

export interface SkyVoiceTrustSectionInterface {
  data: SkyVoiceTrustSection;
  classNames?: string;
}

export interface BlogListingSectionInterface {
  data: BlogListingSection;
  posts: BlogPostData[];
  classNames?: string;
}

export interface BlogArticleScreenInterface {
  data: BlogPostData;
  classNames?: string;
}

export interface CaseStudyHeroSectionInterface {
  data: CaseStudyHeroSection;
  classNames?: string;
}

// Layout is chosen by the page, not the data: 3 or 4 cards per row, white or grey band
export interface CaseStudyCardGridSectionInterface {
  data: CaseStudyCardSection;
  columns?: 2 | 3 | 4 | 5 | 6;
  tone?: "WHITE" | "GREY";
  // PLAIN: text card; ICON_LIGHT / ICON_DARK: numbered card with the card's icon tile
  cardStyle?: "PLAIN" | "ICON_LIGHT" | "ICON_DARK";
  classNames?: string;
}

export interface CaseStudyScreenShowcaseSectionInterface {
  data: CaseStudyScreenShowcaseSection;
  tone?: "WHITE" | "GREY";
  classNames?: string;
}

export interface CaseStudyArchitectureSectionInterface {
  data: CaseStudyArchitectureSection;
  tone?: "WHITE" | "GREY";
  classNames?: string;
}

export interface CaseStudyResultsSectionInterface {
  data: CaseStudyResultsSection;
  tone?: "WHITE" | "GREY";
  classNames?: string;
}

export interface CaseStudyTimelineSectionInterface {
  data: CaseStudyCardSection;
  tone?: "WHITE" | "GREY";
  classNames?: string;
}

export interface CaseStudyImpactSectionInterface {
  data: CaseStudyCardSection;
  tone?: "WHITE" | "GREY";
  classNames?: string;
}

export interface OurProductsSectionInterface {
  data: OurProductsSection;
  classNames?: string;
}

export interface PortfolioHeroSectionInterface {
  data: PortfolioHeroSection;
  classNames?: string;
}

export interface PortfolioListingSectionInterface {
  data: PortfolioListingSection;
  classNames?: string;
}

export interface FaqHeroSectionInterface {
  data: HeroSection;
  classNames?: string;
}

export interface FaqListingSectionInterface {
  data: FaqPageListingSection;
  classNames?: string;
}
