import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { Reveal, Wipe } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { FinalCta } from "../components/FinalCta";
import { EventsPhotoWall } from "../components/EventsPhotoWall";
import { HeroOverlay } from "../components/HeroOverlay";
import { csrActivities } from "../data/csr";
import { pastEvents } from "../data/events";

export function EventsPage() {
  return (
    <div className="w-full bg-[#120224] text-white">
      {/* ============================================================== */}
      {/* 01. HERO SECTION                                               */}
      {/* ============================================================== */}
      <section className="relative min-h-[75vh] lg:min-h-[85vh] flex items-center justify-center overflow-hidden pt-28 pb-20">
        <EventsPhotoWall />
        <HeroOverlay />

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 w-full">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="light">EVENTS &amp; INDUSTRY PRESENCE</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-5 text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold tracking-tight text-white leading-[1.06]">
                Conversations That Shape the{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-[#c084fc]">
                  Future of Materials.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-white/90 max-w-2xl">
                From industry exhibitions to global material conferences, we connect with the people shaping the future of resource recovery.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#plastindia"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#7c3aed] px-8 py-4 text-sm font-semibold tracking-wide text-white hover:bg-[#6d28d9] transition-all duration-300 shadow-lg shadow-purple-600/30"
                >
                  <span>See Our Events</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 02b. PLASTINDIA 2026 (client's own stall photos)               */}
      {/* ============================================================== */}
      <section id="plastindia" className="bg-white py-24 sm:py-32 text-[#240643] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <Reveal className="max-w-3xl">
            <SectionLabel tone="dark">EXHIBITION</SectionLabel>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Our Stall at Plastindia 2026</h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4b3e5e]">
              We met visitors from the plastics and rubber industries to talk about recovered carbon black and black masterbatch.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-[#4b3e5e]">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#7c3aed]" />
                5–10 February 2026
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#7c3aed]" />
                Bharat Mandapam, New Delhi
              </span>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-2">
            <Wipe className="md:col-span-2 md:row-span-2">
              <img src="/images/events/plastindia-2026-team.webp" alt="The Finster team at the Plastindia 2026 stall" className="aspect-[4/3] w-full rounded-3xl object-cover" />
            </Wipe>
            <Wipe delay={0.1}>
              <img src="/images/events/plastindia-2026-stall.webp" alt="Three team members at the Finster Black stall" className="aspect-[4/3] md:aspect-auto h-full w-full rounded-3xl object-cover" />
            </Wipe>
            <Wipe delay={0.2}>
              <img src="/images/events/plastindia-2026-meeting.webp" alt="The team meeting a visitor beside the black masterbatch display" className="aspect-[4/3] md:aspect-auto h-full w-full rounded-3xl object-cover" />
            </Wipe>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 04. PAST EVENTS & EXHIBITIONS                                  */}
      {/* ============================================================== */}
      <section className="relative pb-24 sm:pb-32 bg-white text-[#240643]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel tone="dark">PAST EVENTS</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#240643]">
                Past Events &amp; Exhibitions
              </h2>
            </Reveal>
          </div>

          {pastEvents.map((event) => (
            <div key={event.title} className="mt-10 rounded-3xl border border-[#240643]/10 bg-[#faf9fc] p-5 sm:p-10">
              <Reveal>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{event.title}</h3>
                {event.place && (
                  <p className="mt-3 flex items-center gap-2 text-[15px] font-medium text-[#4b3e5e]">
                    <MapPin className="w-4 h-4 text-[#7c3aed]" />
                    {event.place}
                  </p>
                )}
              </Reveal>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {event.images.map((image, i) => (
                  <Wipe key={image.src} delay={0.1 * i} className={i === 0 && event.images.length % 2 ? "md:col-span-2" : ""}>
                    <img src={image.src} alt={image.alt} width={1200} height={900} className={`${event.aspect ?? "aspect-[4/3]"} w-full rounded-2xl object-cover ${i === 0 && event.images.length % 2 ? "md:aspect-[2/1]" : ""}`} />
                  </Wipe>
                ))}
              </div>
            </div>
          ))}

          <Reveal delay={0.1}>
            <div className="mt-10 rounded-3xl border border-[#240643]/10 bg-[#faf9fc] p-8 sm:p-10">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">K Fair</h3>
              <p className="mt-3 flex items-center gap-2 text-[15px] font-medium text-[#4b3e5e]">
                <MapPin className="w-4 h-4 text-[#7c3aed]" />
                Düsseldorf, Germany
              </p>
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4b3e5e]">
                The international trade fair for plastics and rubber.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 04b. CSR preview; full details are on the CSR page              */}
      {/* ============================================================== */}
      <section id="csr" className="relative py-24 sm:py-28 bg-[#faf9fc] text-[#240643] scroll-mt-24 border-t border-[#240643]/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel tone="dark">CSR</SectionLabel>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">Corporate Social Responsibility</h2>
            </div>
            <a
              href="#/csr"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#7c3aed] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#6d28d9] transition-colors"
            >
              See All Our CSR Work
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {csrActivities.slice(0, 3).map((a, i) => (
              <Reveal key={a.title} delay={0.06 * i} className="h-full">
                <a href="#/csr" className="group block h-full overflow-hidden rounded-3xl bg-white border border-[#240643]/10 hover:border-[#7c3aed]/40 hover:shadow-xl transition-all duration-300">
                  <img src={a.images[0].src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  <div className="p-6">
                    <p className="text-sm font-semibold text-[#7c3aed]">{a.date}</p>
                    <h3 className="mt-1.5 text-xl font-bold leading-snug group-hover:text-[#7c3aed] transition-colors">{a.title}</h3>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 05. FINAL CTA                                                  */}
      {/* ============================================================== */}
      <FinalCta
        heading="Meet Us. Exchange Ideas. Create Possibilities."
        text="Book an in-person meeting with our technical leadership."
        href="#contact"
        label="Connect With Our Team"
      />
    </div>
  );
}
