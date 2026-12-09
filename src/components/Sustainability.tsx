import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowButton } from "./ArrowButton";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { images } from "../data/siteContent";

export function Sustainability() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ?
    ["inset(0% 0% 0% 0% round 32px)", "inset(0% 0% 0% 0% round 32px)"] :
    ["inset(10% 7% 10% 7% round 120px)", "inset(0% 0% 0% 0% round 32px)"]
  );

  return (
    <section id="sustainability" className="relative z-10 w-full scroll-mt-20 rounded-t-[40px] bg-ivory text-charcoal lg:-mt-10 lg:rounded-t-[64px]">
      <div className="mx-auto max-w-[1440px] px-6 pt-24 text-center md:px-10 lg:px-16 lg:pt-36">
        <Reveal className="flex justify-center">
          <SectionLabel>Sustainability</SectionLabel>
        </Reveal>
        <Reveal delay={0.04}>
          <h2 className="mx-auto mt-8 max-w-5xl text-[clamp(2.75rem,6.4vw,6.75rem)] font-medium leading-[0.96] tracking-tightest">Progress That Respects Resources.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-charcoal/70">
            A more sustainable industrial future begins with better resource decisions. Finster Carbon&apos;s circular-economy approach places resource recovery, responsible operations, and resource efficiency at the centre of the conversation.
          </p>
        </Reveal>
      </div>

      <div ref={ref} className="mx-auto mt-16 max-w-[1600px] px-4 md:px-6 lg:mt-20">
        <motion.div style={{ clipPath }} className="overflow-hidden">
          <img src={images.sustainability} alt="Green river valley at golden hour with a low-profile facility in the distance" className="aspect-[4/3] w-full object-cover sm:aspect-[21/9]" />
        </motion.div>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-20 md:px-10 lg:grid-cols-12 lg:px-16 lg:py-28">
        <Reveal className="lg:col-span-6">
          <p className="text-xl leading-relaxed text-charcoal md:text-2xl">
            Our focus is on creating a framework for industrial progress that considers both operational requirements and the responsible use of resources.
          </p>
        </Reveal>
        <Reveal delay={0.06} className="lg:col-span-4 lg:col-start-9 lg:self-end lg:justify-self-end">
          <ArrowButton href="#contact" label="Our Sustainability Commitment" variant="dark" />
        </Reveal>
      </div>
    </section>);

}