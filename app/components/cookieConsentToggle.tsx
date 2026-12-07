import { CookieConsentToggleInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

function CookieConsentToggle({
  id,
  title,
  description,
  providers,
  providersLabel,
  isChecked,
  isLocked,
  lockedLabel,
  onChange,
  className,
}: CookieConsentToggleInterface) {
  const titleId = `cookie-consent-${id}-title`;
  const descriptionId = `cookie-consent-${id}-description`;

  return (
    <div className={twMerge("flex items-start justify-between gap-4 py-4 border-b border-(--border-color)", className)}>
      <div className="flex flex-col gap-1">
        <p id={titleId} className="font-instrument-sans text-base font-semibold text-(--text-main-color)">
          {title}
        </p>
        <p id={descriptionId} className="font-inter text-sm leading-5 text-(--text-secondary-color)">
          {description}
          <span className="block pt-1">
            <span className="font-medium text-(--text-main-color)">{providersLabel}</span> {providers}
          </span>
        </p>
      </div>

      {isLocked ? (
        <span className="shrink-0 font-inter text-xs font-semibold text-(--cta-button-background) pt-1">
          {lockedLabel}
        </span>
      ) : (
        // Switch, so "on" and "off" are equally easy to pick (DPDP: withdrawing as easy as giving consent)
        <button
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          onClick={() => onChange?.(!isChecked)}
          className={twMerge(
            "relative shrink-0 w-11 h-6 mt-0.5 rounded-full cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cta-button-background)",
            isChecked ? "bg-(--cta-button-background)" : "bg-(--border-color)",
          )}>
          <span
            aria-hidden="true"
            className={twMerge(
              "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-(--root-white-color) transition-transform duration-200",
              isChecked ? "translate-x-5" : "translate-x-0",
            )}
          />
        </button>
      )}
    </div>
  );
}

export default CookieConsentToggle;
