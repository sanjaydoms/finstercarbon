import { ArrowButton } from "./ArrowButton";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { images } from "../data/siteContent";

export function Partnerships() {
  return (
    <section
      id="partnerships"
      className="w-full scroll-mt-28 bg-white text-[#240643] py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1360px] gap-12 px-6 sm:px-10 lg:px-12 lg:grid-cols-12 lg:gap-16 items-center">
        {/* Left Column: Text & CTA */}
        <div className="flex flex-col lg:col-span-6">
          <Reveal>
            <SectionLabel tone="dark">PARTNERSHIPS</SectionLabel>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-3 text-[clamp(2.3rem,4vw,3.6rem)] font-bold leading-[1.12] tracking-tight text-[#240643]">
              Stronger Industry Through Collaboration.
            </h2>
          </Reveal>

          <div className="mt-6 space-y-4">
            <Reveal delay={0.1}>
              <p className="text-xl leading-relaxed text-[#3b2354] font-medium">
                Meaningful progress comes from shared goals, technical understanding, and dependable partnerships.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="text-base sm:text-[17px] leading-relaxed text-[#5a4872]">
                We welcome conversations with organisations seeking to explore resource recovery, industrial collaboration, and more circular approaches to material utilisation.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="pt-4">
              <ArrowButton
                href="#contact"
                label="Explore a Partnership"
                variant="dark"
              />
            </Reveal>
          </div>
        </div>

        {/* Right Column: Visual Card */}
        <Reveal className="lg:col-span-6" delay={0.1}>
          <div className="relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/3] w-full overflow-hidden rounded-2xl bg-purple-50 shadow-lg border border-purple-100">
            <img
              src={images.partners}
              alt="Engineers collaborating over drawings and a tablet at an industrial facility"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}