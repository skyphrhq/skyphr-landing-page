import { NavProductScanBarsInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// Bar widths of the little "audit report" (performance, SEO, UX)
const SCAN_BAR_WIDTHS = ["w-11/12", "w-3/4", "w-5/6"];

// Decoration on the SkyLens product card: three report bars with a light sweeping across them, like a page being
// audited. Purely visual; the sweep runs only while the panel is open and stops for prefers-reduced-motion
function NavProductScanBars({ isActive, className }: NavProductScanBarsInterface) {
  return (
    <div
      aria-hidden="true"
      className={twMerge(
        "skyphr-nav-card-scan flex w-full max-w-56 flex-col gap-1.5",
        isActive && "is-active",
        className,
      )}>
      {/* The light runs inside each bar (overflow-hidden), so it never shows in the empty space past a short bar */}
      {SCAN_BAR_WIDTHS.map((width, index) => (
        <span
          key={index}
          className={twMerge("relative block h-1.5 overflow-hidden rounded-full bg-(--root-white-color)/25", width)}>
          <span className="skyphr-nav-card-scan-line absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-transparent via-(--root-white-color)/80 to-transparent" />
        </span>
      ))}
    </div>
  );
}

export default NavProductScanBars;
