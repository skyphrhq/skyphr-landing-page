import SkyVoiceHoursBar from "@/app/components/skyVoiceHoursBar";
import { MergeTimeRanges, TimeToMinutes } from "@/app/utils/helpers/helper";
import { SkyVoiceHoursRowInterface } from "@/app/utils/interface/common.interface";

// Faint guide lines at 06, 12 and 18 on every track
const GUIDE_HOURS = [6, 12, 18];

const toMinutes = (ranges: [string, string][]) =>
  ranges.map<[number, number]>(([start, end]) => [TimeToMinutes(start), TimeToMinutes(end)]);

const formatTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

// One day: the day name, a 24-hour track with one bar per block of combined hours (team + the contact's own hours,
// merged with MergeTimeRanges so overlaps really join), and the same hours written out on the right with the note.
// A day with no hours shows as unavailable
function SkyVoiceHoursRow({ day, closedLabel }: SkyVoiceHoursRowInterface) {
  const team = toMinutes(day.team);
  const combined = MergeTimeRanges([...team, ...toMinutes(day.contact)]);
  const hoursText = combined.length
    ? combined.map(([start, end]) => `${formatTime(start)}–${formatTime(end)}`).join(", ")
    : closedLabel;

  return (
    <li className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1 sm:grid-cols-[2.75rem_minmax(0,1fr)_9.5rem] sm:gap-x-4">
      <span className="font-instrument-sans text-sm font-semibold text-(--text-main-color)">{day.day}</span>

      <div aria-hidden="true" className="relative h-9 overflow-hidden rounded-lg bg-(--skyai-lavender-bg)">
        {GUIDE_HOURS.map((hour) => (
          <span
            key={hour}
            className="absolute inset-y-0 w-px bg-(--skyai-lavender-border)"
            style={{ left: `${(hour / 24) * 100}%` }}
          />
        ))}
        {combined.map((range) => (
          <SkyVoiceHoursBar key={range.join("-")} range={range} teamRanges={team} />
        ))}
      </div>

      <span className="col-start-2 sm:col-start-3">
        <span
          className={
            combined.length
              ? "block font-inter text-xs font-semibold text-(--text-main-color) tabular-nums"
              : "block font-inter text-xs font-medium text-(--skyai-voice-subtle)"
          }>
          {hoursText}
        </span>
        {day.note ? (
          <span className="block font-inter text-[11px] leading-4 text-(--skyai-voice-muted)">{day.note}</span>
        ) : null}
      </span>
    </li>
  );
}

export default SkyVoiceHoursRow;
