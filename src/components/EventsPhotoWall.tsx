import { pastEvents } from "../data/events";

const photos = [
  "/images/events/plastindia-2026-team.webp",
  "/images/events/plastindia-2026-stall.webp",
  "/images/events/plastindia-2026-meeting.webp",
  ...pastEvents.flatMap((event) => event.images.map((image) => image.src)),
];
// Deal the photos across three rows, so each row mixes the events.
const rows = [0, 1, 2].map((row) => photos.filter((_, i) => i % 3 === row));

/** Every event photo in three slowly sliding rows. Background for the Events hero; new events join automatically. */
export function EventsPhotoWall() {
  return (
    <div className="absolute inset-0 grid grid-rows-3 gap-2 overflow-hidden" aria-hidden="true">
      {rows.map((row, r) => (
        <div
          key={r}
          className="flex h-full min-h-0 w-max animate-photo-row motion-reduce:animate-none"
          style={{ animationDuration: `${row.length * 11}s`, animationDirection: r === 1 ? "reverse" : "normal" }}
        >
          {/* The row is shown twice so the loop has no visible join */}
          {[...row, ...row].map((src, i) => (
            <img key={i} src={src} alt="" className="mr-2 aspect-[4/3] h-full max-w-none object-cover" />
          ))}
        </div>
      ))}
    </div>
  );
}
