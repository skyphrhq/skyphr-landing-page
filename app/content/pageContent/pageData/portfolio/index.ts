import { AI_EVENT_PHOTO_MATCHING_PLATFORM_CASE_STUDY_PAGE_DATA } from "@/app/content/pageContent/pageData/portfolio/ai-event-photo-matching-platform.data";
import { HEALTHCARE_DOCTOR_APPOINTMENT_BOOKING_APP_CASE_STUDY_PAGE_DATA } from "@/app/content/pageContent/pageData/portfolio/healthcare-doctor-appointment-booking-app.data";
import { ONLINE_YOGA_COURSE_PLATFORM_CASE_STUDY_PAGE_DATA } from "@/app/content/pageContent/pageData/portfolio/online-yoga-course-platform.data";
import { SKY_AI_VOICE_CALLING_AGENT_CASE_STUDY_PAGE_DATA } from "@/app/content/pageContent/pageData/portfolio/sky-ai-voice-calling-agent.data";
import { SS_CONSULTANTS_UK_CMS_WEBSITE_CASE_STUDY_PAGE_DATA } from "@/app/content/pageContent/pageData/portfolio/ss-consultants-uk-cms-website.data";
import { CaseStudyPageDataInterface } from "@/app/utils/interface/data.interface";

// URL slug (/portfolio/<slug>) → case study data. A new case study is one data file + one line here
export const CASE_STUDY_PAGE_DATA_BY_SLUG: Record<string, CaseStudyPageDataInterface> = {
  "online-yoga-course-platform": ONLINE_YOGA_COURSE_PLATFORM_CASE_STUDY_PAGE_DATA,
  "ss-consultants-uk-cms-website": SS_CONSULTANTS_UK_CMS_WEBSITE_CASE_STUDY_PAGE_DATA,
  "sky-ai-voice-calling-agent": SKY_AI_VOICE_CALLING_AGENT_CASE_STUDY_PAGE_DATA,
  "ai-event-photo-matching-platform": AI_EVENT_PHOTO_MATCHING_PLATFORM_CASE_STUDY_PAGE_DATA,
  "healthcare-doctor-appointment-booking-app": HEALTHCARE_DOCTOR_APPOINTMENT_BOOKING_APP_CASE_STUDY_PAGE_DATA,
};

export function getCaseStudyPageData(slug: string) {
  return CASE_STUDY_PAGE_DATA_BY_SLUG[slug];
}
