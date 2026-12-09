import { useState, useEffect } from "react";
import { ArrowUpRight, CheckCircle2, Download } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { products } from "../data/siteContent";

export function ProductsPage() {
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);
  const [activeHeroProduct, setActiveHeroProduct] = useState(0);

  const heroProducts = [
    {
      name: "Recovered Carbon Black (rCB)",
      image: "/images/products/carbon-black.jpg",
    },
    {
      name: "Tyre Pyrolysis Oil (TPO)",
      image: "/images/products/pyrolysis-oil.jpg",
    },
    {
      name: "Crumb Rubber",
      image: "/images/products/crumb-rubber.jpg",
    },
    {
      name: "Black Masterbatch",
      image: "/images/products/black-masterbatch.jpg",
    },
  ];

  // Auto-cycle through the 4 products every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroProduct((prev) => (prev + 1) % heroProducts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroProducts.length]);

  const technicalSpecs = [
    {
      name: "Recovered Carbon Black (rCB)",
      grade: "Finster rCB-P200",
      appearance: "Deep black micro-pellets / powder",
      particleSize: "20–45 nm primary, <325 mesh",
      ashContent: "≤ 13.5%",
      moistureContent: "≤ 1.0%",
      specificGravity: "1.75–1.82 g/cm³",
      packaging: "25kg valve bags / 1000kg bulk supersacks",
      testMethod: "ASTM D1506 / ASTM D1509",
    },
    {
      name: "Tyre Pyrolysis Oil (TPO)",
      grade: "Finster Distilled TPO-45",
      appearance: "Dark amber viscous liquid fuel",
      particleSize: "Pre-filtered ≤ 10 micron",
      ashContent: "≤ 0.02%",
      moistureContent: "≤ 0.5%",
      specificGravity: "0.91–0.94 g/cm³ at 15°C",
      packaging: "200L Steel Drums / 24,000L Road Tankers",
      testMethod: "ASTM D4052 / ASTM D95",
    },
    {
      name: "Crumb Rubber",
      grade: "Finster CR-30 / CR-40 Mesh",
      appearance: "Uniform vulcanized black rubber granules",
      particleSize: "0.4–0.8 mm (30–40 mesh)",
      ashContent: "≤ 6.0%",
      moistureContent: "≤ 0.75%",
      specificGravity: "1.15–1.20 g/cm³",
      packaging: "25kg multi-wall bags / 1-ton jumbo bags",
      testMethod: "ASTM D5603 / ASTM D5644",
    },
    {
      name: "Black Masterbatch",
      grade: "Finster MB-Carbon 40%",
      appearance: "Uniform cylindrical black pellets",
      particleSize: "2.5–3.0 mm granular pellets",
      ashContent: "Carrier-dependent (PE/PP)",
      moistureContent: "≤ 0.15%",
      specificGravity: "1.12–1.18 g/cm³",
      packaging: "25kg moisture-barrier bags",
      testMethod: "ISO 1183 / ASTM D1238",
    },
  ];

  const applications = [
    {
      title: "Rubber & Tyres",
      description: "Substantial replacement for virgin carbon black in tread compounds, sidewalls, conveyor belting, and technical molded rubber goods.",
      image: "/images/products/crumb-rubber.jpg",
      benefits: ["Equivalent tensile reinforcement", "Reduced compound viscosity", "Substantial scope-3 CO₂ reduction"],
    },
    {
      title: "Plastics & Polymers",
      description: "High-tint circular black masterbatch carrier integration for blown film, agriculture film, injection molding, and HDPE piping.",
      image: "/images/products/black-masterbatch.jpg",
      benefits: ["Superior dispersion index", "UV stabilization", "Food-contact compliant grade available"],
    },
    {
      title: "Paints & Performance Coatings",
      description: "Fine-ground micronised carbon pigment for industrial primers, protective underbody coatings, and anti-corrosive finishes.",
      image: "/images/products/carbon-black.jpg",
      benefits: ["Deep jetness color tone", "Conductive grounding properties", "Cost-effective pigment loading"],
    },
    {
      title: "Industrial Thermal Feedstocks",
      description: "Refined secondary hydrocarbon fuel replacing heavy furnace oil in industrial boilers, glassworks, and bitumen plants.",
      image: "/images/products/tyre-pyrolysis-oil.jpg",
      benefits: ["High gross calorific value (>10,200 kcal/kg)", "Low sulfur content", "Consistent flash point"],
    },
  ];

  const selectedSpec = technicalSpecs[selectedProductIndex];

  return (
    <div className="w-full bg-[#120224] text-white">
      {/* ============================================================== */}
      {/* 01. HERO SECTION (Dynamic 4-Product Image Switcher)             */}
      {/* ============================================================== */}
      <section className="relative min-h-[78vh] lg:min-h-[88vh] flex flex-col justify-center overflow-hidden pt-28 pb-16">
        {/* Dynamic 4-product background images with smooth crossfade */}
        {heroProducts.map((p, idx) => (
          <img
            key={p.name}
            src={p.image}
            alt={p.name}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ease-in-out ${
              activeHeroProduct === idx
                ? "opacity-75 sm:opacity-90 scale-100"
                : "opacity-0 scale-105 pointer-events-none"
            }`}
          />
        ))}

        {/* Directional contrast gradient: deep backing on left for immaculate text legibility, open on right for rich image visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#120224]/95 via-[#120224]/60 to-[#120224]/20 pointer-events-none z-[1]" />
        
        {/* Top vignette */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#120224]/90 to-transparent pointer-events-none z-[1]" />

        {/* Deep, multi-stop bottom feathering that completely and organically blends the Hero into the Portfolio section */}
        <div className="absolute inset-x-0 bottom-0 h-64 sm:h-80 lg:h-96 bg-gradient-to-t from-[#120224] via-[#120224]/90 to-transparent pointer-events-none z-[1]" />
        <div className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-[#120224] pointer-events-none z-[1]" />

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 w-full my-auto">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="light">ENGINEERED MATERIALS</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-5 text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold tracking-tight text-white leading-[1.06]">
                Materials That Move{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-[#c084fc]">
                  Industries Forward.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-purple-200/80 max-w-2xl font-light">
                From recovered carbon materials to industrial oil solutions, discover materials developed through resource recovery and manufacturing expertise.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#7c3aed] px-8 py-4 text-sm font-semibold tracking-wide text-white hover:bg-[#6d28d9] transition-all duration-300 shadow-lg shadow-purple-600/30"
                >
                  <span>Explore Our Materials</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#specs"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white/90 hover:bg-white/10 transition-colors"
                >
                  Technical Datasheets
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 02. PRODUCT PORTFOLIO: 4 ASYMMETRIC / FULL-WIDTH CARDS        */}
      {/* ============================================================== */}
      <section id="portfolio" className="relative pt-16 sm:pt-24 pb-24 sm:pb-32 bg-[#120224] text-white scroll-mt-24 overflow-hidden">
        {/* Atmospheric ambient violet glow bridging Hero and Portfolio */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#7c3aed]/12 blur-[140px] rounded-full pointer-events-none" />
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel tone="light">PRODUCT PORTFOLIO</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight text-white leading-[1.12]">
                Four Materials. <br />
                <span className="text-[#c084fc]">Multiple Industrial Possibilities.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="mt-14 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full">
            {products.map((product, i) => (
              <Reveal key={product.number} delay={0.08 * i} className="h-full">
                <div className="group relative min-h-[500px] lg:min-h-[640px] w-full overflow-hidden bg-[#1e2530] border-b lg:border-b-0 sm:border-r sm:even:border-r-0 lg:even:border-r border-white/10 lg:last:border-r-0 flex flex-col justify-end">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#1c2430]/65 group-hover:bg-[#1c2430]/45 transition-colors duration-500 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141a24]/95 via-[#141a24]/50 to-transparent pointer-events-none" />

                  <div className="relative z-10 w-full px-6 sm:px-8 xl:px-10 pb-10 pt-24 mt-auto flex flex-col justify-end">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
                      {product.number}. {product.title}
                    </h3>
                    <div className="mt-3.5 h-[3px] w-14 bg-[#a855f7] group-hover:w-20 transition-all duration-300" />
                    <p className="mt-4 text-xs font-mono font-semibold tracking-wider text-[#c084fc] uppercase">
                      APPLICATIONS: {product.applications}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/80 min-h-[4.5rem]">
                      {product.description}
                    </p>
                    <div className="mt-6">
                      <a
                        href={product.href || "#specs"}
                        onClick={() => {
                          if (!product.href) setSelectedProductIndex(i);
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#7c3aed] border border-white/25 hover:border-[#7c3aed] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300"
                      >
                        <span>{product.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 03. TECHNICAL SPECIFICATIONS (B2B Spec Sheet Explorer)         */}
      {/* ============================================================== */}
      <section id="specs" className="relative py-24 sm:py-32 bg-white text-[#240643] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-[#240643]/10">
            <div>
              <Reveal>
                <SectionLabel tone="dark">TECHNICAL SPECIFICATIONS</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-3 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight text-[#240643] leading-[1.12]">
                  Verified Laboratory Standards.
                </h2>
              </Reveal>
            </div>
            <p className="text-sm sm:text-base text-[#4b3e5e] max-w-md">
              Formulated to direct ASTM/ISO standards. Every batch is supported with comprehensive Certificate of Analysis (CoA) documentation.
            </p>
          </div>

          {/* Product Selector Pills */}
          <div className="mt-10 flex flex-wrap gap-3">
            {technicalSpecs.map((spec, i) => (
              <button
                key={spec.name}
                type="button"
                onClick={() => setSelectedProductIndex(i)}
                className={`px-6 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 ${
                  selectedProductIndex === i
                    ? "bg-[#7c3aed] text-white shadow-lg shadow-purple-600/30"
                    : "bg-[#240643]/5 text-[#240643] hover:bg-[#240643]/10"
                }`}
              >
                {spec.name}
              </button>
            ))}
          </div>

          {/* Active Specification Detail Table */}
          <div className="mt-10 rounded-3xl bg-[#faf9fc] p-8 sm:p-12 border border-[#240643]/10 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#240643]/10">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#7c3aed]">
                  COMMERCIAL GRADE
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#240643] mt-1">
                  {selectedSpec.grade}
                </h3>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#240643] hover:bg-[#7c3aed] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Request Official Datasheet</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-white border border-[#240643]/8 shadow-sm">
                <span className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">Physical Appearance</span>
                <p className="mt-1.5 text-base font-bold text-[#240643]">{selectedSpec.appearance}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#240643]/8 shadow-sm">
                <span className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">Particle Size / Form</span>
                <p className="mt-1.5 text-base font-bold text-[#240643]">{selectedSpec.particleSize}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#240643]/8 shadow-sm">
                <span className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">Ash Content Tolerance</span>
                <p className="mt-1.5 text-base font-bold text-[#240643]">{selectedSpec.ashContent}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#240643]/8 shadow-sm">
                <span className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">Moisture Content</span>
                <p className="mt-1.5 text-base font-bold text-[#240643]">{selectedSpec.moistureContent}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#240643]/8 shadow-sm">
                <span className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">Specific Gravity</span>
                <p className="mt-1.5 text-base font-bold text-[#240643]">{selectedSpec.specificGravity}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#240643]/8 shadow-sm">
                <span className="text-xs font-mono uppercase text-[#7c3aed] font-semibold">Packaging & Dispatch</span>
                <p className="mt-1.5 text-base font-bold text-[#240643]">{selectedSpec.packaging}</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#240643]/10 flex items-center justify-between text-xs text-[#4b3e5e] font-mono">
              <span>Standard Test Method: {selectedSpec.testMethod}</span>
              <span className="text-[#7c3aed] font-semibold">✓ ISO 9001:2015 Process Certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 04. INDUSTRY APPLICATIONS                                      */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#120224] text-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel tone="light">END USE SECTORS</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight text-white leading-[1.12]">
                One Material. <br />
                <span className="text-[#c084fc]">Many Industrial Possibilities.</span>
              </h2>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {applications.map((app, i) => (
              <Reveal key={app.title} delay={0.08 * i}>
                <div className="group rounded-3xl overflow-hidden bg-white/[0.04] border border-white/10 p-8 sm:p-10 hover:border-[#a855f7]/50 hover:bg-white/[0.07] transition-all duration-300 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {app.title}
                    </h3>
                    <p className="mt-3 text-base text-purple-200/80 leading-relaxed font-light">
                      {app.description}
                    </p>
                    <div className="mt-6 space-y-2.5">
                      {app.benefits.map((benefit) => (
                        <div key={benefit} className="flex items-center gap-2.5 text-sm text-purple-100/90">
                          <CheckCircle2 className="w-4 h-4 text-[#c084fc] shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-purple-300/70">
                      Technical Spec Available
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white hover:text-[#c084fc] transition-colors"
                    >
                      <span>Inquire Sector</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 05. FINAL CTA                                                  */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-28 bg-[#7c3aed] text-white text-center">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Need a material solution for your manufacturing process?
          </h2>
          <p className="mt-5 text-base sm:text-lg text-purple-100 max-w-xl mx-auto">
            Speak with our materials engineers to test lab-batch samples and integrate circular commodities into your production.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-sm font-bold text-[#160226] hover:bg-purple-50 transition-all duration-300 shadow-xl"
            >
              <span>Request a Technical Discussion</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
