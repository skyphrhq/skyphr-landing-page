import PortfolioTechSliderGroup from "@/app/components/portfolioTechSliderGroup";
import { PortfolioTechSliderInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// Continuous logo marquee (`.marquee-custom-slider` in animation.css): the list is rendered twice so the loop has no gap
function PortfolioTechSlider({ data, className }: PortfolioTechSliderInterface) {
  return (
    <div
      role="region"
      aria-label={data.label}
      className={twMerge(
        "marquee-custom-slider relative w-full overflow-hidden border-y border-(--border-color) py-5 mask-x-from-90% mask-x-to-100% md:py-7",
        className,
      )}>
      <div className="flex marquee-wrapper">
        <PortfolioTechSliderGroup technologies={data.technologies} />
        <PortfolioTechSliderGroup technologies={data.technologies} isClone />
      </div>
    </div>
  );
}

export default PortfolioTechSlider;
