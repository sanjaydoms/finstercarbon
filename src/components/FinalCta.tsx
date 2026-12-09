import { ArrowButton } from "./ArrowButton";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { contactDetails, images } from "../data/siteContent";
import { MailIcon, PhoneIcon } from "lucide-react";

export function FinalCta() {
  return (
    <section
      id="contact"
      className="relative w-full scroll-mt-20 overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(130% 100% at 50% 20%, #58128c 0%, #360759 40%, #1a032f 75%, #10011e 100%)",
      }}
    >
      <img
        src={images.cta}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#10011e] via-[#1a032f]/80 to-transparent"
        aria-hidden="true"
      />

      {/* Atmospheric purple glow (optimized radial gradient) */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(168, 85, 247, 0.22) 0%, transparent 70%)", transform: "translateZ(0)" }}
        aria-hidden="true"
      />

      {/* Subtle ambient logo icon outline stroke watermark */}
      <div
        className="absolute top-1/2 right-[2%] lg:right-[6%] -translate-y-[48%] w-[380px] sm:w-[480px] lg:w-[580px] aspect-square pointer-events-none opacity-[0.14] select-none mix-blend-screen"
        style={{
          backgroundImage: "url('/logo-icon-stroke-purple.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "contain",
          maskImage: "radial-gradient(circle at 50% 50%, black 40%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 40%, transparent 80%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[60vh] sm:min-h-[72vh] lg:min-h-[80vh] max-w-[1360px] flex-col justify-end px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-28">
        <Reveal>
          <SectionLabel tone="light">GET IN TOUCH</SectionLabel>
          <h2 className="mt-4 max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] font-bold leading-[1.04] tracking-tight text-white">
            Let&apos;s Shape What&apos;s Next.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-white/15 pt-10 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.06} className="lg:col-span-6">
            <p className="text-xl leading-relaxed text-white/90">
              The future of industry depends on how we approach the resources,
              processes, and possibilities in front of us.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-purple-200/70">
              Start a conversation with Finster Carbon to explore how we can
              move forward together.
            </p>

            <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/80">
              <a
                href={`mailto:${contactDetails.email}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <MailIcon className="h-4 w-4 text-[#c084fc]" />
                {contactDetails.email}
              </a>
              <a
                href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <PhoneIcon className="h-4 w-4 text-[#c084fc]" />
                {contactDetails.phone}
              </a>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="lg:col-span-4 lg:col-start-9 lg:self-end lg:justify-self-end"
          >
            <ArrowButton
              href={`mailto:${contactDetails.email}`}
              label="Contact Our Team"
              variant="accent"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}