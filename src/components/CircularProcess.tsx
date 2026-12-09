import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Boxes, Factory, Flame, Droplets, type LucideIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

// Simple tyre glyph (lucide has no tyre icon)
function TyreIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
    </svg>
  );
}

interface Stage {
  tag: string;
  headline: string;
  narrative: string;
  outcome: string;
  Icon: LucideIcon | typeof TyreIcon;
}

const STAGES: Stage[] = [
  {
    tag: "Collection",
    headline: "Every transformation starts somewhere.",
    narrative:
      "Long after a commercial tyre has crossed its final mile on the highway, its story is far from over. Our recovery network gathers end-of-life tyres from fleets and regional depots—diverting durable elastomer waste from landfills and bringing it back into purpose.",
    outcome: "Traceable feedstock intake",
    Icon: TyreIcon,
  },
  {
    tag: "Sorting & Processing",
    headline: "Preparing waste for a new purpose.",
    narrative:
      "Inside our facility, each tyre is inspected, debeaded, and guided through precision mechanical shredding. Bulky scrap becomes clean, uniform rubber chips while embedded steel wire and textile fibers are separated early in the line.",
    outcome: "Uniform shredded chip feedstock",
    Icon: Factory,
  },
  {
    tag: "Pyrolysis",
    headline: "Where waste becomes valuable resources.",
    narrative:
      "Inside continuous, oxygen-free reactors, shredded rubber undergoes controlled thermal depolymerization without combustion. Intense heat gently breaks long polymer chains into hydrocarbon vapour, non-condensable syngas, and solid carbon char.",
    outcome: "Zero-combustion closed reactor",
    Icon: Flame,
  },
  {
    tag: "Oil & Steel",
    headline: "Recovering value from every component.",
    narrative:
      "Hydrocarbon vapours condense into refined Tyre Pyrolysis Oil (TPO) for industrial thermal systems, self-generated syngas loops back to heat the plant, and high-tensile bead and belt steel is recovered clean for secondary steelmaking.",
    outcome: "Refined TPO & high-tensile steel",
    Icon: Droplets,
  },
  {
    tag: "Product Re-entry",
    headline: "Nothing goes to waste. The cycle continues.",
    narrative:
      "The remaining carbon char is milled, purified, and pelletized into ASTM-grade Recovered Carbon Black (rCB)—re-entering tyres, technical rubber, polymers, and coatings to displace virgin fossil carbon and close the industrial loop.",
    outcome: "ASTM-grade circular carbon black",
    Icon: Boxes,
  },
];

const N = STAGES.length;
const PIN_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
// Ring geometry (SVG viewBox 0 0 400 400)
const C = 200;
const R = 160;
const angleOf = (t: number) => -Math.PI / 2 + t * Math.PI * 2; // t: 0..1, starts at top, clockwise
const pointOn = (t: number) => ({ x: C + R * Math.cos(angleOf(t)), y: C + R * Math.sin(angleOf(t)) });

/** The ring diagram. `progress` 0..1 drives the arc; `active` highlights a stage. */
function Ring({
  active,
  arcRef,
  markerRef,
  onSelect,
}: {
  active: number;
  arcRef?: React.Ref<SVGCircleElement>;
  markerRef?: React.Ref<SVGGElement>;
  onSelect?: (i: number) => void;
}) {
  const ActiveIcon = STAGES[active].Icon;
  return (
    <div className="relative aspect-square w-full">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="fc-arc" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
          <radialGradient id="fc-core" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#3b0d6b" />
            <stop offset="100%" stopColor="#1a0533" />
          </radialGradient>
        </defs>
        {/* Base track with tick marks */}
        <circle cx={C} cy={C} r={R} fill="none" stroke="#240643" strokeOpacity={0.09} strokeWidth={10} />
        {Array.from({ length: 60 }).map((_, i) => {
          const a = angleOf(i / 60);
          return (
            <line
              key={i}
              x1={C + (R - 22) * Math.cos(a)}
              y1={C + (R - 22) * Math.sin(a)}
              x2={C + (R - (i % 12 === 0 ? 32 : 27)) * Math.cos(a)}
              y2={C + (R - (i % 12 === 0 ? 32 : 27)) * Math.sin(a)}
              stroke="#240643"
              strokeOpacity={0.14}
              strokeWidth={1}
            />
          );
        })}
        {/* Scroll-drawn progress arc */}
        <circle
          ref={arcRef}
          cx={C}
          cy={C}
          r={R}
          fill="none"
          stroke="url(#fc-arc)"
          strokeWidth={10}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={arcRef ? 1 : 1 - (active + 1) / N}
          transform={`rotate(-90 ${C} ${C})`}
        />
        {/* Travelling marker */}
        {markerRef && (
          <g ref={markerRef} transform={`translate(${C} ${C - R})`}>
            <circle r={16} fill="#a855f7" opacity={0.25} />
            <circle r={7} fill="#fff" stroke="#7c3aed" strokeWidth={3} />
          </g>
        )}
        {/* Core */}
        <circle cx={C} cy={C} r={98} fill="url(#fc-core)" />
        <circle cx={C} cy={C} r={98} fill="none" stroke="#c084fc" strokeOpacity={0.35} strokeWidth={1} />
      </svg>

      {/* Core content: the active stage */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="flex w-[40%] flex-col items-center text-center text-white"
          >
            <ActiveIcon className="h-10 w-10 sm:h-12 sm:w-12 text-[#d8b4fe]" />
            <span className="mt-3 text-sm sm:text-base font-bold leading-tight">{STAGES[active].tag}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Stage nodes */}
      {STAGES.map((s, i) => {
        const p = pointOn(i / N);
        const isActive = i === active;
        const isDone = i < active;
        const Icon = s.Icon;
        return (
          <button
            key={s.tag}
            type="button"
            onClick={() => onSelect?.(i)}
            aria-label={s.tag}
            aria-current={isActive ? "step" : undefined}
            className="absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none group"
            style={{ left: `${(p.x / 400) * 100}%`, top: `${(p.y / 400) * 100}%` }}
          >
            <span
              className={`grid h-12 w-12 sm:h-16 sm:w-16 place-items-center rounded-full border-2 transition-all duration-300 group-focus-visible:ring-4 group-focus-visible:ring-[#7c3aed]/40 ${
                isActive
                  ? "scale-110 border-[#7c3aed] bg-[#7c3aed] text-white shadow-[0_10px_30px_rgba(124,58,237,0.45)]"
                  : isDone
                  ? "border-[#7c3aed] bg-white text-[#7c3aed]"
                  : "border-[#240643]/15 bg-white text-[#240643]/45"
              }`}
            >
              <Icon className="h-5 w-5 sm:h-7 sm:w-7" />
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function CircularProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const markerRef = useRef<SVGGElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(() => window.matchMedia(PIN_QUERY).matches);

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const onChange = () => setPinned(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Desktop: pin the section and let scroll drive the ring through every stage
  useEffect(() => {
    if (!pinned) return;
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * (N - 0.5)}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          arcRef.current?.setAttribute("stroke-dashoffset", String(1 - p));
          const pt = pointOn(p);
          markerRef.current?.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
          const idx = Math.min(N - 1, Math.floor(p * N));
          setActive((prev) => (prev === idx ? prev : idx));
        },
      });
      triggerRef.current = st;
    }, sectionRef);
    ScrollTrigger.refresh();
    return () => {
      triggerRef.current = null;
      ctx.revert();
    };
  }, [pinned]);

  // Clicking a node scrolls to that stage while pinned
  const goTo = (i: number) => {
    const st = triggerRef.current;
    if (!st) return setActive(i);
    const y = st.start + ((i + 0.5) / N) * (st.end - st.start);
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const stage = STAGES[active];

  return (
    <section
      ref={sectionRef}
      id="circular-process"
      aria-label="From waste to circular resource"
      className="relative w-full bg-[#f8f6fc] text-[#240643]"
    >
      <div
        ref={pinRef}
        className={`relative overflow-hidden ${pinned ? "h-screen flex flex-col justify-center" : "py-20 sm:py-24"}`}
      >
        <div
          className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full opacity-55"
          style={{ background: "radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-8 lg:pb-10 border-b border-[#240643]/10">
            <h2 className="text-[clamp(2.1rem,4vw,3.5rem)] font-black uppercase tracking-tight leading-[1.04]">
              From Waste to <span className="text-[#7c3aed]">Circular Resource.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4b3e5e] max-w-md leading-relaxed">
              How an end-of-life tyre is reborn into circular carbon, distilled oil, and recovered steel.
            </p>
          </div>

          {pinned ? (
            /* Desktop: pinned ring + changing story */
            <div className="mt-8 grid grid-cols-12 gap-16 items-center">
              <div className="col-span-5 flex justify-center">
                <div className="w-full max-w-[min(460px,58vh)]">
                  <Ring active={active} arcRef={arcRef} markerRef={markerRef} onSelect={goTo} />
                </div>
              </div>

              <div className="col-span-7" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={active}
                    initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                    transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <p className="text-sm font-semibold tracking-wide text-[#7c3aed]">{stage.tag}</p>
                    <h3 className="mt-3 text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold tracking-tight leading-[1.08]">
                      {stage.headline}
                    </h3>
                    <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.75] text-[#4b3e5e]">{stage.narrative}</p>
                    <p className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#240643] px-5 py-2.5 text-sm font-semibold text-white">
                      <span className="h-2 w-2 rounded-full bg-[#c084fc]" aria-hidden="true" />
                      {stage.outcome}
                    </p>
                  </motion.article>
                </AnimatePresence>

                {/* Stage progress bars */}
                <div className="mt-12 flex gap-2 max-w-md" aria-hidden="true">
                  {STAGES.map((s, i) => (
                    <span
                      key={s.tag}
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= active ? "bg-[#7c3aed]" : "bg-[#240643]/10"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Mobile / reduced motion: static ring + stacked stages */
            <div className="mt-10">
              <div className="mx-auto w-full max-w-[340px]">
                <Ring active={active} onSelect={setActive} />
              </div>
              <ol className="mt-12 space-y-4">
                {STAGES.map((s, i) => {
                  const Icon = s.Icon;
                  return (
                    <li key={s.tag}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        className={`w-full text-left rounded-2xl border p-5 transition-colors ${
                          i === active ? "border-[#7c3aed]/40 bg-white" : "border-[#240643]/10 bg-white/60"
                        }`}
                      >
                        <span className="flex items-center gap-3 text-sm font-semibold text-[#7c3aed]">
                          <Icon className="h-5 w-5" />
                          {s.tag}
                        </span>
                        <h3 className="mt-2 text-xl font-extrabold tracking-tight leading-snug">{s.headline}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#4b3e5e]">{s.narrative}</p>
                        <p className="mt-3 text-sm font-semibold text-[#240643]">{s.outcome}</p>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
