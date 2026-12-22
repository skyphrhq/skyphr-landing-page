"use client";

import Button from "@/app/components/common/button";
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
  isPending = false,
  onAcceptAll,
  onRejectAll,
  onSave,
  onClose,
  className,
}: CookieConsentBannerInterface) {
  const [isCustomising, setIsCustomising] = useState(isCustomisingByDefault);
  const [draftChoices, setDraftChoices] = useState<CookieConsentChoices>(initialChoices);

  // Accept and Reject get different colours but the same size, weight and position, so neither is hidden
  // or nudged (DPDP: consent must be free and unambiguous, rejecting as easy as accepting)
  const buttonBaseClassName =
    "w-full min-h-11 rounded-full border px-5 py-2.5 font-instrument-sans text-sm sm:text-base font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cta-button-background)";

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      data-consent-pending={isPending ? "" : undefined}
      className={twMerge(
        "skyphr-cookie-banner fixed z-10000 bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-auto sm:w-[min(520px,calc(100vw-48px))] bg-(--root-white-color) border border-(--border-color) shadow-2xl p-5 sm:p-6",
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
          <Button
            type="button"
            onClick={onRejectAll}
            className={twMerge(
              buttonBaseClassName,
              "flex-1 bg-(--root-white-color) text-(--text-main-color) border-(--root-black-color) hover:bg-(--about-us-card-bg)",
            )}>
            {data.rejectAllLabel}
          </Button>
          <Button
            type="button"
            onClick={onAcceptAll}
            className={twMerge(
              buttonBaseClassName,
              "flex-1 bg-(--cta-button-background) text-(--root-white-color) border-(--cta-button-background) hover:bg-(--bg-blue-shade) hover:border-(--bg-blue-shade)",
            )}>
            {data.acceptAllLabel}
          </Button>
        </div>
        {isCustomising ? (
          <Button
            type="button"
            onClick={() => onSave(draftChoices)}
            className={twMerge(
              buttonBaseClassName,
              "bg-(--root-black-color) text-(--root-white-color) border-(--root-black-color) hover:bg-(--text-main-color)",
            )}>
            {data.saveLabel}
          </Button>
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
