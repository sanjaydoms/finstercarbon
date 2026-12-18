import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal, Wipe } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { operations } from "../data/siteContent";

export function Engineering() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-8%", "8%"]
  );

  return (
    <section
      id="operations"
      className="relative w-full scroll-mt-20 bg-[#120224] text-white overflow-hidden"
    >
      {/* ============================================================== */}
      {/* SINGLE CENTERED ZOOMED BRAND PATTERN (45% OPACITY, NO REPEAT) */}
      {/* ============================================================== */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center"
        aria-hidden="true"
      >
        {/* Single Centered, Zoomed Pattern - Exactly 45% Opacity, No Repeat */}
        <div
          className="absolute -inset-[15%] w-[130%] h-[130%]"
          style={{
            backgroundImage: "url('/brand-pattern-user.png')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
            backgroundSize: "cover",
            opacity: 0.10,
            mixBlendMode: "screen",
            filter: "invert(1) hue-rotate(240deg) brightness(0.95)",
          }}
        />

        {/* Soft edge gradient to ensure clean text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#120224]/50 via-transparent to-[#120224]/70" />
      </div>

      {/* Content Container (Layered above the pattern at z-10) */}
      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 pt-20 lg:pt-28">
        <Reveal>
          <SectionLabel tone="light">ENGINEERING &amp; OPERATIONS</SectionLabel>
        </Reveal>
        <Reveal delay={0.04}>
          <h2 className="mt-4 max-w-4xl text-[clamp(2.3rem,4.2vw,3.75rem)] font-bold leading-[1.1] tracking-tightest">
            Precision in Process.
            <span className="block text-purple-300/50">
              Purpose in Every Operation.
            </span>
          </h2>
        </Reveal>
      </div>

      <div
        ref={ref}
        className="relative z-10 mx-auto mt-12 max-w-[1360px] px-6 sm:px-10 lg:px-12"
      >
        <Wipe>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[21/9] shadow-xl border border-white/[0.08]">
          <motion.img
            style={{ y, transform: "translateZ(0)", willChange: "transform" }}
            src="/images/plant/storage-tanks.webp"
            alt="Storage tanks at the Finster Carbon plant with solar panels and hills behind"
            className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover object-[center_34%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120224]/60 via-transparent to-transparent" />
        </div>
        </Wipe>
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1360px] gap-12 px-6 sm:px-10 lg:px-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <Reveal className="lg:col-span-4">
          <p className="text-xl leading-relaxed text-purple-100/80">
            Strong industrial performance begins with disciplined execution. Our
            operational approach centres on process consistency,
            infrastructure, technical expertise, and continuous improvement.
          </p>
        </Reveal>
        <ul className="lg:col-span-7 lg:col-start-6">
          {operations.map((item, i) => (
            <li key={item} className="border-t border-white/10 last:border-b">
              <Reveal delay={i * 0.06} y={14}>
                <div className="flex items-baseline justify-between gap-6 py-6 lg:py-7 group cursor-default">
                  <span className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium tracking-tight text-white/95 group-hover:text-purple-300 transition-colors">
                    {item}
                  </span>
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#c084fc]/70 group-hover:bg-[#c084fc] group-hover:scale-125 transition-all"
                    aria-hidden="true"
                  />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}