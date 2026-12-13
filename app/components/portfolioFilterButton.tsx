import { PortfolioFilterButtonInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

function PortfolioFilterButton({ label, count, isActive, onClick, className }: PortfolioFilterButtonInterface) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={twMerge(
        "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-inter text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cta-button-background)",
        isActive
          ? "border-(--cta-button-background) bg-(--cta-button-background) text-(--root-white-color)"
          : "border-(--border-color) bg-(--root-white-color) text-(--text-main-color) hover:border-(--cta-button-background) hover:text-(--cta-button-background)",
        className,
      )}>
      {label}
      <span
        className={twMerge(
          "min-w-5 rounded-full px-1.5 text-center text-xs font-semibold",
          isActive
            ? "bg-(--root-white-color) text-(--cta-button-background)"
            : "bg-(--about-us-card-bg) text-(--text-secondary-color)",
        )}>
        {count}
      </span>
    </button>
  );
}

export default PortfolioFilterButton;
