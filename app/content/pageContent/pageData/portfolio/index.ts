import { ONLINE_YOGA_COURSE_PLATFORM_CASE_STUDY_PAGE_DATA } from "@/app/content/pageContent/pageData/portfolio/online-yoga-course-platform.data";
import { CaseStudyPageDataInterface } from "@/app/utils/interface/data.interface";

// URL slug (/portfolio/<slug>) → case study data. A new case study is one data file + one line here
export const CASE_STUDY_PAGE_DATA_BY_SLUG: Record<string, CaseStudyPageDataInterface> = {
  "online-yoga-course-platform": ONLINE_YOGA_COURSE_PLATFORM_CASE_STUDY_PAGE_DATA,
};

export function getCaseStudyPageData(slug: string) {
  return CASE_STUDY_PAGE_DATA_BY_SLUG[slug];
}
