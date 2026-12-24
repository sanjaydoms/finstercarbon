import { motion, useMotionTemplate, useTransform, type MotionValue } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { EASE_OUT, Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { StageTabs, usePinned, useScrollStages } from "./scrollStages";

type Step = { title: string; subtitle: string; desc: string; highlight: string; metrics?: string; image: string };

type ScrollProcessProps = {
  label: string;
  heading: string;
  accent: string;
  text: string;
  steps: Step[];
  note?: string;
};

const PANEL = "rounded-3xl bg-[#1a0533] border border-white/15";

/** Production stages for the product pages. On large screens they hold in place and change as the page scrolls. */
export function ScrollProcess({ label, heading, accent, text, steps, note }: ScrollProcessProps) {
  const pinned = usePinned();

  return (
    <section id="process" className={`scroll-mt-20 bg-[#120224] text-white pt-24 sm:pt-32 ${pinned ? "pb-8" : "pb-24 sm:pb-32"}`}>
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <SectionLabel tone="light">{label}</SectionLabel>
            <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-tight leading-[1.1]">
              {heading}{" "}
              <span className="block pb-[0.12em] text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-400">{accent}</span>
            </h2>
          </div>
          <p className="text-base text-purple-200/75 max-w-md leading-relaxed">{text}</p>
        </Reveal>

        {pinned ? (
          <PinnedStages steps={steps} note={note} />
        ) : (
          <ol className="mt-12 space-y-6">
            {steps.map((step) => (
              <li key={step.title}>
                <Reveal className={`${PANEL} overflow-hidden sm:grid sm:grid-cols-2 sm:items-center`}>
                  <img src={step.image} alt="" loading="lazy" className="aspect-[16/11] sm:h-full w-full object-cover" />
                  <div className="p-6 sm:p-8">
                    <StageText step={step} />
                  </div>
                </Reveal>
              </li>
            ))}
            {note && <li className="text-sm text-purple-300/75">{note}</li>}
          </ol>
        )}
      </div>
    </section>
  );
}

function PinnedStages({ steps, note }: Pick<ScrollProcessProps, "steps" | "note">) {
  const { trackRef, trackStyle, active, progress, goTo } = useScrollStages(steps.length);

  return (
    <div ref={trackRef} style={trackStyle}>
      <div className="sticky top-0 flex h-screen flex-col justify-center pt-16">
        <StageTabs labels={steps.map((step) => step.title)} active={active} progress={progress} onSelect={goTo} />

        <div className={`${PANEL} mt-6 grid grid-cols-2 items-center gap-12 p-8 xl:p-10`}>
          <div>
            {/* All stages share one cell, so the panel keeps the height of the longest */}
            <div className="grid items-center">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  className={`[grid-area:1/1] ${active === i ? "" : "pointer-events-none"}`}
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : i < active ? -28 : 28 }}
                  transition={{ duration: active === i ? 0.45 : 0.2, ease: EASE_OUT, delay: active === i ? 0.12 : 0 }}
                >
                  <StageText step={step} />
                </motion.div>
              ))}
            </div>
            {note && <p className="mt-5 text-sm text-purple-300/75">{note}</p>}
          </div>
          <div className="relative aspect-[16/11] max-h-[calc(100vh-290px)] w-full overflow-hidden rounded-2xl border border-white/20">
            {steps.map((step, i) => (
              <StageImage key={step.title} src={step.image} progress={progress} index={i} count={steps.length} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Each photo is uncovered from the bottom up, over the one before it, in step with the scroll. */
function StageImage({ src, progress, index, count }: { src: string; progress: MotionValue<number>; index: number; count: number }) {
  const start = index / count;
  const range = [start - 0.06, start + 0.04];
  const cover = useTransform(progress, range, index ? [100, 0] : [0, 0]);
  const scale = useTransform(progress, range, index ? [1.15, 1] : [1, 1]);
  const clipPath = useMotionTemplate`inset(${cover}% 0% 0% 0%)`;
  return (
    <motion.div className="absolute inset-0" style={{ clipPath }}>
      <motion.img src={src} alt="" style={{ scale }} className="h-full w-full object-cover" />
    </motion.div>
  );
}

function StageText({ step }: { step: Step }) {
  return (
    <>
      <p className="text-sm text-purple-300">{step.subtitle}</p>
      <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold">{step.title}</h3>
      <p className="mt-4 text-base xl:text-lg text-purple-100/85 leading-relaxed">{step.desc}</p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {[step.highlight, step.metrics].filter(Boolean).map((point) => (
          <li key={point} className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-500/20 text-[15px] font-bold">
            <CheckCircle2 className="w-5 h-5 text-purple-300 flex-shrink-0" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
    </>
  );
}
