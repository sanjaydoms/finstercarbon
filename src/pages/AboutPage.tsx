import { useState } from "react";
import { ArrowUpRight, Factory, TrendingUp, Cpu, Sparkles } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { images } from "../data/siteContent";

export function AboutPage() {
  const [activeTimeline, setActiveTimeline] = useState(2);

  const timelineEvents = [
    {
      year: "1957",
      title: "USA Heritage",
      description:
        "Company heritage established in the USA, setting foundational principles of industrial material processing and recovery discipline.",
      badge: "Inception",
      image: "/images/timeline/timeline-1957.jpg",
    },
    {
      year: "2009",
      title: "Indian Operations Milestone",
      description:
        "Commissioning of advanced processing operations in India, establishing large-scale industrial infrastructure for tyre recycling.",
      badge: "Expansion",
      image: "/images/timeline/2009-tyre-recycling-plant.jpg",
    },
    {
      year: "Present",
      title: "Integrated Tyre Recovery & Manufacturing",
      description:
        "Commercial-scale continuous pyrolysis and material refining producing ASTM-grade rCB, distilled TPO, and circular secondary commodities.",
      badge: "Operational Scale",
      image: "/images/products/carbon-black.jpg",
    },
    {
      year: "Future",
      title: "Advancing Circular Industrial Materials",
      description:
        "Pioneering next-generation polymer compounding, closed-loop syngas capture, and cross-border circular commodity supply chains.",
      badge: "Vision 2030",
      image: "/images/timeline/future-circular-polymers.jpg",
    },
  ];

  const infrastructureItems = [
    {
      title: "Tyre Collection & Sorting",
      description: "Structured sourcing networks screening end-of-life radial and commercial tyre feedstocks.",
      image: "/images/infrastructure/infra-tyre-sorting.jpg",
    },
    {
      title: "Automated Processing Facilities",
      description: "High-throughput shredding, magnetic de-wiring, and mechanical granulating halls.",
      image: "/images/infrastructure/infra-shredding-facility.jpg",
    },
    {
      title: "Continuous Pyrolysis Operations",
      description: "Closed-loop, zero-flaring thermal conversion reactors generating primary recovered vapours.",
      image: "/images/infrastructure/infra-pyrolysis-reactors.jpg",
    },
    {
      title: "Secondary Material Recovery",
      description: "Precision multi-stage classification and micronisation yielding high-purity rCB and fuels.",
      image: "/images/products/carbon-black.jpg",
    },
    {
      title: "Quality Testing Laboratories",
      description: "In-house spectrometry, ash-content determination, and colloidal reinforcement verification.",
      image: "/images/infrastructure/infra-lab-testing.jpg",
    },
    {
      title: "Finished Product Handling",
      description: "Automated pelletising, nitrogen-blanketed packaging, and containerised bulk dispatch.",
      image: "/images/infrastructure/infra-product-dispatch.jpg",
    },
  ];

  const pillars = [
    {
      icon: Factory,
      title: "Integrated Operations",
      tagline: "End-to-End Control",
      description: "From certified tyre collection through to micron-level secondary material recovery, every process is conducted within self-owned infrastructure.",
    },
    {
      icon: Cpu,
      title: "Manufacturing Expertise",
      tagline: "Process Predictability",
      description: "Strict PLC automated thermal parameters and batch traceability ensure secondary commodities meet uncompromising industrial manufacturing tolerances.",
    },
    {
      icon: Sparkles,
      title: "Material Innovation",
      tagline: "Secondary Performance",
      description: "Engineered recovered carbon black and circular hydrocarbons formulated to directly substitute virgin petrochemicals without compromising yield.",
    },
    {
      icon: TrendingUp,
      title: "Responsible Growth",
      tagline: "Circular Industrialisation",
      description: "Building an industrial blueprint where environmental accountability and high-volume economic manufacturing advance hand in hand.",
    },
  ];

  return (
    <div className="w-full bg-[#120224] text-white">
      {/* ============================================================== */}
      {/* 01. HERO SECTION                                               */}
      {/* ============================================================== */}
      <section className="relative min-h-[75vh] lg:min-h-[85vh] flex items-center justify-center overflow-hidden pt-28 pb-20">
        <img
          src={images.engineering}
          alt="Finster Carbon Industrial Hall"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-[#120224]/80 to-[#120224]/50" />

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 w-full">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="light">ABOUT FINSTER CARBON</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-5 text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold tracking-tight text-white leading-[1.06]">
                Transforming Waste Into{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-[#c084fc]">
                  Industrial Possibilities.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-purple-200/80 max-w-2xl font-light">
                We transform end-of-life tyres into valuable materials that power industries, support manufacturing, and advance the circular economy.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#story"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#7c3aed] px-8 py-4 text-sm font-semibold tracking-wide text-white hover:bg-[#6d28d9] transition-all duration-300 shadow-lg shadow-purple-600/30"
                >
                  <span>Discover Our Story</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#timeline"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white/90 hover:bg-white/10 transition-colors"
                >
                  Company Milestones
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 02. OUR STORY                                                  */}
      {/* ============================================================== */}
      <section id="story" className="relative py-24 sm:py-32 bg-white text-[#240643] scroll-mt-24 overflow-hidden">
        {/* Full-Section Ambient Brand Pattern Watermark across the overall section */}
        <div
          className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 w-full h-full opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: "url('/brand-pattern-new.png')",
              backgroundRepeat: "repeat",
              backgroundSize: "360px",
            }}
          />
          {/* Subtle soft edge gradients for immaculate legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/60 pointer-events-none" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Industrial Image */}
            <div className="lg:col-span-6">
              <Reveal>
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-purple-100 bg-purple-50 group">
                  <img
                    src={images.about}
                    alt="Finster Carbon Facility"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#240643]/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="text-xs font-mono font-semibold tracking-widest uppercase text-purple-200">
                      OPERATIONS FACILITY
                    </span>
                    <p className="mt-1 text-sm text-white/90">
                      Khalapur, Maharashtra — Continuous Industrial Pyrolysis Complex
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Editorial Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <Reveal>
                <SectionLabel tone="dark">OUR STORY</SectionLabel>
              </Reveal>

              <Reveal delay={0.06}>
                <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight text-[#240643] leading-[1.12]">
                  A Different Way to <br />
                  <span className="text-[#7c3aed]">Think About Waste.</span>
                </h2>
              </Reveal>

              <div className="mt-6 space-y-4 text-base sm:text-[17px] leading-relaxed text-[#4b3e5e]">
                <Reveal delay={0.12}>
                  <p>
                    At Finster Carbon, we see beyond discarded materials. We see the opportunity to recover valuable resources, engineer new possibilities and create materials that serve the industries of tomorrow.
                  </p>
                </Reveal>
                <Reveal delay={0.16}>
                  <p>
                    Through advanced tyre recycling and material recovery processes, we transform end-of-life tyres into recovered carbon black, tyre pyrolysis oil, and circular commodities ready for demanding manufacturing applications.
                  </p>
                </Reveal>
                <Reveal delay={0.2}>
                  <p>
                    Our approach brings together manufacturing expertise, process control, and responsible resource utilisation, delivering reliable industrial outputs without virgin resource extraction.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.24}>
                <div className="mt-8 pt-6 border-t border-[#240643]/10 flex items-center gap-6">
                  <div>
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#7c3aed]">100%</span>
                    <p className="text-xs sm:text-sm text-[#4b3e5e]">Closed-Loop Approach</p>
                  </div>
                  <div className="h-10 w-[1px] bg-[#240643]/15" />
                  <div>
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#240643]">ASTM</span>
                    <p className="text-xs sm:text-sm text-[#4b3e5e]">Testing Equivalence</p>
                  </div>
                  <div className="h-10 w-[1px] bg-[#240643]/15" />
                  <div>
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#7c3aed]">Zero</span>
                    <p className="text-xs sm:text-sm text-[#4b3e5e]">Direct Flaring</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 03. OUR EVOLUTION (Interactive Undulating Wave Pathway UI)     */}
      {/* ============================================================== */}
      <section id="timeline" className="relative py-24 sm:py-32 bg-[#0b0217] text-white border-y border-white/10 scroll-mt-24 overflow-hidden">
        {/* Soft background ambient radial glows */}
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none opacity-20"
          style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none opacity-15"
          style={{ background: "radial-gradient(circle, #c084fc 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-12">
          {/* Top Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-14 border-b border-white/10">
            <div className="max-w-2xl">
              <Reveal>
                <SectionLabel tone="light">OUR EVOLUTION</SectionLabel>
              </Reveal>

              <Reveal delay={0.05}>
                <h2 className="mt-4 text-[clamp(2.3rem,4.5vw,3.8rem)] font-extrabold tracking-tight text-white leading-[1.08]">
                  Built Through Experience. <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-[#c084fc]">
                    Driven by Transformation.
                  </span>
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base text-purple-200/70 max-w-md leading-relaxed font-light">
                A multi-decade journey of industrial recovery discipline, scaling from foundational material processing into closed-loop circular manufacturing.
              </p>
            </Reveal>
          </div>
        </div>

        {/* ============================================================== */}
        {/* DESKTOP INTERACTIVE WAVE PATHWAY (Full Screen Width >= 1024px) */}
        {/* ============================================================== */}
        <div className="hidden lg:block relative w-full h-[840px] mt-10 xl:mt-14 select-none overflow-hidden">
          {/* SVG Wave Pathway Background (Edge to Edge Full Viewport Width) */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            viewBox="0 0 1600 820"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="waveLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a855f7" stopOpacity="0.7" />
                <stop offset="25%" stopColor="#c084fc" stopOpacity="0.95" />
                <stop offset="60%" stopColor="#f3e8ff" stopOpacity="1" />
                <stop offset="85%" stopColor="#c084fc" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#e9d5ff" stopOpacity="1" />
              </linearGradient>

              <linearGradient id="waveLineDashedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e9d5ff" stopOpacity="1" />
                <stop offset="40%" stopColor="#c084fc" stopOpacity="0.9" />
                <stop offset="80%" stopColor="#a855f7" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.45" />
              </linearGradient>

              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Ambient Glow - Segment 1: Solid (Start -> 1957 -> 2009 -> Present) */}
            <path
              d="M 0,330 C 90,330 160,360 240,360 C 350,360 480,470 600,470 C 700,470 750,240 810,240 C 870,240 930,377 1030,377"
              fill="none"
              stroke="#c084fc"
              strokeWidth="8"
              opacity="0.35"
              filter="url(#glow)"
            />

            {/* Primary Crisp Solid Stroke (Start -> Present) */}
            <path
              d="M 0,330 C 90,330 160,360 240,360 C 350,360 480,470 600,470 C 700,470 750,240 810,240 C 870,240 930,377 1030,377"
              fill="none"
              stroke="url(#waveLineGradient)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Ambient Glow - Segment 2: Dashed (Present -> Future -> Screen End) */}
            <path
              d="M 1030,377 C 1130,377 1260,475 1380,475 C 1470,475 1540,390 1600,360"
              fill="none"
              stroke="#c084fc"
              strokeWidth="8"
              strokeDasharray="12 12"
              strokeLinecap="round"
              opacity="0.3"
              filter="url(#glow)"
            />

            {/* Primary Crisp Dashed Stroke (Present -> Future -> Screen End) */}
            <path
              d="M 1030,377 C 1130,377 1260,475 1380,475 C 1470,475 1540,390 1600,360"
              fill="none"
              stroke="url(#waveLineDashedGradient)"
              strokeWidth="3.5"
              strokeDasharray="12 10"
              strokeLinecap="round"
            />
          </svg>

          {/* Step 01: 1957 USA Heritage (Node on curve, Card hangs BELOW) */}
          <div
            className="absolute left-[15.0%] top-[43.9%] -translate-x-1/2 -translate-y-1/2 z-20"
            onMouseEnter={() => setActiveTimeline(0)}
          >
            {/* Circular Node Badge directly on line */}
            <button
              type="button"
              onClick={() => setActiveTimeline(0)}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all duration-300 shadow-lg ring-4 ring-[#0b0217] ${
                activeTimeline === 0
                  ? "bg-white text-[#120224] scale-125 shadow-[0_0_20px_#ffffff]"
                  : "bg-[#c084fc] text-[#120224] hover:scale-110"
              }`}
              aria-label="Step 01"
            >
              01
            </button>

            {/* Vertical Connector Stem Down to Card */}
            <div className="absolute top-9 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-[#c084fc]/70" />

            {/* Card Hanging Below Line */}
            <div
              className={`absolute top-14 left-1/2 -translate-x-1/2 w-[245px] xl:w-[260px] rounded-2xl bg-white text-[#240643] p-4 shadow-2xl transition-all duration-300 border ${
                activeTimeline === 0
                  ? "ring-2 ring-[#c084fc] shadow-[0_20px_45px_rgba(192,132,252,0.35)] -translate-y-1"
                  : "border-purple-100 hover:-translate-y-1"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-extrabold font-mono text-[#7c3aed]">1957</span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-purple-50 text-[#7c3aed] font-bold">
                  Inception
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#240643] mt-1.5 leading-snug">
                USA Heritage
              </h4>
              <p className="mt-1 text-[11.5px] leading-relaxed text-[#4b3e5e]">
                Company heritage in the USA, establishing foundational principles of material recovery.
              </p>
              <div className="mt-3 aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-100">
                <img
                  src={timelineEvents[0].image}
                  alt="USA Heritage"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Step 02: 2009 Indian Operations (Node on curve, Card sits ABOVE) */}
          <div
            className="absolute left-[37.5%] top-[57.3%] -translate-x-1/2 -translate-y-1/2 z-20"
            onMouseEnter={() => setActiveTimeline(1)}
          >
            {/* Circular Node Badge directly on line */}
            <button
              type="button"
              onClick={() => setActiveTimeline(1)}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all duration-300 shadow-lg ring-4 ring-[#0b0217] ${
                activeTimeline === 1
                  ? "bg-white text-[#120224] scale-125 shadow-[0_0_20px_#ffffff]"
                  : "bg-[#c084fc] text-[#120224] hover:scale-110"
              }`}
              aria-label="Step 02"
            >
              02
            </button>

            {/* Vertical Connector Stem Up to Card */}
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-[#c084fc]/70" />

            {/* Card Sitting Above Line */}
            <div
              className={`absolute bottom-14 left-1/2 -translate-x-1/2 w-[245px] xl:w-[260px] rounded-2xl bg-white text-[#240643] p-4 shadow-2xl transition-all duration-300 border ${
                activeTimeline === 1
                  ? "ring-2 ring-[#c084fc] shadow-[0_20px_45px_rgba(192,132,252,0.35)] -translate-y-1"
                  : "border-purple-100 hover:-translate-y-1"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-extrabold font-mono text-[#7c3aed]">2009</span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-purple-50 text-[#7c3aed] font-bold">
                  Expansion
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#240643] mt-1.5 leading-snug">
                Indian Operations Milestone
              </h4>
              <p className="mt-1 text-[11.5px] leading-relaxed text-[#4b3e5e]">
                Commissioning of advanced processing operations in India, establishing large-scale recycling infrastructure.
              </p>
              <div className="mt-3 aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-100">
                <img
                  src={timelineEvents[1].image}
                  alt="Indian Operations"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Step 03: Present Integrated Tyre Recovery (Node on curve, Card hangs BELOW) */}
          <div
            className="absolute left-[64.4%] top-[46.0%] -translate-x-1/2 -translate-y-1/2 z-20"
            onMouseEnter={() => setActiveTimeline(2)}
          >
            {/* Circular Node Badge directly on line (Transition point from Solid to Dashed) */}
            <button
              type="button"
              onClick={() => setActiveTimeline(2)}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all duration-300 shadow-lg ring-4 ring-[#0b0217] ${
                activeTimeline === 2
                  ? "bg-white text-[#120224] scale-125 shadow-[0_0_20px_#ffffff]"
                  : "bg-[#c084fc] text-[#120224] hover:scale-110"
              }`}
              aria-label="Step 03"
            >
              03
            </button>

            {/* Vertical Connector Stem Down to Card */}
            <div className="absolute top-9 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-[#c084fc]/70" />

            {/* Card Hanging Below Line */}
            <div
              className={`absolute top-14 left-1/2 -translate-x-1/2 w-[245px] xl:w-[260px] rounded-2xl bg-white text-[#240643] p-4 shadow-2xl transition-all duration-300 border ${
                activeTimeline === 2
                  ? "ring-2 ring-[#c084fc] shadow-[0_20px_45px_rgba(192,132,252,0.35)] -translate-y-1"
                  : "border-purple-100 hover:-translate-y-1"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-extrabold font-mono text-[#7c3aed]">Present</span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-purple-50 text-[#7c3aed] font-bold">
                  Scale
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#240643] mt-1.5 leading-snug">
                Integrated Tyre Recovery
              </h4>
              <p className="mt-1 text-[11.5px] leading-relaxed text-[#4b3e5e]">
                Commercial continuous pyrolysis producing ASTM-grade rCB, distilled TPO, and circular secondary commodities.
              </p>
              <div className="mt-3 aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-100">
                <img
                  src={timelineEvents[2].image}
                  alt="Integrated Recovery"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Step 04: Future Circular Materials (Node on dashed curve, Card sits ABOVE) */}
          <div
            className="absolute left-[86.25%] top-[57.9%] -translate-x-1/2 -translate-y-1/2 z-20"
            onMouseEnter={() => setActiveTimeline(3)}
          >
            {/* Circular Node Badge directly on line */}
            <button
              type="button"
              onClick={() => setActiveTimeline(3)}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all duration-300 shadow-lg ring-4 ring-[#0b0217] ${
                activeTimeline === 3
                  ? "bg-white text-[#120224] scale-125 shadow-[0_0_20px_#ffffff]"
                  : "bg-[#c084fc] text-[#120224] hover:scale-110"
              }`}
              aria-label="Step 04"
            >
              04
            </button>

            {/* Vertical Connector Stem Up to Card */}
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-[#c084fc]/70 border-l border-dashed border-[#c084fc]" />

            {/* Card Sitting Above Line */}
            <div
              className={`absolute bottom-14 left-1/2 -translate-x-1/2 lg:-translate-x-[60%] xl:-translate-x-1/2 w-[245px] xl:w-[260px] rounded-2xl bg-white text-[#240643] p-4 shadow-2xl transition-all duration-300 border ${
                activeTimeline === 3
                  ? "ring-2 ring-[#c084fc] shadow-[0_20px_45px_rgba(192,132,252,0.35)] -translate-y-1"
                  : "border-purple-100 hover:-translate-y-1"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-extrabold font-mono text-[#7c3aed]">Future</span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-purple-50 text-[#7c3aed] font-bold">
                  Vision 2030
                </span>
              </div>
              <h4 className="text-sm font-bold text-[#240643] mt-1.5 leading-snug">
                Advancing Circular Materials
              </h4>
              <p className="mt-1 text-[11.5px] leading-relaxed text-[#4b3e5e]">
                Next-generation polymer compounding, closed-loop syngas capture, and circular supply chains.
              </p>
              <div className="mt-3 aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-100">
                <img
                  src={timelineEvents[3].image}
                  alt="Future Vision"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MOBILE & TABLET RESPONSIVE CAROUSEL (< 1024px)                 */}
        {/* ============================================================== */}
        <div className="lg:hidden relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 mt-10">
            <div className="flex gap-5 overflow-x-auto pb-6 scrollbar-none no-scrollbar">
              {timelineEvents.map((evt, idx) => (
                <div
                  key={evt.year}
                  onClick={() => setActiveTimeline(idx)}
                  className="flex-shrink-0 w-[270px] rounded-2xl bg-white text-[#240643] p-5 shadow-xl border border-purple-100"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-7 h-7 rounded-full bg-[#7c3aed] text-white flex items-center justify-center text-xs font-mono font-bold">
                      0{idx + 1}
                    </span>
                    <span className="text-xl font-extrabold font-mono text-[#7c3aed]">{evt.year}</span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-purple-50 text-[#7c3aed] font-bold">
                      {evt.badge}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-[#240643] mt-3">
                    {evt.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#4b3e5e] leading-relaxed">
                    {evt.description}
                  </p>

                  <div className="mt-4 aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-100">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
      </section>

      {/* ============================================================== */}
      {/* 04. WHAT DEFINES US (4 Editorial Pillars)                       */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#120224] text-white overflow-hidden">
        {/* Deep Carbon Brand Pattern Atmosphere */}
        <div
          className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 w-full h-full opacity-[0.06]"
            style={{
              backgroundImage: "url('/brand-pattern-new.png')",
              backgroundRepeat: "repeat",
              backgroundSize: "360px",
              mixBlendMode: "screen",
              filter: "invert(1) hue-rotate(240deg) brightness(0.95)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-transparent to-[#120224]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-2xl mx-auto">
            <Reveal>
              <SectionLabel tone="light">OUR PILLARS</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight text-white leading-[1.12]">
                What Defines Us
              </h2>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={0.08 * i}>
                  <div className="group h-full rounded-3xl bg-white p-8 sm:p-10 shadow-2xl border border-purple-100 hover:shadow-[0_20px_50px_rgba(124,58,237,0.25)] hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-[#7c3aed]/10 border border-[#7c3aed]/20 flex items-center justify-center text-[#7c3aed] group-hover:bg-[#7c3aed] group-hover:text-white transition-colors duration-300">
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <span className="text-xs font-mono tracking-widest text-[#7c3aed] uppercase font-bold">
                          {pillar.tagline}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-[#240643] tracking-tight mt-0.5">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-6 text-base text-[#4b3e5e] leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 05. OUR INFRASTRUCTURE (Photographic Gallery)                  */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-white text-[#240643]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-[#240643]/10">
            <div>
              <Reveal>
                <SectionLabel tone="dark">INFRASTRUCTURE</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-3 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight text-[#240643] leading-[1.12]">
                  Where Transformation Happens.
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="text-base text-[#4b3e5e] max-w-md">
                Continuous high-volume industrial facilities equipped with thermal conversion reactors, magnetic separation, and QA test labs.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {infrastructureItems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="group rounded-3xl overflow-hidden bg-[#faf9fc] border border-[#240643]/8 shadow-sm hover:shadow-xl hover:border-[#7c3aed]/40 transition-all duration-300">
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-200">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[11px] font-mono text-white font-semibold">
                      0{idx + 1}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#240643] group-hover:text-[#7c3aed] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4b3e5e] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 06. VISION & MISSION                                           */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#0e011a] text-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Vision */}
            <div className="rounded-[32px] bg-gradient-to-br from-[#250742] to-[#120224] p-10 sm:p-14 border border-purple-500/30 shadow-2xl relative overflow-hidden">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#c084fc]">
                OUR VISION
              </span>
              <h3 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-snug">
                Redefining the Future of Materials.
              </h3>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-purple-200/80 font-light">
                To advance circular material solutions that contribute to a more resource-efficient industrial future — empowering heavy manufacturing with premium secondary commodities.
              </p>
            </div>

            {/* Mission */}
            <div className="rounded-[32px] bg-gradient-to-br from-[#1d0633] to-[#120224] p-10 sm:p-14 border border-white/10 shadow-2xl relative overflow-hidden">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#c084fc]">
                OUR MISSION
              </span>
              <h3 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-snug">
                Recover. Re-engineer. Reuse.
              </h3>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-purple-200/80 font-light">
                To transform end-of-life tyres into dependable industrial materials through responsible manufacturing, rigorous chemical quality assurance, and continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 07. FINAL CTA                                                  */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-28 bg-[#7c3aed] text-white text-center overflow-hidden">
        {/* Subtle Brand Pattern Overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 w-full h-full opacity-[0.09]"
            style={{
              backgroundImage: "url('/brand-pattern-new.png')",
              backgroundRepeat: "repeat",
              backgroundSize: "320px",
              mixBlendMode: "overlay",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Let&apos;s Build the Next Generation of Materials.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-purple-100 max-w-xl mx-auto">
            Partner with Finster Carbon to secure dependable secondary industrial commodities for your production pipelines.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-sm font-bold text-[#160226] hover:bg-purple-50 transition-all duration-300 shadow-xl"
            >
              <span>Connect With Our Team</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
