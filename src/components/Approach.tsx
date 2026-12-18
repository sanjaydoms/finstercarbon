import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { approachStages } from "../data/siteContent";

export function Approach() {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ["start 60%", "end 80%"] });
  const draw1 = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
  const draw2 = useTransform(scrollYProgress, [0.35, 0.65], [0, 1]);
  const draw3 = useTransform(scrollYProgress, [0.65, 1], [0, 1]);
  const stage01 = approachStages[0];
  const stage02 = approachStages[1];
  const stage03 = approachStages[2];
  const stage04 = approachStages[3];

  return (
    <section
      id="approach"
      className="w-full scroll-mt-28 bg-[#faf9fc] text-[#22053d] py-20 sm:py-24 lg:py-28 relative overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 relative">
        {/* Mobile Header (visible only on mobile/tablet) */}
        <div className="lg:hidden mb-12 text-left">
          <Reveal>
            <SectionLabel tone="dark">OUR APPROACH</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-[clamp(2.2rem,6vw,3.2rem)] font-extrabold tracking-tight text-[#2b0848] leading-[1.08] uppercase">
              FROM END-OF-LIFE
              <br />
              <span className="text-[#7c3aed]">TO NEW POSSIBILITIES.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base leading-relaxed text-[#4b3e5e]">
              We see potential where others see the end of a lifecycle.
              Through a structured approach to resource recovery, we work
              to support the transition towards more circular industrial
              systems.
            </p>
          </Reveal>
        </div>

        {/* Desktop Asymmetric Stepped Process Grid */}
        <div ref={gridRef} className="relative">
          {/* Desktop Dashed Process Connector SVG Path */}
          <svg
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1000 1150"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Mask that draws the dashed path from card to card as the visitor scrolls */}
            <mask id="approach-draw" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1150">
              <motion.path d="M 440 130 H 710 Q 740 130 740 160 V 220" fill="none" stroke="#fff" strokeWidth="12" style={{ pathLength: draw1 }} />
              <motion.path d="M 740 440 V 590" fill="none" stroke="#fff" strokeWidth="12" style={{ pathLength: draw2 }} />
              <motion.path d="M 740 810 V 870 Q 740 900 710 900 H 440" fill="none" stroke="#fff" strokeWidth="12" style={{ pathLength: draw3 }} />
            </mask>
            <g mask={reduce ? undefined : "url(#approach-draw)"}>
            {/* Step 01 to Step 02: Exits right of Card 01, turns down into Card 02 */}
            <path
              d="M 440 130 H 710 Q 740 130 740 160 V 220"
              fill="none"
              stroke="#c084fc"
              strokeWidth="2.5"
              strokeDasharray="7 7"
              opacity="0.85"
            />
            {/* Step 02 to Step 03: Straight vertical dashed line */}
            <path
              d="M 740 440 V 590"
              fill="none"
              stroke="#c084fc"
              strokeWidth="2.5"
              strokeDasharray="7 7"
              opacity="0.85"
            />
            {/* Step 03 to Step 04: Exits bottom of Card 03, turns left into Card 04 */}
            <path
              d="M 740 810 V 870 Q 740 900 710 900 H 440"
              fill="none"
              stroke="#c084fc"
              strokeWidth="2.5"
              strokeDasharray="7 7"
              opacity="0.85"
            />
            </g>
          </svg>

          {/* Mobile & Tablet Sequential Process Flow (01 -> 02 -> 03 -> 04 in order) */}
          <div className="lg:hidden flex flex-col gap-6 sm:gap-8 relative z-10">
            <Reveal delay={0.05}>
              <ProcessStepCard stage={stage01} moleculeCount={1} />
            </Reveal>
            <div className="flex justify-center -my-1 sm:-my-2">
              <div className="w-0.5 h-6 sm:h-8 border-l-2 border-dashed border-[#c084fc]" />
            </div>

            <Reveal delay={0.1}>
              <ProcessStepCard stage={stage02} moleculeCount={2} />
            </Reveal>
            <div className="flex justify-center -my-1 sm:-my-2">
              <div className="w-0.5 h-6 sm:h-8 border-l-2 border-dashed border-[#c084fc]" />
            </div>

            <Reveal delay={0.15}>
              <ProcessStepCard stage={stage03} moleculeCount={3} />
            </Reveal>
            <div className="flex justify-center -my-1 sm:-my-2">
              <div className="w-0.5 h-6 sm:h-8 border-l-2 border-dashed border-[#c084fc]" />
            </div>

            <Reveal delay={0.2}>
              <ProcessStepCard stage={stage04} moleculeCount={4} isLoop />
            </Reveal>
          </div>

          {/* Desktop Stepped 2-Column Process Grid (Matches reference design) */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-x-14 xl:gap-x-20 gap-y-16 relative z-10">
            {/* LEFT COLUMN: Card 01 + Big Headline + Card 04 */}
            <div className="flex flex-col gap-16">
              {/* Card 01: Resource Collection */}
              <Reveal delay={0.05}>
                <ProcessStepCard stage={stage01} moleculeCount={1} />
              </Reveal>

              {/* Desktop Headline & Description */}
              <div className="flex flex-col justify-center py-6 pr-4">
                <Reveal delay={0.1}>
                  <SectionLabel tone="dark">OUR APPROACH</SectionLabel>
                </Reveal>

                <Reveal delay={0.15}>
                  <h2 className="mt-4 text-[clamp(2.4rem,3.8vw,3.6rem)] font-extrabold tracking-tight text-[#2b0848] leading-[1.08] uppercase">
                    FROM END-OF-LIFE
                    <br />
                    <span className="text-[#7c3aed]">TO NEW POSSIBILITIES.</span>
                  </h2>
                </Reveal>

                <Reveal delay={0.2}>
                  <p className="mt-6 text-base sm:text-[16.5px] leading-relaxed text-[#4b3e5e] max-w-md">
                    We see potential where others see the end of a lifecycle.
                    Through a structured approach to resource recovery, we work
                    to support the transition towards more circular industrial
                    systems.
                  </p>
                </Reveal>
              </div>

              {/* Card 04: Circular Value */}
              <Reveal delay={0.25}>
                <ProcessStepCard stage={stage04} moleculeCount={4} isLoop />
              </Reveal>
            </div>

            {/* RIGHT COLUMN: Offset Card 02 + Card 03 */}
            <div className="flex flex-col gap-16 pt-32 xl:pt-36">
              {/* Card 02: Preparation */}
              <Reveal delay={0.15}>
                <ProcessStepCard stage={stage02} moleculeCount={2} />
              </Reveal>

              {/* Card 03: Transformation */}
              <Reveal delay={0.2}>
                <ProcessStepCard stage={stage03} moleculeCount={3} />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Individual Process Card matching the reference layout:
 * - Top-left: Stage numeral (e.g. 01, 02)
 * - Top-right: Circular halo badge with atomic molecule graphic
 * - Title in vibrant green/purple accent font
 * - Clean descriptive body copy
 */
function ProcessStepCard({
  stage,
  moleculeCount,
  isLoop = false,
}: {
  stage: { number: string; title: string; description: string };
  moleculeCount: 1 | 2 | 3 | 4;
  isLoop?: boolean;
}) {
  return (
    <div className="relative bg-white rounded-2xl sm:rounded-3xl p-8 sm:p-9 shadow-[0_4px_24px_rgba(43,8,72,0.05)] border border-[#2b0848]/10 hover:border-[#7c3aed]/35 hover:shadow-[0_12px_36px_rgba(124,58,237,0.08)] transition-all duration-300 group max-w-lg w-full">
      {/* Top Row: Circular Molecule Badge */}
      <div className="flex items-start justify-between">
        {/* Circular Glowing Emblem Badge matching reference */}
        <div className="w-13 h-13 rounded-full bg-[#f6efff] border border-[#e4d4fb] flex items-center justify-center shadow-sm ring-4 ring-[#fbf8fe] group-hover:scale-105 transition-transform duration-300">
          <MoleculeBadge count={moleculeCount} />
        </div>
      </div>

      {/* Stage Title */}
      <h3 className="mt-6 text-xl sm:text-[22px] font-bold text-[#7c3aed] tracking-tight">
        {stage.title}
      </h3>

      {/* Stage Description */}
      <p className="mt-3 text-sm sm:text-[15.5px] leading-relaxed text-[#4b3e5e]">
        {stage.description}
      </p>

      {/* Subtle bottom indicator for circular closed-loop */}
      {isLoop && (
        <div className="mt-5 pt-4 border-t border-[#2b0848]/6 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#7c3aed] uppercase">
          <span className="w-2 h-2 rounded-full bg-[#7c3aed]" />
          Closed Loop Circular Economy
        </div>
      )}
    </div>
  );
}

/**
 * Reusable Molecule Badge for the circular icon:
 * Renders 1, 2, 3, or 4 of the reference atom molecules
 * (outer ring, inner solid nucleus, and electron bead at 10:30 o'clock)
 */
function MoleculeBadge({ count }: { count: 1 | 2 | 3 | 4 }) {
  // Stage 01: Exactly 1 single atom molecule
  if (count === 1) {
    return (
      <svg viewBox="0 0 48 48" className="w-8 h-8 select-none" aria-label="1 Molecule">
        <SingleAtom cx={24} cy={24} r={14} />
      </svg>
    );
  }

  // Stage 02: 2 atom molecules connected with covalent bond
  if (count === 2) {
    return (
      <svg viewBox="0 0 48 48" className="w-8 h-8 select-none" aria-label="2 Molecules">
        <line
          x1="15"
          y1="24"
          x2="33"
          y2="24"
          stroke="#2b0848"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <SingleAtom cx={15} cy={24} r={9.5} />
        <SingleAtom cx={33} cy={24} r={9.5} />
      </svg>
    );
  }

  // Stage 03: 3 atom molecules in connected transformation triad
  if (count === 3) {
    return (
      <svg viewBox="0 0 48 48" className="w-8 h-8 select-none" aria-label="3 Molecules">
        <polygon
          points="24,14 14,33 34,33"
          fill="none"
          stroke="#2b0848"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <SingleAtom cx={24} cy={14} r={8} />
        <SingleAtom cx={14} cy={33} r={8} />
        <SingleAtom cx={34} cy={33} r={8} />
      </svg>
    );
  }

  // Stage 04: 4 atom molecules in closed circular loop ring
  return (
    <svg viewBox="0 0 48 48" className="w-8 h-8 select-none" aria-label="4 Molecules">
      <polygon
        points="24,12 36,24 24,36 12,24"
        fill="none"
        stroke="#2b0848"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle
        cx={24}
        cy={24}
        r={7}
        fill="none"
        stroke="#7c3aed"
        strokeWidth="1"
        strokeDasharray="2 2"
        opacity={0.65}
      />
      <SingleAtom cx={24} cy={12} r={6.8} />
      <SingleAtom cx={36} cy={24} r={6.8} />
      <SingleAtom cx={24} cy={36} r={6.8} />
      <SingleAtom cx={12} cy={24} r={6.8} />
    </svg>
  );
}

/**
 * Pure Single Atom Molecule:
 * Outer orbital ring, solid inner nucleus, and electron bead at ~10:30 o'clock (-130°)
 */
function SingleAtom({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const angleRad = (-130 * Math.PI) / 180;
  const beadX = cx + r * Math.cos(angleRad);
  const beadY = cy + r * Math.sin(angleRad);
  const strokeWidth = Math.max(1.8, r * 0.17);
  const nucleusRadius = r * 0.52;
  const beadRadius = Math.max(1.9, r * 0.22);

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="#ffffff"
        stroke="#2b0848"
        strokeWidth={strokeWidth}
      />
      <circle cx={cx} cy={cy} r={nucleusRadius} fill="#2b0848" />
      <circle cx={beadX} cy={beadY} r={beadRadius} fill="#2b0848" />
    </g>
  );
}