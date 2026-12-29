import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

/** Home hero: the tyre story video on a loop. */
export function HomeHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" aria-label="Finster Carbon Hero" className="relative min-h-[max(100svh,680px)] flex flex-col justify-center overflow-hidden pt-28 pb-16">
      <video
        autoPlay={!reduceMotion}
        loop
        muted
        playsInline
        preload="metadata"
        poster="/images/hero/tyre-story.webp"
        aria-label="The journey of a tyre: collection, processing at Finster Carbon, and new products"
        disablePictureInPicture
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/tyre-story.mp4" type="video/mp4" />
      </video>

      {/* Light shading only behind the text and the menu, so the video stays clearly visible */}
      <div className="absolute inset-0 bg-[#120224]/60 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#120224]/85 sm:via-[#120224]/40 sm:to-transparent pointer-events-none z-[1]" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#120224]/85 to-transparent pointer-events-none z-[1]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#120224] to-transparent pointer-events-none z-[1]" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 w-full my-auto">
        <div className="max-w-3xl">
          <Reveal delay={0.06}>
            <h1 className="text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold tracking-tight text-white leading-[1.06]">
              Engineering a More{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-[#c084fc]">
                Circular Future.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 text-lg sm:text-xl leading-relaxed text-white/90 max-w-2xl">
              Building a future where industrial expertise and responsible resource management come together to create lasting value.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#circular-process"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#7c3aed] px-8 py-4 text-sm font-semibold tracking-wide text-white hover:bg-[#6d28d9] transition-all duration-300 shadow-lg shadow-purple-600/30"
              >
                <span>Discover Our Process</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/35 px-7 py-4 text-sm font-semibold text-white hover:bg-black/50 transition-colors"
              >
                Explore Our Story
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
