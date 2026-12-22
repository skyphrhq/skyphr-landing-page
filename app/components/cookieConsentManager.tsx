"use client";

import CookieConsentBanner from "@/app/components/cookieConsentBanner";
import { COOKIE_CONSENT_DATA } from "@/app/content/pageContent/cookieConsent.data";
import {
  COOKIE_CONSENT_ALL_GRANTED,
  COOKIE_CONSENT_DEFAULT_CHOICES,
  GTM_CONSENT_UPDATE_EVENT,
  GTM_CONTAINER_ID,
  OPEN_COOKIE_PREFERENCES_EVENT,
} from "@/app/utils/constants/cookieConsent.constant";
import {
  ClearTrackingCookies,
  GetCookieConsentRaw,
  GetGoogleConsentState,
  IsConsentWithdrawn,
  ParseCookieConsent,
  PushGoogleConsent,
  SaveCookieConsent,
  SubscribeCookieConsent,
} from "@/app/utils/helpers/cookieConsent";
import { CookieConsentChoices } from "@/app/utils/interface/common.interface";
import Script from "next/script";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

const loadsGtm = (choices?: CookieConsentChoices) => !!choices && (choices.analytics || choices.marketing);

// Server snapshot is null: the server HTML (and hydration) render the banner as "pending". It paints with the page
// instead of appearing late after hydration, which made it the slow LCP element on mobile. The pre-paint script in
// app/layout.tsx hides that copy when a choice is already saved, and after hydration it unmounts.
const getServerSnapshot = () => null;

// DPDP Act 2023: no analytics / advertising processing until the visitor opts in (Sec 6(1)),
// and withdrawing must be as easy as giving consent (Sec 6(4)). GTM (GA4, Microsoft Clarity) loads only from here.
function CookieConsentManager() {
  const rawConsent = useSyncExternalStore(SubscribeCookieConsent, GetCookieConsentRaw, getServerSnapshot);
  const consent = useMemo(() => (rawConsent ? ParseCookieConsent(rawConsent) : null), [rawConsent]);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  // Remounts the banner each time it's reopened, so the toggles start from the saved choice
  const [bannerKey, setBannerKey] = useState(0);

  useEffect(() => {
    const handleOpenPreferences = () => {
      setIsPreferencesOpen(true);
      setBannerKey((current) => current + 1);
    };

    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, handleOpenPreferences);

    return () => window.removeEventListener(OPEN_COOKIE_PREFERENCES_EVENT, handleOpenPreferences);
  }, []);

  const handleSave = (nextChoices: CookieConsentChoices) => {
    const previousChoices = consent?.choices;

    // GTM is already running: tell it straight away. Otherwise the <Script> below loads it with these choices.
    if (loadsGtm(previousChoices)) PushGoogleConsent("update", nextChoices);

    SaveCookieConsent(nextChoices);
    setIsPreferencesOpen(false);

    // Withdrawn: delete our tracking cookies and reload so scripts that are already running stop
    if (IsConsentWithdrawn(previousChoices, nextChoices)) {
      ClearTrackingCookies();
      window.location.reload();
    }
  };

  const isHydrated = rawConsent !== null;
  const isBannerVisible = !isHydrated || !consent || isPreferencesOpen;
  const choices = consent?.choices;

  return (
    <>
      {loadsGtm(choices) && choices && (
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){ dataLayer.push(arguments); }
            gtag('consent', 'default', ${JSON.stringify(GetGoogleConsentState(choices))});
            dataLayer.push({ event: '${GTM_CONSENT_UPDATE_EVENT}', skyphr_consent: ${JSON.stringify(choices)} });
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({ 'gtm.start': new Date().getTime(), event:'gtm.js' });
              var f=d.getElementsByTagName(s)[0], j=d.createElement(s), dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');
          `}
        </Script>
      )}

      {isBannerVisible && (
        <CookieConsentBanner
          key={bannerKey}
          data={COOKIE_CONSENT_DATA}
          initialChoices={choices ?? COOKIE_CONSENT_DEFAULT_CHOICES}
          isCustomisingByDefault={isPreferencesOpen}
          canClose={!!consent}
          isPending={!isHydrated}
          onAcceptAll={() => handleSave(COOKIE_CONSENT_ALL_GRANTED)}
          onRejectAll={() => handleSave(COOKIE_CONSENT_DEFAULT_CHOICES)}
          onSave={handleSave}
          onClose={() => setIsPreferencesOpen(false)}
        />
      )}
    </>
  );
}

export default CookieConsentManager;
