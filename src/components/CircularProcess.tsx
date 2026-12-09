import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface StoryChapter {
  number: string;
  tag: string;
  headline: string;
  narrative: string;
  outcome: string;
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    number: "01",
    tag: "Collection",
    headline: "Every transformation starts somewhere.",
    narrative:
      "Long after a commercial tyre has crossed its final mile on the highway, its story is far from over. Our recovery network gathers end-of-life tyres from fleets and regional depots—diverting durable elastomer waste from landfills and bringing it back into purpose.",
    outcome: "Traceable Feedstock Intake",
  },
  {
    number: "02",
    tag: "Sorting & Processing",
    headline: "Preparing waste for a new purpose.",
    narrative:
      "Inside our facility, each tyre is inspected, debeaded, and guided through precision mechanical shredding. Bulky scrap becomes clean, uniform rubber chips while embedded steel wire and textile fibers are separated early in the line.",
    outcome: "Uniform Shredded Chip Feedstock",
  },
  {
    number: "03",
    tag: "Pyrolysis",
    headline: "Where waste becomes valuable resources.",
    narrative:
      "Inside continuous, oxygen-free reactors, shredded rubber undergoes controlled thermal depolymerization without combustion. Intense heat gently breaks long polymer chains into hydrocarbon vapour, non-condensable syngas, and solid carbon char.",
    outcome: "Zero-Combustion Closed Reactor",
  },
  {
    number: "04",
    tag: "Oil & Steel",
    headline: "Recovering value from every component.",
    narrative:
      "Hydrocarbon vapours condense into refined Tyre Pyrolysis Oil (TPO) for industrial thermal systems, self-generated syngas loops back to heat the plant, and high-tensile bead and belt steel is recovered clean for secondary steelmaking.",
    outcome: "Refined TPO & High-Tensile Steel",
  },
  {
    number: "05",
    tag: "Product Re-entry",
    headline: "Nothing goes to waste. The cycle continues.",
    narrative:
      "The remaining carbon char is milled, purified, and pelletized into ASTM-grade Recovered Carbon Black (rCB)—re-entering tyres, technical rubber, polymers, and coatings to displace virgin fossil carbon and close the industrial loop.",
    outcome: "ASTM-Grade Circular Carbon Black",
  },
];

export function CircularProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPinRef = useRef<HTMLDivElement>(null);
  const rightStoryRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      if (progressLineRef.current) {
        progressLineRef.current.style.transform = "scaleY(1)";
      }
      return;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop (lg+): Pin the left circular PNG diagram while the right story chapters scroll
      mm.add("(min-width: 1024px)", () => {
        if (leftPinRef.current && rightStoryRef.current) {
          ScrollTrigger.create({
            trigger: leftPinRef.current,
            start: "top 16%",
            endTrigger: rightStoryRef.current,
            end: "bottom 75%",
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });
        }

        // GPU-accelerated vertical progress line along the story chapters
        if (progressLineRef.current && rightStoryRef.current) {
          gsap.fromTo(
            progressLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: rightStoryRef.current,
                start: "top 65%",
                end: "bottom 75%",
                scrub: true,
                fastScrollEnd: true,
              },
            }
          );
        }

        // Subtle editorial focus reveal as each story chapter enters the reading zone
        chapterRefs.current.forEach((el) => {
          if (!el) return;
          gsap.fromTo(
            el,
            { opacity: 0.32, y: 12 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 78%",
                end: "top 44%",
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="circular-process"
      aria-label="The Finster Carbon Story — From Waste to Circular Resource"
      className="relative w-full bg-[#f8f6fc] text-[#240643] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      {/* Subtle ambient depth */}
      <div
        className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        {/* Editorial Intro Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-[#240643]/10">
          <div>
            <h2 className="text-[clamp(2.1rem,4.2vw,3.8rem)] font-black uppercase tracking-tight text-[#240643] leading-[1.04]">
              From Waste to{" "}
              <span className="text-[#7c3aed]">Circular Resource.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4b3e5e] max-w-md leading-relaxed">
            The five-chapter story of how an end-of-life tyre is reborn into circular carbon, distilled oil, and recovered steel.
          </p>
        </div>

        {/* Two-Column Editorial Layout: Static Transparent PNG (Left) + Scrolling Story Chapters (Right) */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT SIDE: Stationary Transparent PNG Diagram with subtle architectural halo */}
          <div className="lg:col-span-5 flex justify-center">
            <div
              ref={leftPinRef}
              className="relative w-full max-w-[430px] lg:max-w-[470px] flex flex-col items-center"
            >
              <img
                src="/images/finster-circular-process.png"
                alt="Finster Carbon 5-Stage Circular Process: Collection, Sorting & Processing, Pyrolysis, Oil & Steel, Product Re-entry"
                className="relative z-10 w-full h-auto object-contain select-none"
              />
            </div>
          </div>

          {/* RIGHT SIDE: Clean Editorial Storytelling Chapters */}
          <div
            ref={rightStoryRef}
            className="lg:col-span-7 relative pl-7 sm:pl-10 space-y-10 sm:space-y-12 lg:space-y-16 lg:pb-8"
          >
            {/* Base hairline track */}
            <div
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#240643]/10"
              aria-hidden="true"
            />
            {/* Scroll-drawn GPU violet progress line */}
            <div
              ref={progressLineRef}
              className="hidden lg:block absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#7c3aed] to-[#a855f7] origin-top will-change-transform"
              style={{ transform: "scaleY(0)" }}
              aria-hidden="true"
            />

            {STORY_CHAPTERS.map((chapter, idx) => (
              <article
                key={chapter.number}
                ref={(el) => {
                  chapterRefs.current[idx] = el;
                }}
                className="relative rounded-2xl bg-white/75 border border-[#240643]/[0.07] p-6 sm:p-8 lg:p-9 shadow-[0_12px_36px_rgba(36,6,67,0.04)] hover:bg-white hover:border-[#7c3aed]/25 transition-colors duration-300 will-change-transform"
              >
                {/* Crisp chapter marker node on the story line */}
                <span
                  className="absolute -left-[35px] sm:-left-[47px] top-9 h-3.5 w-3.5 rounded-full bg-[#7c3aed] ring-4 ring-[#f8f6fc] shadow-[0_0_0_1px_rgba(124,58,237,0.35)]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3.5">
                    <span className="text-3xl sm:text-4xl font-extralight tracking-tight text-[#7c3aed] leading-none">
                      {chapter.number}
                    </span>
                    <span className="text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#240643]/60">
                      {chapter.tag}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono font-medium text-[#7c3aed]/80">
                    — {chapter.outcome}
                  </span>
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl lg:text-[1.85rem] font-extrabold tracking-tight text-[#240643] leading-[1.16]">
                  {chapter.headline}
                </h3>

                <p className="mt-3.5 text-sm sm:text-[16px] leading-[1.75] text-[#4b3e5e]">
                  {chapter.narrative}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
