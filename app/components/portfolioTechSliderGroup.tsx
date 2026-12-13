import { PortfolioTechSliderGroupInterface } from "@/app/utils/interface/common.interface";

function PortfolioTechSliderGroup({ technologies, isClone }: PortfolioTechSliderGroupInterface) {
  return (
    <ul aria-hidden={isClone || undefined} className="marquee-group shrink-0 flex items-center gap-10 pr-10">
      {technologies.map((technology) => (
        <li
          key={technology.name}
          className="shrink-0 flex items-center gap-2 whitespace-nowrap font-instrument-sans text-sm font-medium text-(--text-main-color) opacity-80 transition-opacity duration-300 hover:opacity-100 sm:text-base">
          <span aria-hidden="true" className="flex items-center text-xl md:text-2xl">
            {technology.icon}
          </span>
          {technology.name}
        </li>
      ))}
    </ul>
  );
}

export default PortfolioTechSliderGroup;
