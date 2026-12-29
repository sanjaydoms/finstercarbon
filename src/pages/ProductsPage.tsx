import { useState, useEffect } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal, SectionRise, Wipe } from "../components/Reveal";
import { ScrollProcess } from "../components/ScrollProcess";
import { ScrollSpecs } from "../components/ScrollSpecs";
import { SectionLabel } from "../components/SectionLabel";
import { FinalCta } from "../components/FinalCta";
import { ValueChain } from "../components/ValueChain";
import { products } from "../data/siteContent";

export function ProductsPage() {
  const [activeHeroProduct, setActiveHeroProduct] = useState(0);

  const heroProducts = [
    { name: "Recovered Carbon Black (rCB)", image: "/images/products/rcb-granules.webp" },
    { name: "Tyre Pyrolysis Oil (TPO)", image: "/images/products/tpo-tanker.webp" },
    { name: "Crumb Rubber", image: "/images/products/crumb-rubber.jpg" },
    { name: "Black Masterbatch", image: "/images/products/black-masterbatch.jpg" },
    { name: "Recycled Pyrolysis Steel Wire", image: "/images/products/pyrolysis-steel-wire.webp" },
    { name: "Steel Shots", image: "/images/products/steel-shots-closeup.webp" },
  ];

  // The manufacturing process is described here once, for every product (client feedback, 28 December 2026).
  const processSteps = [
    {
      title: "Collection",
      subtitle: "Feedstock",
      desc: "End-of-life passenger and commercial truck tyres are inspected, sorted and screened before they enter the plant.",
      highlight: "End-of-life tyres only",
      image: "/images/infrastructure/tyre-pile.webp",
    },
    {
      title: "Preparation",
      subtitle: "Size reduction",
      desc: "Tyres are reduced to uniform rubber chips that feed evenly into the next stage. Some of this rubber is separated and sifted into crumb rubber.",
      highlight: "Uniform rubber chips",
      image: "/images/plant/rubber-chips.webp",
    },
    {
      title: "Pyrolysis",
      subtitle: "Thermal conversion",
      desc: "The rubber is heated in a sealed reactor without oxygen. It breaks down into hydrocarbon vapour, gas and solid carbon.",
      highlight: "Sealed, oxygen-free reactor",
      image: "/images/plant/reactor-hall.webp",
    },
    {
      title: "Condensation",
      subtitle: "Oil recovery",
      desc: "The vapour is cooled and condensed into tyre pyrolysis oil. Gas that doesn't condense is used to heat the reactors.",
      highlight: "Process gas reused in the plant",
      image: "/images/products/tpo-beaker.webp",
    },
    {
      title: "Carbon & Steel",
      subtitle: "Milling and pelletizing",
      desc: "The raw carbonaceous solid is separated from residual steel wires, milled to tight particle distributions and pelletized to eliminate airborne dust.",
      highlight: "Pelletized recovered carbon black",
      image: "/images/products/rcb-beads.webp",
    },
    {
      title: "Testing & Dispatch",
      subtitle: "Quality control",
      desc: "Finished lots are tested in our certified laboratory according to standards, then packed or loaded into tankers for delivery.",
      highlight: "Tested before dispatch",
      image: "/images/plant/testing-and-dispatch.webp",
    },
  ];

  // Auto-cycle through the products every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroProduct((prev) => (prev + 1) % heroProducts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroProducts.length]);

  // TPO, Black Masterbatch and the steel products carry only the values the client confirmed (December 2026).
  const technicalSpecs: {
    name: string;
    grade: string;
    appearance: string;
    packaging: string;
    mainUse?: string;
    particleSize?: string;
    ashContent?: string;
    polymer?: string;
    carbonContent?: string;
    moistureContent?: string;
    bulkDensity?: string;
  }[] = [
    {
      name: "Recovered Carbon Black (rCB)",
      grade: "Recovered Carbon Black (rCB)",
      appearance: "Black pellets or powder",
      packaging: "20 or 25 kg multi-layered bags / 500 or 1,000 kg FIBC bags",
    },
    {
      name: "Tyre Pyrolysis Oil (TPO)",
      grade: "Tyre Pyrolysis Oil (TPO)",
      appearance: "Liquid",
      packaging: "Tanker load",
    },
    {
      name: "Crumb Rubber",
      grade: "Crumb Rubber Granules",
      appearance: "Black rubber granules, irregular shape",
      particleSize: "1–4 mm to 80 mesh, eight sizes",
      carbonContent: "25 ± 1%",
      ashContent: "7 ± 2%",
      bulkDensity: "0.46 g/cm³",
      packaging: "25kg multi-wall bags / 1-ton jumbo bags",
    },
    {
      name: "Black Masterbatch",
      grade: "Black Masterbatch",
      appearance: "Granules",
      polymer: "LLDPE (virgin)",
      carbonContent: "30% to 45%",
      moistureContent: "< 0.3%",
      packaging: "25 kg laminated PP bags with HM liner",
    },
    {
      name: "Pyrolysis Steel Wire",
      grade: "Recycled Pyrolysis Steel Wire",
      appearance: "Small cut pieces of steel wire",
      mainUse: "Concrete and building materials",
      packaging: "Shared on request",
    },
    {
      name: "Steel Shots",
      grade: "Steel Shots",
      appearance: "Small cut pieces of steel",
      mainUse: "Shot blasting",
      packaging: "Shared on request",
    },
  ];

  const applications = [
    {
      title: "Rubber & Tyres",
      description: "Recovered carbon black blends with virgin carbon black in tyres, conveyor belts and other industrial rubber products.",
      benefits: ["Semi-reinforcing filler", "Consistent quality", "More than 85% GHG savings"],
    },
    {
      title: "Plastics",
      description: "Black masterbatch made with virgin polymer, for injection moulding, blow moulding, roto moulding and extrusion.",
      benefits: ["Black colour and opacity", "UV resistance", "Food-contact compliant grade available"],
    },
    {
      title: "Paints & Coatings",
      description: "Recovered carbon black used as a black pigment in protective, decorative and functional finishes.",
      benefits: ["Black pigment with consistent quality", "UV resistance", "Improved durability"],
    },
    {
      title: "Petrochemical Complexes",
      description: "Tyre pyrolysis oil: a circular input for the petrochemical chain for further refining and upgrading.",
      benefits: ["High-energy industrial oil", "Made from end-of-life tyres", "Supplied in tankers"],
    },
    {
      title: "Concrete & Building Materials",
      description: "Recycled pyrolysis steel wire used as a heavy aggregate, for concrete that needs extra weight and strength.",
      benefits: ["Counterweights and ballast", "Precast products and blocks", "Heavy mortars and grouts"],
    },
    {
      title: "Shot Blasting",
      description: "Steel shots used to clean metal and prepare it for painting or coating.",
      benefits: ["Rust and scale removal", "Surface preparation", "Reusable blasting media"],
    },
  ];

  const specSheets = technicalSpecs.map((spec) => ({
    name: spec.name,
    grade: spec.grade,
    rows: [
      { label: "Physical Appearance", value: spec.appearance ?? "" },
      { label: "Main Use", value: spec.mainUse ?? "" },
      { label: "Particle Size / Form", value: spec.particleSize ?? "" },
      { label: "Polymer", value: spec.polymer ?? "" },
      { label: "Carbon Content", value: spec.carbonContent ?? "" },
      { label: "Ash Content Tolerance", value: spec.ashContent ?? "" },
      { label: "Moisture Content", value: spec.moistureContent ?? "" },
      { label: "Bulk Density", value: spec.bulkDensity ?? "" },
      { label: "Packaging & Dispatch", value: spec.packaging ?? "" },
    ].filter((row) => row.value),
  }));

  return (
    <div className="w-full bg-[#120224] text-white">
      {/* ============================================================== */}
      {/* 01. HERO SECTION (Dynamic Product Image Switcher)             */}
      {/* ============================================================== */}
      <section className="relative min-h-[78vh] lg:min-h-[88vh] flex flex-col justify-center overflow-hidden pt-28 pb-16">
        {/* Dynamic product background images with smooth crossfade */}
        {heroProducts.map((p, idx) => (
          <img
            key={p.name}
            src={p.image}
            alt={p.name}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ease-in-out ${idx === 0 ? "brightness-[2.2]" : ""} ${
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
      {/* 02. PRODUCT PORTFOLIO: ASYMMETRIC / FULL-WIDTH CARDS        */}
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
                Six Materials. <br />
                <span className="text-[#c084fc]">Multiple Industrial Possibilities.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="mt-14 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full">
            {products.map((product, i) => (
              <Reveal key={product.number} delay={0.08 * i} className="h-full">
                <div className="group relative min-h-[500px] lg:min-h-[540px] w-full overflow-hidden bg-[#1e2530] border-b sm:border-r border-white/10 flex flex-col justify-end">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#1c2430]/65 group-hover:bg-[#1c2430]/45 transition-colors duration-500 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141a24]/95 via-[#141a24]/50 to-transparent pointer-events-none" />

                  <div className="relative z-10 w-full px-6 sm:px-8 xl:px-6 2xl:px-10 pb-10 pt-24 mt-auto flex flex-col justify-end">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
                      {product.title}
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
      <SectionRise id="specs" className="relative pt-24 sm:pt-32 pb-8 bg-white text-[#240643] scroll-mt-24">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-12 border-b border-[#240643]/10">
            <div>
              <Reveal>
                <SectionLabel tone="dark">TECHNICAL SPECIFICATIONS</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-3 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight text-[#240643] leading-[1.12]">
                  Product Specifications.
                </h2>
              </Reveal>
            </div>
            <p className="text-sm sm:text-base text-[#4b3e5e] max-w-md">
              A quick view of each product. Contact us for test reports and the full specification.
            </p>
          </div>

          <ScrollSpecs specs={specSheets} />
        </div>
      </SectionRise>

      {/* ============================================================== */}
      {/* CIRCULAR DIAGRAM (client's own) & THE SHARED PROCESS           */}
      {/* ============================================================== */}
      <section id="circular" className="scroll-mt-20 bg-white py-20 sm:py-28 text-[#240643]">
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel tone="dark">CIRCULAR BY DESIGN</SectionLabel>
            <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight leading-[1.12]">
              One Tyre. <span className="block text-[#7c3aed]">One Full Circle.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4b3e5e]">
              All our products come from the same loop. Collected tyres become carbon, oil, steel and rubber, and those materials go back into new products.
            </p>
          </Reveal>
          <Wipe className="lg:col-span-7">
            <img
              src="/images/finster-circular-process.jpg"
              alt="The Finster Carbon circle: collection, sorting and processing, pyrolysis, oil and steel, product re-entry, then back to collection"
              width={1024}
              height={858}
              className="mx-auto h-auto w-full max-w-[680px]"
            />
          </Wipe>
        </div>
      </section>

      <ScrollProcess
        label="HOW IT'S MADE"
        heading="From End-of-Life Tyre"
        accent="to Finished Material."
        text="One process, many products. Scroll to follow each stage."
        steps={processSteps}
      />

      {/* ============================================================== */}
      {/* VALUE CHAIN & END-USE INDUSTRIES (client diagram)             */}
      {/* ============================================================== */}
      <ValueChain />

      {/* ============================================================== */}
      {/* 04. INDUSTRY APPLICATIONS                                      */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#120224] text-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel tone="light">INDUSTRY APPLICATIONS</SectionLabel>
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
              <Reveal key={app.title} delay={0.08 * i} className="md:last:odd:col-span-2">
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
      <FinalCta
        heading="Need a material solution for your manufacturing process?"
        text="Share your requirements. Our team will review your enquiry and get back to you shortly."
        href="#contact"
        label="Request a Technical Discussion"
      />
    </div>
  );
}
