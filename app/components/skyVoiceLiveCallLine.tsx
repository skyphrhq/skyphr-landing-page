import { SkyVoiceLiveCallLineInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// One line of the hero demo call: Sky on the left in brand blue, the caller on the right in white
function SkyVoiceLiveCallLine({ line, name, lang }: SkyVoiceLiveCallLineInterface) {
  const isSky = line.speaker === "sky";

  return (
    <li className={twMerge("skyai-voice-enter flex flex-col gap-1", isSky ? "items-start" : "items-end")}>
      <span className="px-1 font-inter text-[11px] font-semibold tracking-wide text-(--skyai-voice-subtle) uppercase">
        {name}
      </span>
      <p
        lang={lang}
        className={twMerge(
          "max-w-[88%] rounded-2xl px-4 py-2.5 font-instrument-sans text-sm leading-relaxed sm:text-[15px]",
          isSky
            ? "rounded-tl-md bg-(--cta-button-background) text-(--root-white-color)"
            : "rounded-tr-md bg-(--root-white-color) text-(--text-main-color) ring-1 ring-(--skyai-lavender-border)",
        )}>
        {line.text}
      </p>
    </li>
  );
}

export default SkyVoiceLiveCallLine;
