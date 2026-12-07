"use client";

import CTAButton from "@/app/components/common/ctaButton";
import CookieConsentToggle from "@/app/components/cookieConsentToggle";
import { COMMON_BORDER_RADIUS } from "@/app/utils/constants/common.constant";
import { CookieConsentBannerInterface, CookieConsentChoices } from "@/app/utils/interface/common.interface";
import Link from "next/link";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { twMerge } from "tailwind-merge";

function CookieConsentBanner({
  data,
  initialChoices,
  isCustomisingByDefault = false,
  canClose = false,
  onAcceptAll,
  onRejectAll,
  onSave,
  onClose,
  className,
}: CookieConsentBannerInterface) {
  const [isCustomising, setIsCustomising] = useState(isCustomisingByDefault);
  const [draftChoices, setDraftChoices] = useState<CookieConsentChoices>(initialChoices);

  // Accept and Reject share one style and size, so neither is nudged (consent must be free and unambiguous)
  const choiceButtonClassName = "w-full min-w-0 flex-1 justify-center pr-10";

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className={twMerge(
        "fixed z-10000 bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-auto sm:w-[min(520px,calc(100vw-48px))] bg-(--root-white-color) border border-(--border-color) shadow-2xl p-5 sm:p-6",
        COMMON_BORDER_RADIUS,
        className,
      )}>
      <div className="flex items-start justify-between gap-4">
        <h2 id="cookie-consent-title" className="font-instrument-sans text-lg sm:text-xl font-bold text-(--text-main-color)">
          {isCustomising ? data.preferencesTitle : data.title}
        </h2>
        {canClose && (
          <button
            type="button"
            aria-label={data.closeLabel}
            title={data.closeLabel}
            onClick={onClose}
            className="shrink-0 w-8 h-8 -mt-1 -mr-1 flex items-center justify-center rounded-full cursor-pointer text-(--text-secondary-color) hover:bg-(--about-us-card-bg) hover:text-(--text-main-color) transition-colors duration-200">
            <IoClose className="text-xl" />
          </button>
        )}
      </div>

      <div data-lenis-prevent className="max-h-[55vh] overflow-y-auto overscroll-contain pt-2">
        <p id="cookie-consent-description" className="font-inter text-sm leading-6 text-(--text-secondary-color)">
          {isCustomising ? data.preferencesDescription : data.description}{" "}
          <Link
            href={data.policyLink.href}
            title={data.policyLink.label}
            className="font-medium text-(--cta-button-background) underline underline-offset-2">
            {data.policyLink.label}
          </Link>
        </p>

        {isCustomising && (
          <div className="pt-2">
            <CookieConsentToggle
              id="necessary"
              title={data.necessary.title}
              description={data.necessary.description}
              providers={data.necessary.providers}
              providersLabel={data.providersLabel}
              isChecked
              isLocked
              lockedLabel={data.necessary.alwaysOnLabel}
            />
            {data.categories.map((category) => (
              <CookieConsentToggle
                key={category.id}
                id={category.id}
                title={category.title}
                description={category.description}
                providers={category.providers}
                providersLabel={data.providersLabel}
                isChecked={draftChoices[category.id]}
                onChange={(isChecked) => setDraftChoices((current) => ({ ...current, [category.id]: isChecked }))}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-5">
        <div className="flex flex-col xs:flex-row gap-3">
          <CTAButton btnStyle="CTA_SECONDARY" theme="DARK" className={choiceButtonClassName} onClick={onRejectAll}>
            {data.rejectAllLabel}
          </CTAButton>
          <CTAButton btnStyle="CTA_SECONDARY" theme="DARK" className={choiceButtonClassName} onClick={onAcceptAll}>
            {data.acceptAllLabel}
          </CTAButton>
        </div>
        {isCustomising ? (
          <CTAButton
            btnStyle="CTA_SECONDARY"
            theme="LIGHT"
            className="w-full min-w-0 justify-center pr-10"
            onClick={() => onSave(draftChoices)}>
            {data.saveLabel}
          </CTAButton>
        ) : (
          <button
            type="button"
            onClick={() => setIsCustomising(true)}
            className="w-fit self-center font-inter text-sm font-semibold text-(--text-main-color) underline underline-offset-4 cursor-pointer hover:text-(--cta-button-background) transition-colors duration-200">
            {data.customiseLabel}
          </button>
        )}
      </div>
    </div>
  );
}

export default CookieConsentBanner;
