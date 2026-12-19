import { ArrowUpRight, ShieldCheck, Leaf, Flame, Zap, RefreshCw, TrendingDown } from "lucide-react";
import { Reveal, SectionRise, Wipe } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { images } from "../data/siteContent";

export function SustainabilityPage() {
  const missionPillars = [
    {
      num: "01",
      icon: RefreshCw,
      title: "Circular Economy",
      paragraphs: [
        "Our process supports a closed-loop circular economy for tires. The Recovered Carbon Black (rCB) produced during pyrolysis is used as a sustainable raw material in the manufacturing of new tires and rubber products, reducing dependence on virgin carbon black and helping to close the loop in tire production.",
      ],
    },
    {
      num: "02",
      icon: TrendingDown,
      title: "Carbon Reduction",
      paragraphs: [
        "The use of recycled materials such as rCB and Tire Pyrolysis Oil (TPO) results in significant carbon emission savings compared to conventional virgin materials.",
        "By replacing virgin carbon black and fossil-based feedstocks, our process helps reduce greenhouse gas emissions (GHG) and supports industry efforts toward lower-carbon manufacturing.",
      ],
    },
  ];

  const technicalAdvantages = [
    {
      num: "01",
      icon: Zap,
      title: "Energy Efficiency",
      paragraphs: [
        "Our process is designed to maximize energy efficiency.",
        "The pyrolysis reactors are fired using syngas generated during the pyrolysis process itself, significantly reducing external fuel requirements. In addition, the facility is partially powered by on-site solar energy, further lowering the plant's carbon footprint and improving overall energy sustainability.",
      ],
    },
    {
      num: "02",
      icon: Leaf,
      title: "Zero Waste Philosophy",
      paragraphs: [
        "Our operations follow a zero-waste approach.",
        "All outputs generated from the pyrolysis process—including Tire Pyrolysis Oil (TPO), recovered carbon black, steel, syngas, and crumb rubber—are utilised across various industrial and consumer applications.",
        "This ensures complete resource recovery from end-of-life tires and minimises environmental impact.",
      ],
    },
    {
      num: "03",
      icon: Flame,
      title: "Advanced Emission Control",
      paragraphs: [
        "The plant is equipped with high-temperature thermal oxidizers, where process gases are heated to approximately 850°C.",
        "This ensures the complete destruction of volatile organic compounds (VOCs) and harmful gases, enabling the facility to meet stringent emission standards and air quality regulations.",
      ],
    },
  ];

  const certifications = [
    { code: "ISO 9001:2015", label: "Quality Management Systems" },
    { code: "ISO 14001:2015", label: "Environmental Management Systems" },
    { code: "ISO 45001:2018", label: "Occupational Health & Safety" },
    { code: "CPCB Compliant", label: "Central Pollution Control Board Approved" },
    { code: "ISCC Plus Aligned", label: "Circular & Bio-Economy Framework" },
    { code: "REACH Registered", label: "EU Chemical Standards Transparency" },
  ];

  return (
    <div className="w-full bg-[#04170f] text-white">
      {/* ============================================================== */}
      {/* 01. HERO SECTION — SUSTAINABILITY / OUR ENVIRONMENTAL PROMISE  */}
      {/* ============================================================== */}
      <section className="relative min-h-[75vh] lg:min-h-[85vh] flex items-center justify-center overflow-hidden pt-28 pb-20">
        <img
          src={images.sustainability}
          alt="Finster Carbon Sustainability"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04170f] via-[#04170f]/85 to-[#04170f]/50" />

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 w-full">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="greenLight">SUSTAINABILITY</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-5 text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold tracking-tight text-white leading-[1.06]">
                Our Environmental{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-white to-emerald-300">
                  Promise.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-emerald-100/80 max-w-2xl font-light">
                At Finster Carbon, sustainability isn’t just a buzzword—it’s the foundation of everything we do. We’re committed to reducing our environmental impact while delivering exceptional products.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#mission"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#047857] px-8 py-4 text-sm font-semibold tracking-wide text-white hover:bg-[#065f46] transition-all duration-300 shadow-lg shadow-emerald-950/40"
                >
                  <span>Our Mission</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#technical-advantages"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white/90 hover:bg-white/10 transition-colors"
                >
                  Technical Advantages
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 02. OUR MISSION                                                */}
      {/* ============================================================== */}
      <SectionRise id="mission" className="relative py-24 sm:py-32 bg-white text-[#0a2f1f] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <Wipe>
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-zinc-200">
                <img
                  src={images.brand}
                  alt="End of life tyres recycling"
                  className="w-full h-full object-cover"
                />
              </div>
              </Wipe>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal>
                <SectionLabel tone="green">OUR MISSION</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.2rem)] font-bold tracking-tight text-[#0a2f1f] leading-[1.14]">
                  Pioneering the future of{" "}
                  <span className="text-[#047857]">sustainable materials</span>{" "}
                  through advanced engineering.
                </h2>
              </Reveal>
              <div className="mt-6 space-y-4 text-base sm:text-[17px] leading-relaxed text-[#3d5248]">
                <p>
                  At Finster Black, we are committed to pioneering sustainable solutions that address environmental challenges while delivering exceptional value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionRise>

      {/* ============================================================== */}
      {/* 03. CIRCULAR ECONOMY & CARBON REDUCTION                        */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#062016] text-white border-y border-white/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {missionPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.num} delay={idx * 0.08}>
                  <div className="h-full rounded-3xl bg-white/[0.03] border border-white/10 hover:border-[#34d399]/50 hover:bg-[#0c4a31]/50 p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-[#047857]/20 border border-[#34d399]/30 flex items-center justify-center text-[#6ee7b7]">
                        <Icon className="w-6 h-6" />
                      </div>

                      <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {pillar.title}
                      </h3>

                      <div className="mt-4 space-y-4 text-sm sm:text-base text-emerald-100/80 leading-relaxed">
                        {pillar.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 04. TECHNICAL ADVANTAGES                                       */}
      {/* ============================================================== */}
      <section id="technical-advantages" className="relative py-24 sm:py-32 bg-white text-[#0a2f1f] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel tone="green">ENGINEERING EXCELLENCE</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight text-[#0a2f1f] leading-[1.12]">
                Technical <span className="text-[#047857]">Advantages</span>
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {technicalAdvantages.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.num} delay={idx * 0.08}>
                  <div className="h-full rounded-3xl bg-[#f1f9f5] p-8 sm:p-9 border border-[#0a2f1f]/10 shadow-sm hover:border-[#047857]/35 transition-colors flex flex-col">
                    <div className="w-13 h-13 p-3 rounded-2xl bg-[#047857]/10 border border-[#047857]/30 flex items-center justify-center text-[#047857] self-start">
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="mt-6 text-2xl font-bold text-[#0a2f1f]">
                      {item.title}
                    </h3>

                    <div className="mt-4 space-y-3 text-sm sm:text-[15px] text-[#3d5248] leading-relaxed">
                      {item.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 05. CERTIFICATIONS & COMPLIANCE                                */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#062016] text-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-2xl mx-auto">
            <Reveal>
              <SectionLabel tone="greenLight">VERIFICATION</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight text-white leading-[1.12]">
                Responsibility Backed by Standards.
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.code}
                className="rounded-2xl bg-white/[0.04] p-6 border border-white/10 flex items-start gap-4"
              >
                <div className="p-2 rounded-xl bg-[#047857]/20 text-[#6ee7b7] shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">{cert.code}</h4>
                  <p className="text-xs text-emerald-100/70 mt-1">{cert.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 06. FINAL CTA                                                  */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-28 bg-[#047857] text-white text-center">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Let&apos;s Move Towards a More Circular Industrial Future.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-emerald-50 max-w-xl mx-auto">
            Partner with Finster Carbon to decarbonize your supply chain and achieve verifiable Scope 3 reductions.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-sm font-bold text-[#04170f] hover:bg-emerald-50 transition-all duration-300 shadow-xl"
            >
              <span>Partner With Finster Carbon</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
