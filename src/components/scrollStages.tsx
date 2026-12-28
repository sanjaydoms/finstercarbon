import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";

// Below this size the stages don't fit on one screen, so they are stacked instead
const PIN_QUERY = "(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)";

/** Whether the screen has room to hold the stages in place while the page scrolls. */
export function usePinned() {
  const [pinned, setPinned] = useState(() => window.matchMedia(PIN_QUERY).matches);

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const onChange = () => setPinned(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return pinned;
}

/** Splits the scroll through a tall track into equal stages. */
export function useScrollStages(count: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress: progress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(progress, "change", (p) => setActive(Math.min(count - 1, Math.floor(p * count))));

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / count) * (track.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return { trackRef, trackStyle: { height: `${100 + count * 60}vh` }, active, progress, goTo };
}

type StageTabsProps = { labels: string[]; active: number; progress: MotionValue<number>; onSelect: (i: number) => void; light?: boolean };

export function StageTabs({ labels, active, progress, onSelect, light = false }: StageTabsProps) {
  const on = light ? "bg-[#240643] text-white border-[#240643]" : "bg-white text-[#120224] border-white";
  const off = light
    ? "bg-[#faf9fc] text-[#240643] border-[#240643]/15 hover:border-[#7c3aed]/50"
    : "bg-[#1b0533] border-white/10 hover:border-purple-300/40";

  return (
    <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))` }}>
      {labels.map((label, i) => (
        <button
          key={label}
          type="button"
          aria-current={active === i ? "step" : undefined}
          onClick={() => onSelect(i)}
          className={`relative overflow-hidden rounded-2xl border p-4 text-left text-[15px] font-bold leading-snug transition-colors duration-300 ${
            active === i ? on : off
          }`}
        >
          {label}
          <StageBar progress={progress} index={i} count={labels.length} />
        </button>
      ))}
    </div>
  );
}

/** Fills as its stage is scrolled through. */
function StageBar({ progress, index, count }: { progress: MotionValue<number>; index: number; count: number }) {
  const scaleX = useTransform(progress, [index / count, (index + 1) / count], [0, 1]);
  return <motion.span aria-hidden="true" style={{ scaleX }} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-[#a855f7]" />;
}
