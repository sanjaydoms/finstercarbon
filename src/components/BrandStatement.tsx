import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { images } from "../data/siteContent";

export function BrandStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-6%", "6%"]
  );

  return (
    <section id="statement" className="w-full bg-white text-[#22053d] scroll-mt-28 py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Narrative */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal>
              <SectionLabel tone="dark">OUR PURPOSE</SectionLabel>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="mt-3 text-[clamp(2.3rem,4vw,3.6rem)] font-bold leading-[1.12] tracking-tight text-[#240643]">
                Rethinking Resources.
                <span className="block text-[#7c3aed]">Redefining Possibilities.</span>
              </h2>
            </Reveal>

            <div className="mt-8 space-y-5 text-base sm:text-[17px] leading-relaxed text-[#4b3e5e]">
              <Reveal delay={0.1}>
                <p>
                  Industrial progress requires a different perspective. At Finster
                  Carbon, we believe resource recovery and responsible industrial
                  practices can help create new possibilities for a more
                  circular future.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  Our approach brings together process expertise, operational
                  discipline, and a long-term commitment to resource efficiency.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right Column: Visual Card */}
          <div ref={ref} className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/3] w-full overflow-hidden rounded-2xl bg-purple-50 shadow-lg border border-purple-100">
                <motion.img
                  style={{ y, transform: "translateZ(0)", willChange: "transform" }}
                  src={images.brand}
                  alt="Engineer reviewing precision mechanical engineering blueprints and technical machinery schematics"
                  className="h-[114%] w-full object-cover -translate-y-[7%]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}