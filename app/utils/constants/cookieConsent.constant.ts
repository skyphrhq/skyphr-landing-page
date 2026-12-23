import { CookieConsentChoices } from "@/app/utils/interface/common.interface";

// Google Tag Manager container. GA4, Microsoft Clarity and the Meta Pixel live inside it, so GTM is only
// loaded after the visitor allows analytics or marketing (DPDP Act 2023, Sec 6(1): consent BEFORE processing)
export const GTM_CONTAINER_ID = "GTM-NW7LWQVT";

// First-party, strictly necessary cookie that remembers the visitor's choice
export const COOKIE_CONSENT_COOKIE_NAME = "skyphr_consent";

// Bump when categories or vendors change, so every visitor is asked again
export const COOKIE_CONSENT_VERSION = 2;

// Ask again after 6 months
export const COOKIE_CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

// Fired on window after the saved choice changes (banner, footer link, another component)
export const COOKIE_CONSENT_CHANGE_EVENT = "skyphr:consent-change";

// Fired on window to reopen the preferences panel ("Cookie Preferences" in the footer)
export const OPEN_COOKIE_PREFERENCES_EVENT = "skyphr:open-cookie-preferences";

// Event pushed to the GTM dataLayer with the choices; use it as the trigger for the Clarity and Meta Pixel tags in GTM
export const GTM_CONSENT_UPDATE_EVENT = "skyphr_consent_update";

export const COOKIE_CONSENT_DEFAULT_CHOICES: CookieConsentChoices = {
  functional: false,
  analytics: false,
  marketing: false,
};

export const COOKIE_CONSENT_ALL_GRANTED: CookieConsentChoices = {
  functional: true,
  analytics: true,
  marketing: true,
};

// First-party cookies set on skyphr.com by GA4, Clarity and the Meta Pixel, deleted when consent is withdrawn.
// Third-party cookies (MUID / MR on bing.com, clarity.ms, fr on facebook.com) can't be removed from our domain; they stop
// being refreshed once the scripts no longer load.
export const TRACKING_COOKIE_PREFIXES = ["_ga", "_gid", "_gat", "_gcl", "_clck", "_clsk", "_uetsid", "_uetvid", "_fbp", "_fbc"];
