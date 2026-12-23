import { SkyVoiceOutcomeChipInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// Dot colour per call outcome: booked and lead are wins (green / brand), enquiry is neutral, dropped and silent muted
const OUTCOME_DOT = {
  BOOKED: "bg-(--skyai-voice-green-bright)",
  LEAD: "bg-(--cta-button-background)",
  ENQUIRY: "bg-(--skyai-voice-periwinkle)",
  DROPPED: "bg-(--skyai-voice-red-light)",
  SILENT: "bg-(--skyai-voice-idle)",
};

// One call outcome with its meaning; the outcome of the call shown in the record is highlighted
function SkyVoiceOutcomeChip({ outcome, isActive, className }: SkyVoiceOutcomeChipInterface) {
  return (
    <li
      className={twMerge(
        "rounded-2xl px-3.5 py-3 ring-1",
        isActive
          ? "bg-(--root-white-color) shadow-sm ring-(--cta-button-background)/35"
          : "bg-(--root-white-color)/60 ring-(--skyai-lavender-border)",
        className,
      )}>
      <span className="flex items-center gap-2 font-instrument-sans text-sm font-semibold text-(--text-main-color)">
        <span aria-hidden="true" className={twMerge("size-2 rounded-full", OUTCOME_DOT[outcome.id])} />
        {outcome.label}
      </span>
      <span className="mt-1 block font-inter text-xs leading-5 text-(--skyai-voice-muted)">{outcome.description}</span>
    </li>
  );
}

export default SkyVoiceOutcomeChip;
