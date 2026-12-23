import { SkyVoiceGuardrailCardInterface } from "@/app/utils/interface/common.interface";
import { twMerge } from "tailwind-merge";

// One guardrail: icon, title and explanation, then what it sounds like on a real call as a quote bubble pinned to
// the bottom, so the bubbles line up across a row
function SkyVoiceGuardrailCard({ data, practiceLabel, className }: SkyVoiceGuardrailCardInterface) {
  return (
    <article
      className={twMerge(
        "flex h-full flex-col rounded-3xl bg-(--root-white-color) p-6 ring-1 ring-(--skyai-lavender-border) transition-[translate,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:ring-(--skyai-voice-haze) motion-reduce:hover:translate-y-0 sm:p-7",
        className,
      )}>
      <span
        aria-hidden="true"
        className="grid size-11 place-items-center rounded-2xl bg-(--skyai-lavender-soft) text-xl text-(--cta-button-background)">
        {data.icon}
      </span>
      <h3 className="mt-5 font-instrument-sans text-lg font-semibold tracking-tight text-(--text-main-color) sm:text-xl">
        {data.title}
      </h3>
      <p className="mt-2 font-instrument-sans text-sm leading-6 text-(--skyai-voice-muted) md:text-base md:leading-7">
        {data.description}
      </p>
      <div className="mt-auto pt-6">
        <span className="font-inter text-[11px] font-semibold tracking-wide text-(--skyai-voice-subtle) uppercase">
          {practiceLabel}
        </span>
        <p className="mt-2 rounded-2xl rounded-tl-md bg-(--skyai-lavender-bg) px-4 py-3 font-instrument-sans text-sm leading-6 text-(--skyai-voice-body) ring-1 ring-(--skyai-lavender-border)">
          {data.practice}
        </p>
      </div>
    </article>
  );
}

export default SkyVoiceGuardrailCard;
