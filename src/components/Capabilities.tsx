import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { capabilities } from "../data/siteContent";

export function Capabilities() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 60%", "end 70%"] });

  // Rich progressive violet palette for the circular step badges
  const badgeColors = [
    "bg-[#1b0430]", // Capability 1: Deepest carbon plum
    "bg-[#361259]", // Capability 2: Rich royal violet
    "bg-[#5b21b6]", // Capability 3: Vivid imperial purple
    "bg-[#7c3aed]", // Capability 4: Bright electric violet
  ];

  return (
    <section
      id="capabilities"
      className="relative w-full scroll-mt-28 bg-white overflow-hidden"
    >
      {/* Full-width Split Background on Desktop */}
      <div
        className="hidden lg:block absolute inset-y-0 left-0 w-[42%] bg-[#120224] z-0"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute inset-y-0 right-0 w-[58%] bg-white z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[700px]">
          {/* LEFT SIDE (Dark Theme Panel) */}
          <div className="lg:col-span-5 bg-[#120224] lg:bg-transparent px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-28 flex flex-col justify-center">
            <div className="lg:sticky lg:top-36 lg:max-w-md">
              <Reveal>
                <SectionLabel tone="light">CORE CAPABILITIES</SectionLabel>
              </Reveal>

              <Reveal delay={0.05}>
                <h2 className="mt-4 text-[clamp(2.4rem,4.2vw,3.6rem)] font-bold leading-[1.12] tracking-tight text-white">
                  The Foundations of
                  <br />
                  Responsible Industry.
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-purple-200/75">
                  A structured approach to industrial processes, infrastructure,
                  and continuous improvement.
                </p>
              </Reveal>
            </div>
          </div>

          {/* RIGHT SIDE (Light Theme Panel with Overlapping Split Circular Badges) */}
          <div ref={trackRef} className="lg:col-span-7 bg-white px-6 sm:px-10 lg:pl-16 lg:pr-12 py-14 sm:py-18 lg:py-28 relative">
            {/* Desktop Center Boundary Vertical Line */}
            <div
              className="hidden lg:block absolute left-0 top-20 bottom-20 w-1 bg-[#2b0848]/25 -translate-x-1/2 z-0"
              aria-hidden="true"
            />

            {/* Progress line that fills as the visitor scrolls down the list */}
            <motion.div
              className="absolute left-[48px] sm:left-[72px] lg:left-0 top-20 bottom-20 w-0.5 lg:w-1 origin-top bg-[#7c3aed] z-0"
              style={{ x: "-50%", scaleY: reduce ? 1 : scrollYProgress }}
              aria-hidden="true"
            />

            {/* Mobile & Tablet Vertical Track Line (mathematically centered on badges) */}
            <div
              className="lg:hidden absolute left-[48px] sm:left-[72px] -translate-x-1/2 top-20 bottom-20 w-0.5 bg-[#2b0848]/15 z-0"
              aria-hidden="true"
            />

            {/* Capabilities List */}
            <div className="relative z-10 flex flex-col gap-10 sm:gap-14 lg:gap-16">
              {capabilities.map((item, i) => (
                <div key={item.title} className="relative flex items-center">
                  <Reveal delay={i * 0.08} className="w-full">
                    <div className="flex items-start lg:items-center gap-4 sm:gap-8 group">
                      {/* Split Circular Badge (Centered on track line across all devices) */}
                      <div className="relative flex-shrink-0 lg:-ml-16 lg:-translate-x-1/2 z-10">
                        <div
                          className={`w-12 h-12 sm:w-16 sm:h-16 lg:w-[72px] lg:h-[72px] rounded-full ${
                            badgeColors[i % badgeColors.length]
                          } ring-4 ring-white shadow-[0_6px_20px_rgba(43,8,72,0.12)] flex items-center justify-center text-white font-semibold text-base sm:text-xl select-none group-hover:scale-105 transition-transform duration-300`}
                        >
                          <span className="h-3 w-3 sm:h-4 sm:w-4 rounded-full bg-white/90" aria-hidden="true" />
                        </div>
                      </div>

                      {/* Content Block */}
                      <div className="flex-1 pt-1 sm:pt-2 lg:pt-0">
                        <h3 className="text-xl sm:text-[25px] font-bold tracking-tight text-[#160226] group-hover:text-[#7c3aed] transition-colors duration-200">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-base sm:text-[16.5px] leading-relaxed text-[#4b3e5e] max-w-xl">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}