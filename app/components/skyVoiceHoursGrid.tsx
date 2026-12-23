import SkyVoiceHoursRow from "@/app/components/skyVoiceHoursRow";
import { SkyVoiceHoursGridInterface } from "@/app/utils/interface/common.interface";
import { LuGlobe } from "react-icons/lu";
import { twMerge } from "tailwind-merge";

const AXIS_HOURS = ["00", "06", "12", "18", "24"];

// Same colours as the bars: brand blue = covered by team hours, periwinkle = the contact's own extra hours
const LEGEND_SWATCH = {
  team: "bg-(--cta-button-background)",
  contact: "bg-(--skyai-voice-haze)",
};

// Same columns as SkyVoiceHoursRow, so the axis sits exactly over the tracks
const ROW_COLUMNS =
  "grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[2.75rem_minmax(0,1fr)_9.5rem] sm:gap-x-4";

// A week of transfer hours for one contact: title + timezone, a two-colour legend, an hour axis over the tracks with
// the "can take transfers" column header, a row per day, and the footnote
function SkyVoiceHoursGrid({ data, className }: SkyVoiceHoursGridInterface) {
  return (
    <div className={twMerge("skyai-voice-console rounded-[28px] p-4 sm:p-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="font-instrument-sans text-base font-semibold text-(--text-main-color) sm:text-lg">{data.title}</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-(--skyai-lavender-bg) px-2.5 py-1 font-inter text-xs font-medium text-(--skyai-voice-muted) ring-1 ring-(--skyai-lavender-border)">
          <LuGlobe aria-hidden="true" />
          {data.timezone}
        </span>
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {(Object.keys(LEGEND_SWATCH) as (keyof typeof LEGEND_SWATCH)[]).map((key) => (
          <li key={key} className="flex items-center gap-2 font-inter text-xs text-(--skyai-voice-body)">
            <span aria-hidden="true" className={twMerge("size-3 rounded-[4px]", LEGEND_SWATCH[key])} />
            {data.legend[key]}
          </li>
        ))}
      </ul>

      <div className={twMerge(ROW_COLUMNS, "mt-6 items-end")}>
        <div
          aria-hidden="true"
          className="relative col-start-2 h-4 font-inter text-[10px] text-(--skyai-voice-subtle) tabular-nums">
          {AXIS_HOURS.map((hour, index) => (
            <span
              key={hour}
              className="absolute top-0"
              style={{ left: `${index * 25}%`, translate: index === 0 ? "0" : index === 4 ? "-100%" : "-50%" }}>
              {hour}
            </span>
          ))}
        </div>
        <span className="hidden font-inter text-[11px] font-semibold text-(--skyai-voice-muted) sm:block">
          {data.legend.effective}
        </span>
      </div>

      <ul className="mt-2 flex flex-col gap-2">
        {data.days.map((day) => (
          <SkyVoiceHoursRow key={day.day} day={day} closedLabel={data.closedLabel} />
        ))}
      </ul>

      <p className="mt-5 border-t pt-4 font-instrument-sans text-sm leading-6 text-(--skyai-voice-muted) skyai-voice-line-border">
        {data.footnote}
      </p>
    </div>
  );
}

export default SkyVoiceHoursGrid;
