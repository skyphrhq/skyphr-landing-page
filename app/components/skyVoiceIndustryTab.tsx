import { SkyVoiceIndustryTabInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// One industry pill in the tab row (icon + name). Roving tabindex: only the selected tab is in the Tab order,
// the arrow keys move between tabs (handled by the section)
function SkyVoiceIndustryTab({
  industry,
  isActive,
  tabId,
  panelId,
  onSelect,
  onKeyDown,
}: SkyVoiceIndustryTabInterface) {
  return (
    <button
      type="button"
      role="tab"
      id={tabId}
      aria-selected={isActive}
      aria-controls={panelId}
      tabIndex={isActive ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      className={twMerge(
        "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 font-instrument-sans text-sm font-semibold transition-[background-color,color,box-shadow,scale] duration-200 ease-out active:scale-[0.97]",
        isActive
          ? "bg-(--text-main-color) text-(--root-white-color)"
          : "bg-(--root-white-color) text-(--text-main-color) ring-1 ring-(--skyai-lavender-border) hover:bg-(--skyai-lavender-bg)",
      )}>
      <span aria-hidden="true" className={twMerge("text-base", !isActive && "text-(--cta-button-background)")}>
        {industry.icon}
      </span>
      {industry.name}
    </button>
  );
}

export default SkyVoiceIndustryTab;
