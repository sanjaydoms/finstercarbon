import { useState } from "react";
import { ArrowUpRight, Calendar, MapPin, Award } from "lucide-react";
import { Reveal, SectionRise, Wipe } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { FinalCta } from "../components/FinalCta";
import { csrActivities } from "../data/csr";
import { images } from "../data/siteContent";

export function EventsPage() {
  const [filter, setFilter] = useState("all");

  const upcomingEvents = [
    {
      title: "MRAI International Material Recycling Conference 2026",
      category: "awards",
      date: "February 12–14, 2026",
      location: "Goa, India",
      role: "Keynote Speaker & Award Recipient",
      desc: "Finster Carbon honored with the Tyre Recycling Excellence Award 2026 for pioneering continuous closed-loop pyrolysis and ASTM rCB commercialisation.",
      badge: "Industry Honors",
    },
    {
      title: "IFAT Munich 2026 — World's Leading Environmental Trade Fair",
      category: "exhibitions",
      date: "May 4–8, 2026",
      location: "Messe München, Germany",
      role: "Exhibitor & Innovation Hall Panelist",
      desc: "Showcasing high-purity secondary carbon black compounds and zero-flaring pyrolysis engineering for international European compounders.",
      badge: "Hall B4 • Booth 312",
    },
    {
      title: "THE TIRE COLOGNE 2026",
      category: "exhibitions",
      date: "June 9–11, 2026",
      location: "Koelnmesse, Cologne, Germany",
      role: "Circular Materials Sponsor",
      desc: "Connecting with global tyre OEMs and tier-1 compounders to establish certified closed-loop circular feedstock programs.",
      badge: "Hall 7 • Stand D040",
    },
  ];

  const pastEvents = [
    {
      title: "Tyre Recycling Excellence Awards 2025",
      type: "awards",
      year: "2025",
      location: "Mumbai, India",
      image: images.partners,
      summary: "Recognized as Best-in-Class Secondary Carbon Recovery Operator by Indian Polymer Association.",
    },
    {
      title: "Global Circular Plastics Summit",
      type: "seminars",
      year: "2025",
      location: "Singapore",
      image: images.engineering,
      summary: "Technical presentation on ASTM D1765 equivalent recovery tolerances from end-of-life radial tyres.",
    },
    {
      title: "Circular Metallurgy & Smelting Forum",
      type: "conferences",
      year: "2024",
      location: "Düsseldorf, Germany",
      image: images.brand,
      summary: "Showcasing high-tensile recovered steel wire performance across European electric arc furnace operators.",
    },
  ];

  const filteredUpcoming =
    filter === "all"
      ? upcomingEvents
      : upcomingEvents.filter((e) => e.category === filter);

  return (
    <div className="w-full bg-[#120224] text-white">
      {/* ============================================================== */}
      {/* 01. HERO SECTION                                               */}
      {/* ============================================================== */}
      <section className="relative min-h-[75vh] lg:min-h-[85vh] flex items-center justify-center overflow-hidden pt-28 pb-20">
        <img
          src={images.partners}
          alt="Finster Carbon Industry Events"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-[#120224]/85 to-[#120224]/50" />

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
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-purple-200/80 max-w-2xl font-light">
                From industry exhibitions to global material conferences, we connect with the people shaping the future of resource recovery.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#featured"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#7c3aed] px-8 py-4 text-sm font-semibold tracking-wide text-white hover:bg-[#6d28d9] transition-all duration-300 shadow-lg shadow-purple-600/30"
                >
                  <span>Explore Featured Events</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 02. FEATURED EVENT (MRAI Conference)                           */}
      {/* ============================================================== */}
      <SectionRise id="featured" className="relative py-24 sm:py-32 bg-white text-[#240643] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="rounded-[32px] bg-gradient-to-br from-[#faf9fc] to-[#f4edff] p-8 sm:p-14 border border-purple-200/60 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#7c3aed]/10 border border-[#7c3aed]/25 text-xs font-mono font-bold uppercase tracking-wider text-[#7c3aed]">
                <Award className="w-4 h-4" />
                FEATURED MILESTONE &bull; 2026
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#240643] leading-tight">
                MRAI International Material Recycling Conference 2026
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4b3e5e]">
                Finster Carbon was honored with the prestigious <strong>Tyre Recycling Excellence Award</strong> at the MRAI Convention in Goa, recognizing our operational integrity, continuous zero-flaring pyrolysis, and virgin-replacement rCB specifications.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-[#4b3e5e] font-mono">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#7c3aed]" />
                  <span>February 12–14, 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#7c3aed]" />
                  <span>Goa, India</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-purple-200">
                <img
                  src={images.partners}
                  alt="MRAI Conference"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </SectionRise>

      {/* ============================================================== */}
      {/* 02b. PLASTINDIA 2026 (client's own stall photos)               */}
      {/* ============================================================== */}
      <section id="plastindia" className="bg-white pb-24 sm:pb-32 text-[#240643] scroll-mt-24">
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
      {/* 03. UPCOMING EVENTS                                            */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#0d011a] text-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-white/10">
            <div>
              <Reveal>
                <SectionLabel tone="light">SCHEDULED CONFERENCES</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Upcoming Events &amp; Expos
                </h2>
              </Reveal>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Events" },
                { id: "exhibitions", label: "Exhibitions" },
                { id: "awards", label: "Awards & Honors" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider font-semibold transition-colors ${
                    filter === f.id
                      ? "bg-[#7c3aed] text-white"
                      : "bg-white/5 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredUpcoming.map((evt) => (
              <div
                key={evt.title}
                className="group rounded-3xl bg-white/[0.04] border border-white/10 p-8 hover:border-[#a855f7]/60 hover:bg-white/[0.07] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#7c3aed]/20 border border-[#7c3aed]/40 text-[11px] font-mono text-[#c084fc] font-semibold">
                      {evt.badge}
                    </span>
                    <span className="text-xs font-mono text-purple-200/70">{evt.role}</span>
                  </div>

                  <h3 className="mt-5 text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {evt.title}
                  </h3>

                  <p className="mt-3 text-sm text-purple-200/75 leading-relaxed font-light">
                    {evt.desc}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-purple-200/60">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#c084fc]" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#c084fc]" />
                    <span>{evt.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 04. PAST EVENTS & EXHIBITIONS                                  */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-white text-[#240643]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel tone="dark">HISTORICAL RECOGNITION</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#240643]">
                Past Events &amp; Exhibitions
              </h2>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {pastEvents.map((pe) => (
              <div
                key={pe.title}
                className="group rounded-3xl overflow-hidden bg-[#faf9fc] border border-[#240643]/8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-200">
                    <img
                      src={pe.image}
                      alt={pe.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[11px] font-mono text-white font-semibold">
                      {pe.year}
                    </div>
                  </div>
                  <div className="p-7">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#7c3aed] font-semibold">
                      {pe.location}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-[#240643] group-hover:text-[#7c3aed] transition-colors leading-snug">
                      {pe.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4b3e5e] leading-relaxed">
                      {pe.summary}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
        text="Book an in-person meeting with our technical leadership during upcoming international exhibitions."
        href="#contact"
        label="Connect With Our Team"
      />
    </div>
  );
}
