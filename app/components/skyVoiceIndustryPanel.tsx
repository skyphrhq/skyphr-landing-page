import SkyVoiceWhoForGreeting from "@/app/components/skyVoiceWhoForGreeting";
import { SkyVoiceIndustryPanelInterface } from "@/app/utils/interface/common.interface";
import { LuCalendarCheck, LuCheck, LuCircleAlert } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

// The selected industry: who it's for, the problem and what Sky handles on the left; how Sky answers the phone and
// what it books on the right. Keyed by industry in the section, so it fades in fresh on each switch
function SkyVoiceIndustryPanel({ industry, labels, tabId, panelId, className }: SkyVoiceIndustryPanelInterface) {
  return (
    <div
      role="tabpanel"
      id={panelId}
      aria-labelledby={tabId}
      tabIndex={0}
      className={twMerge(
        "skyai-voice-console skyai-voice-enter grid overflow-hidden rounded-[28px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]",
        className,
      )}>
      <div className="flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-2xl bg-(--cta-button-background) text-xl text-(--root-white-color)">
            {industry.icon}
          </span>
          <div>
            <h3 className="font-instrument-sans text-2xl font-semibold tracking-tight text-(--text-main-color)">
              {industry.name}
            </h3>
            <p className="mt-1 font-instrument-sans text-sm text-(--skyai-voice-muted) sm:text-base">{industry.who}</p>
          </div>
        </div>

        <div>
          <p className="font-inter text-xs font-semibold tracking-wide text-(--skyai-voice-subtle) uppercase">
            {labels.problem}
          </p>
          <p className="mt-2 font-instrument-sans text-base leading-7 text-(--skyai-voice-body) sm:text-lg">
            {industry.problem}
          </p>
        </div>

        <div>
          <p className="font-inter text-xs font-semibold tracking-wide text-(--skyai-voice-subtle) uppercase">
            {labels.handles}
          </p>
          <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {industry.handles.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 font-instrument-sans text-sm leading-6 text-(--skyai-voice-body) sm:text-[15px]">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-(--skyai-lavender-soft) text-xs text-(--cta-button-background)">
                  <LuCheck />
                </span>
                {item}
              </li>
            ))}
          </ul>
          {industry.important ? (
            <p className="mt-4 flex gap-2 rounded-xl bg-(--skyai-voice-red)/8 px-3.5 py-2.5 font-instrument-sans text-sm leading-6 text-(--skyai-voice-red)">
              <LuCircleAlert aria-hidden="true" className="mt-1 shrink-0" />
              {industry.important}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col justify-center gap-5 border-t bg-(--skyai-lavender-bg) p-6 skyai-voice-line-border sm:p-8 lg:border-t-0 lg:border-l">
        <p className="font-inter text-xs font-semibold tracking-wide text-(--skyai-voice-subtle) uppercase">
          {labels.answers}
        </p>
        <SkyVoiceWhoForGreeting name={labels.sky} greeting={industry.greeting} isAnimating />
        <p className="inline-flex w-fit items-center gap-2 rounded-full bg-(--root-white-color) px-3.5 py-2 font-instrument-sans text-sm font-semibold text-(--text-main-color) ring-1 ring-(--skyai-lavender-border)">
          <LuCalendarCheck aria-hidden="true" className="text-(--skyai-voice-green)" />
          <span className="font-normal text-(--skyai-voice-muted)">{labels.books}:</span> {industry.books}
        </p>
        {industry.note ? (
          <p className="font-instrument-sans text-sm text-(--skyai-voice-muted) italic">{industry.note}</p>
        ) : null}
      </div>
    </div>
  );
}

export default SkyVoiceIndustryPanel;
