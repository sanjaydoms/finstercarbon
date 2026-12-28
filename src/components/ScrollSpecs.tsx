import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { EASE_OUT, Reveal } from "./Reveal";
import { StageTabs, usePinned, useScrollStages } from "./scrollStages";

export type ProductSpec = { name: string; grade: string; rows: { label: string; value: string }[]; testMethod?: string };

const PANEL = "rounded-3xl bg-[#faf9fc] p-6 sm:p-10 lg:p-6 xl:p-8 border border-[#240643]/10 shadow-lg";

/** One spec sheet per product. On large screens it holds in place and changes product as the page scrolls. */
export function ScrollSpecs({ specs }: { specs: ProductSpec[] }) {
  const pinned = usePinned();
  if (pinned) return <PinnedSpecs specs={specs} />;

  return (
    <ul className="mt-10 pb-16 sm:pb-24 space-y-6">
      {specs.map((spec) => (
        <li key={spec.name}>
          <Reveal className={PANEL}>
            <SpecSheet spec={spec} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

function PinnedSpecs({ specs }: { specs: ProductSpec[] }) {
  const { trackRef, trackStyle, active, progress, goTo } = useScrollStages(specs.length);

  return (
    <div ref={trackRef} style={trackStyle}>
      <div className="sticky top-0 flex h-screen flex-col justify-center pt-16">
        <StageTabs light labels={specs.map((spec) => spec.name)} active={active} progress={progress} onSelect={goTo} />

        {/* All sheets share one cell, so the panel keeps the height of the tallest */}
        <div className={`${PANEL} mt-6 grid`}>
          {specs.map((spec, i) => {
            const on = active === i;
            return (
              <motion.div
                key={spec.name}
                className="[grid-area:1/1] flex flex-col"
                initial={false}
                // Hidden sheets leave the tab order too, so their links can't be focused
                animate={
                  on
                    ? { opacity: 1, y: 0, visibility: "visible" }
                    : { opacity: 0, y: i < active ? -28 : 28, transitionEnd: { visibility: "hidden" } }
                }
                transition={{ duration: on ? 0.45 : 0.2, ease: EASE_OUT, delay: on ? 0.12 : 0 }}
              >
                <SpecSheet spec={spec} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SpecSheet({ spec }: { spec: ProductSpec }) {
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#240643]/10">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#7c3aed]">COMMERCIAL GRADE</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#240643] mt-1">{spec.grade}</h3>
        </div>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#240643] hover:bg-[#7c3aed] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Request Official Datasheet</span>
        </a>
      </div>

      <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {spec.rows.map(({ label, value }) => (
          <div key={label} className="p-5 lg:p-4 xl:p-5 rounded-2xl bg-white border border-[#240643]/8 shadow-sm">
            <dt className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">{label}</dt>
            <dd className="mt-1.5 text-base font-bold text-[#240643]">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto pt-6">
        <div className="pt-5 border-t border-[#240643]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4b3e5e] font-mono">
          <span>{spec.testMethod ? `Standard Test Method: ${spec.testMethod}` : "Contact us for test reports and full details"}</span>
          <span className="text-[#7c3aed] font-semibold">✓ ISO 9001:2015 Process Certified</span>
        </div>
      </div>
    </>
  );
}
