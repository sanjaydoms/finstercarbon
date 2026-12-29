import { ArrowUpRightIcon } from "lucide-react";
import { CountUp, Reveal } from "./Reveal";
import { ProductCircles } from "./ProductCircles";
import { SectionLabel } from "./SectionLabel";
import { companyStats } from "../data/siteContent";

export function About() {
  return (
    <section
      id="about"
      className="relative w-full scroll-mt-20 bg-[#120224] text-white overflow-hidden py-20 lg:py-28"
    >
      {/* Subtle Ambient Brand Pattern Atmosphere across the overall section */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center"
        aria-hidden="true"
      >
        {/* Full-coverage, seamless centered brand pattern (no repeating tile seams or box cutoffs) */}
        <div
          className="absolute -inset-[10%] w-[120%] h-[120%]"
          style={{
            backgroundImage: "url('/brand-pattern-user.png')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center center",
            backgroundSize: "cover",
            opacity: 0.085,
            mixBlendMode: "screen",
            filter: "invert(1) hue-rotate(240deg) brightness(0.95)",
          }}
        />
        {/* Balanced radial & vertical vignettes to preserve crisp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#120224] via-transparent to-[#120224]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120224]/50 via-transparent to-[#120224]/50" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionLabel tone="light">ABOUT FINSTER CARBON</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.3rem,4vw,3.75rem)] font-bold tracking-tight text-white leading-[1.12]">
                Built on Industrial Expertise.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-400">
                  Focused on What&apos;s Next.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-base sm:text-[17.5px] leading-relaxed text-purple-200/80">
                Founded in 1957 in the USA and in 2009 in India, we are the
                world&apos;s largest vertically integrated tyre recycling
                company. Our fleet collects end-of-life tyres and converts them
                into sustainable raw materials.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex items-center">
                <a
                  href="#statement"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#7c3aed] pl-7 pr-2.5 py-2 text-[14.5px] font-medium text-white shadow-lg shadow-purple-900/40 transition-all duration-300 hover:bg-[#6d28d9] active:scale-95"
                >
                  <span>Explore our story</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRightIcon className="h-4 w-4 stroke-[2.25]" />
                  </span>
                </a>
              </div>
            </Reveal>

            {/* Company Metrics (from the live finstercarbon.com home page) */}
            <Reveal delay={0.22}>
              <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 gap-x-8 gap-y-7">
                {companyStats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`border-l-2 pl-4 ${i % 2 ? "border-[#c084fc]/40" : "border-white/20"}`}
                  >
                    <span
                      className={`text-2xl sm:text-3xl font-bold tracking-tight ${i % 2 ? "text-[#c084fc]" : "text-white"}`}
                    >
                      <CountUp value={stat.value} />
                    </span>
                    <p className="mt-1 text-xs sm:text-sm text-white font-semibold">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs text-purple-200/70 leading-snug">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: the six products */}
          <div className="lg:col-span-6">
            <ProductCircles />
          </div>
        </div>
      </div>
    </section>
  );
}