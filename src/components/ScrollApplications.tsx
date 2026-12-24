import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EASE_OUT, Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { StageTabs, usePinned, useScrollStages } from "./scrollStages";

type Application = { label: string; tagline: string; desc: string; items: { name: string; detail: string }[]; note?: string };

type ScrollApplicationsProps = {
  label: string;
  heading: string;
  accent: string;
  text: string;
  tabs: Application[];
};

const PANEL = "rounded-3xl bg-[#1b0533] border border-white/15";
const ITEM = "p-4 lg:max-xl:p-3 rounded-2xl bg-white/5 border border-white/10";

/** Uses for a product. On large screens they hold in place and change as the page scrolls. */
export function ScrollApplications({ label, heading, accent, text, tabs }: ScrollApplicationsProps) {
  const pinned = usePinned();

  return (
    <section id="applications" className={`scroll-mt-20 bg-[#120224] text-white pt-24 sm:pt-32 ${pinned ? "pb-8" : "pb-24 sm:pb-32"}`}>
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <Reveal className="max-w-3xl">
          <SectionLabel tone="light">{label}</SectionLabel>
          <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-tight leading-[1.1]">
            {heading}{" "}
            <span className="block pb-[0.12em] text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-400">{accent}</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-purple-200/75 leading-relaxed">{text}</p>
        </Reveal>

        {pinned ? (
          <PinnedApplications tabs={tabs} />
        ) : (
          <>
            <ul className="mt-12 space-y-6">
              {tabs.map((tab) => (
                <li key={tab.label}>
                  <Reveal className={`${PANEL} p-6 sm:p-8`}>
                    <Intro tab={tab} />
                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {tab.items.map((item) => (
                        <li key={item.name} className={ITEM}>
                          <ItemText item={item} />
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              ))}
            </ul>
            <EnquiryLink />
          </>
        )}
      </div>
    </section>
  );
}

function PinnedApplications({ tabs }: { tabs: Application[] }) {
  const { trackRef, trackStyle, active, progress, goTo } = useScrollStages(tabs.length);
  // Long lists get a third column so the panel still fits on a short laptop screen
  const dense = tabs.some((tab) => tab.items.length > 6);

  return (
    <div ref={trackRef} style={trackStyle}>
      <div className="sticky top-0 flex h-screen flex-col justify-center pt-16">
        <StageTabs labels={tabs.map((tab) => tab.label)} active={active} progress={progress} onSelect={goTo} />

        {/* All stages share one cell, so the panel keeps the height of the tallest */}
        <div className={`${PANEL} mt-6 grid items-center p-6 xl:p-10`}>
          {tabs.map((tab, i) => {
            const on = active === i;
            const hidden = { opacity: 0, y: i < active ? -28 : 28 };
            const move = (delay: number) => ({ duration: on ? 0.45 : 0.2, ease: EASE_OUT, delay: on ? delay : 0 });
            return (
              <div key={tab.label} className={`[grid-area:1/1] grid grid-cols-12 items-center gap-8 xl:gap-12 ${on ? "" : "pointer-events-none"}`}>
                <motion.div className={dense ? "col-span-5 xl:col-span-4" : "col-span-5"} initial={false} animate={on ? { opacity: 1, y: 0 } : hidden} transition={move(0.12)}>
                  <Intro tab={tab} />
                </motion.div>
                <ul className={`col-span-7 grid grid-cols-2 gap-2 xl:gap-3 ${dense ? "xl:col-span-8 xl:grid-cols-3" : ""}`}>
                  {tab.items.map((item, n) => (
                    <motion.li key={item.name} className={ITEM} initial={false} animate={on ? { opacity: 1, y: 0 } : hidden} transition={move(0.16 + n * 0.04)}>
                      <ItemText item={item} />
                    </motion.li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <EnquiryLink />
      </div>
    </div>
  );
}

function Intro({ tab }: { tab: Application }) {
  return (
    <>
      <p className="text-sm text-purple-300">{tab.label}</p>
      <h3 className="mt-1 text-2xl sm:text-3xl lg:max-xl:text-2xl font-extrabold">{tab.tagline}</h3>
      <p className="mt-4 text-base text-purple-100/85 leading-relaxed">{tab.desc}</p>
      {tab.note && (
        <p className="mt-5 flex gap-3 text-[15px] font-medium text-purple-100">
          <CheckCircle2 className="mt-0.5 w-5 h-5 text-purple-300 flex-shrink-0" aria-hidden="true" />
          {tab.note}
        </p>
      )}
    </>
  );
}

function ItemText({ item }: { item: Application["items"][number] }) {
  return (
    <>
      <h4 className="text-base font-bold leading-snug">{item.name}</h4>
      <p className="mt-1 text-sm text-purple-200/75 leading-snug">{item.detail}</p>
    </>
  );
}

function EnquiryLink() {
  return (
    <a href="#enquiry" className="mt-6 inline-flex items-center gap-2 self-start text-[15px] font-semibold hover:text-purple-300 transition-colors">
      Ask about your application
      <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}
