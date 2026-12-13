import { SkyVoiceSpotlightBubbleInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// One transcript line: Sky on the left in brand blue, the caller on the right in frosted glass
function SkyVoiceSpotlightBubble({ line, name, className }: SkyVoiceSpotlightBubbleInterface) {
  const isSky = line.speaker === "sky";

  return (
    <li
      data-spotlight-step
      data-speaker={line.speaker}
      className={twMerge("flex flex-col gap-1", isSky ? "items-start" : "items-end", className)}>
      <span className="px-1 font-inter text-[11px] font-semibold uppercase tracking-wider text-(--skyai-periwinkle-light)/80">
        {name}
      </span>
      <p
        className={twMerge(
          "max-w-[88%] rounded-2xl px-4 py-2.5 font-inter text-sm leading-6",
          isSky
            ? "rounded-tl-md bg-linear-to-br from-(--cta-button-background) to-(--skyai-voice-periwinkle) text-(--root-white-color) shadow-lg shadow-(color:--skyai-voice-indigo)/30"
            : "rounded-tr-md border border-(--root-white-color)/10 bg-(--root-white-color)/10 text-(--text-white-color) backdrop-blur-sm",
        )}>
        {line.text}
      </p>
    </li>
  );
}

export default SkyVoiceSpotlightBubble;
