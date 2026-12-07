"use client";

import { COOKIE_CONSENT_DATA } from "@/app/content/pageContent/cookieConsent.data";
import { OpenCookiePreferences } from "@/app/utils/helpers/cookieConsent";
import { CookiePreferencesButtonInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// Reopens the consent panel so visitors can change or withdraw consent at any time (DPDP Sec 6(4))
function CookiePreferencesButton({ className }: CookiePreferencesButtonInterface) {
  return (
    <button
      type="button"
      title={COOKIE_CONSENT_DATA.footerLinkLabel}
      onClick={OpenCookiePreferences}
      className={twMerge("cursor-pointer", className)}>
      {COOKIE_CONSENT_DATA.footerLinkLabel}
    </button>
  );
}

export default CookiePreferencesButton;
