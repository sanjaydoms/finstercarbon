import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Download,
  FileText,
  ShieldCheck,
  Package,
  Layers,
  Leaf,
  Sparkles,
  Send,
  Check,
  Flame,
  Award
} from "lucide-react";
import { Reveal, SectionRise } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { useLeadForm } from "../lib/leads";
import { LeadFormExtras } from "../components/LeadFormExtras";

export function RcbProductPage() {
  // State for interactive Process Step
  const [activeProcessStep, setActiveProcessStep] = useState(0);

  // State for Application Tabs
  const [activeAppTab, setActiveAppTab] = useState<"rubber" | "plastics" | "coatings">("rubber");

  // State for FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // State for Contact Enquiry Form
  const enquiry = useLeadForm("rCB enquiry");
  const formSubmitted = enquiry.status === "sent";
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    company: "",
    application: "Rubber Compounding",
    gradePreference: "ASTM Semi-Reinforcing Grade",
    estimatedVolume: "10 - 50 Metric Tons",
    message: ""
  });

  // State for TDS Request Modal
  const [showTdsModal, setShowTdsModal] = useState(false);
  const tds = useLeadForm("rCB datasheet request");
  const tdsSubmitted = tds.status === "sent";
  const [tdsEmail, setTdsEmail] = useState("");
  const closeTds = () => {
    setShowTdsModal(false);
    tds.reset();
  };

  const processSteps = [
    {
      num: "01",
      title: "End-of-Life Tyres",
      subtitle: "Feedstock Qualification",
      desc: "Discarded passenger and commercial truck radial tyres enter the resource recovery stream. Each tyre lot is inspected, sorted, and catalogued to ensure consistent baseline elastomer composition.",
      image: "/images/timeline/2009-tyre-recycling-plant.jpg",
      highlight: "100% Post-Consumer Tyre Feedstock",
      metrics: "Radial & Commercial Feedstock"
    },
    {
      num: "02",
      title: "Material Preparation",
      subtitle: "Mechanical Pre-Processing",
      desc: "Tyres undergo multi-stage mechanical shredding, primary magnetic separation to de-wire high-tensile bead steel, and precision granulating to produce uniform rubber chips calibrated for continuous feeding.",
      image: "/images/products/crumb-rubber.jpg",
      highlight: "High-Purity Rubber Granulate",
      metrics: "98% Steel Separation Efficiency"
    },
    {
      num: "03",
      title: "Pyrolysis",
      subtitle: "Continuous Thermal Decomposition",
      desc: "Thermal conversion takes place within an oxygen-depleted, sealed continuous reactor under precisely modulated vacuum and temperature curves, cracking long-chain hydrocarbons into oil vapor, syngas, and raw solid char.",
      image: "/images/plant/reactor-hall.webp",
      highlight: "Zero-Direct Flaring Closed Reactor",
      metrics: "Controlled Oxygen-Depleted Atmosphere"
    },
    {
      num: "04",
      title: "Carbon Recovery & Refining",
      subtitle: "De-ashing, Micronisation & Pelletisation",
      desc: "The raw carbonaceous solid is recovered, separated from residual sub-millimeter brass wires, de-ashed, jet-milled to tight particle distributions, and wet-pelletised with organic binders to eliminate airborne dust.",
      image: "/images/products/carbon-black.jpg",
      highlight: "ASTM-Equivalent Particle Geometry",
      metrics: "Jet-Milled & Pelletised Finish"
    },
    {
      num: "05",
      title: "Industrial Application",
      subtitle: "Quality Certified Compounding",
      desc: "Finished rCB lots are tested in our certified QA laboratory according to ASTM standards for surface area, structure, and ash content, then packaged in moisture-barrier bags for delivery to compounders worldwide.",
      image: "/images/timeline/future-circular-polymers.jpg",
      highlight: "ISO 9001 Batch-Certified Release",
      metrics: "ASTM D1765 / D6556 Compliance"
    }
  ];

  const appData = {
    rubber: {
      tagline: "Built for Demanding Rubber Formulations",
      desc: "Recovered carbon black (rCB), derived from end-of-life tyre pyrolysis, is a sustainable, semi-reinforcing filler used to replace or blend with virgin carbon black. It improves tensile strength, abrasion resistance and durability, with UV resistance, in tyres, conveyor belts, sealants and moulded rubber goods.",
      primaryApplications: [
        { name: "Tyres", detail: "Reinforcing filler that blends with or replaces virgin carbon black." },
        { name: "Tubes", detail: "Strength and durability with a lower carbon footprint." },
        { name: "Conveyor Belts", detail: "Abrasion resistance for demanding duty." },
        { name: "Rubber Fenders", detail: "Durable, impact-absorbing rubber compounds." },
        { name: "Oil Seals", detail: "Consistent quality for sealing components." },
        { name: "Gaskets", detail: "Strength and durability in sealing goods." },
        { name: "Rubber Profiles", detail: "Black reinforcement for extruded profiles." },
        { name: "Moulded & Extruded Rubber Products", detail: "Improved processing characteristics and consistent quality." }
      ],
      substitutionRate: "Up to 25% – 100% substitution of N660 / N774 virgin furnace grades depending on compound specs."
    },
    plastics: {
      tagline: "Circular Black Pigment & UV Stabilisation",
      desc: "Used in the plastics industry as a sustainable, cost-effective filler and pigment. Our rCB gives deep black colour, UV stabilisation, and antistatic and conductive properties to plastic products such as containers, films and pipes.",
      primaryApplications: [
        { name: "Black Masterbatch", detail: "Deep black pigmentation with consistent quality." },
        { name: "PVC Pipes", detail: "UV protection that extends product lifespan." },
        { name: "PVC Compounds", detail: "Black colourant with antistatic and conductive properties." },
        { name: "Reprocess Granules", detail: "Supports circular economy initiatives." }
      ],
      substitutionRate: "Complete or partial replacement of standard utility pigment blacks in masterbatch recipes."
    },
    coatings: {
      tagline: "Industrial Primers, Sealants & Protective Mastics",
      desc: "Carbon black is a key pigment and performance additive in protective, decorative and functional finishes. Finster Black's rCB is a high-quality black pigment and functional additive for paints, inks and coatings, giving intense colour, UV resistance and improved durability.",
      primaryApplications: [
        { name: "Paints", detail: "Deep, rich black colour and superior UV absorption." },
        { name: "Inks", detail: "Good dispersion properties in various binders." },
        { name: "Coatings", detail: "Enhanced scratch resistance; cost-effective, environmentally friendly pigment source." }
      ],
      substitutionRate: "Direct inclusion for pigmentary tinting and rheological reinforcement."
    }
  };

  const techSpecs = [
    { parameter: "Product Name", value: "Recovered Carbon Black (rCB)", testMethod: "Finster Grade Identifier", category: "General" },
    { parameter: "Physical Appearance", value: "Black Uniform Pelletised Granules or Milled Powder", testMethod: "Visual Inspection", category: "Physical" },
    { parameter: "Carbon Content (Fixed Carbon)", value: "> 80.0 – 85.0 %", testMethod: "ASTM D3172 Modified", category: "Composition" },
    { parameter: "Ash Content", value: "12.0 – 15.0 %", testMethod: "ASTM D1506", category: "Composition" },
    { parameter: "Total Moisture / Volatiles", value: "< 1.5 % (At Packaging)", testMethod: "ASTM D1509", category: "Physical" },
    { parameter: "Nitrogen Surface Area (NSA / BET)", value: "50 – 75 m²/g", testMethod: "ASTM D6556", category: "Surface" },
    { parameter: "Statistical Thickness Surface Area (STSA)", value: "48 – 70 m²/g", testMethod: "ASTM D6556", category: "Surface" },
    { parameter: "Oil Absorption Number (OAN)", value: "60 – 85 cm³/100g", testMethod: "ASTM D2414", category: "Structure" },
    { parameter: "Compressed Oil Absorption (COAN)", value: "55 – 70 cm³/100g", testMethod: "ASTM D3493", category: "Structure" },
    { parameter: "Sieve Residue (325 Mesh / 45 µm)", value: "< 0.05 % (500 ppm max)", testMethod: "ASTM D1514", category: "Purity" },
    { parameter: "Pour Density (Pelletised)", value: "360 – 440 kg/m³", testMethod: "ASTM D1513", category: "Bulk" },
    { parameter: "Heavy Metals / Leachate", value: "RoHS / REACH Compliant Screened", testMethod: "ICP-OES / EPA 3052", category: "Compliance" }
  ];

  const faqs = [
    {
      q: "What is Recovered Carbon Black (rCB)?",
      a: "Recovered Carbon Black (rCB) is an engineered secondary carbon material recovered through the continuous thermal pyrolysis of end-of-life tyres in an oxygen-depleted reactor. The process vaporises the volatile oils and syngas, leaving behind a high-purity carbonaceous char that is subsequently de-ashed, jet-milled, and pelletised into industrial-grade rCB."
    },
    {
      q: "How is rCB different from virgin carbon black?",
      a: "Virgin carbon black is manufactured via the partial combustion of virgin petroleum or coal tar feedstocks, generating up to 2.5–3.0 kg of direct CO2 emissions per kilogram produced. In contrast, Finster rCB is recovered from existing end-of-life rubber materials without burning virgin oil, reducing CO2 emissions by 85% compared with virgin carbon black production, while offering comparable reinforcing properties in selected rubber and plastic formulations."
    },
    {
      q: "Which industries use recovered carbon black?",
      a: "The largest consumers of rCB include tyre manufacturing (inner liners, apex, carcass plies), technical rubber goods (conveyor belts, dock fenders, seals, gaskets, extruded profiles), plastics compounding (black masterbatches, agricultural mulch films, conduit pipes), and industrial protective coatings (asphalt mastics, underbody sealers)."
    },
    {
      q: "Can rCB replace virgin carbon black completely?",
      a: "Depending on the application, rCB can replace between 15% and 100% of conventional virgin furnace blacks such as ASTM N660, N774, N550, or N330. For semi-reinforcing mechanical rubber goods, 50% to 100% substitution is frequently achieved. For high-stress dynamic applications, partial hybrid blending (20%–40% rCB) ensures equal tensile strength while meeting strict corporate circularity targets."
    },
    {
      q: "What technical specifications and grades are available?",
      a: "Finster Carbon produces both pelletised (low-dust) and milled powder rCB grades with BET surface areas ranging from 50 to 75 m²/g and oil absorption (OAN) between 60 and 85 cm³/100g. Detailed grade-specific Technical Data Sheets (TDS) and Certificates of Analysis (CoA) are provided with every batch."
    },
    {
      q: "Is recovered carbon black a truly sustainable material?",
      a: "Yes. By transforming discarded tyres—an urgent global waste hazard—into secondary carbon, rCB diverts valuable elastomers from landfills and scrap piles, prevents spontaneous landfill fires, and enables closed-loop circular manufacturing with 85% lower CO2 emissions compared to virgin carbon black production."
    },
    {
      q: "How can I request a sample lot or formal quotation?",
      a: "You can request a technical trial sample (1 kg, 5 kg, or 25 kg pilot bags) or a commercial volume quotation directly through the product enquiry form below or by emailing technical@finstercarbon.com. Our materials engineering team will review your compounding requirements and supply the optimal grade."
    }
  ];

  return (
    <div className="w-full bg-white text-[#240643] selection:bg-[#7c3aed] selection:text-white">
      {/* ============================================================== */}
      {/* 01. PRODUCT HERO (Dark Architectural Carbon Photography)       */}
      {/* ============================================================== */}
      <section className="relative min-h-[90vh] flex items-center pt-32 pb-24 bg-[#120224] text-white overflow-hidden border-b border-white/10">
        {/* Authentic Macro Texture Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/products/carbon-black.jpg"
            alt="Recovered Carbon Black Macro Texture"
            className="w-full h-full object-cover object-center opacity-30 scale-105 filter grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120224] via-[#120224]/90 to-[#120224]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-transparent to-[#120224]/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 w-full">
          {/* Minimal Breadcrumb & Technical Label */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono tracking-widest uppercase text-purple-300/80 mb-6">
              <a href="#/products" className="hover:text-white transition-colors">
                PRODUCTS
              </a>
              <span className="text-purple-400/50">/</span>
              <span className="text-white font-bold">RECOVERED CARBON BLACK</span>
              <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-purple-400/40 mx-2" />
              <span className="hidden sm:inline-block text-[11px] px-2.5 py-0.5 rounded-full bg-purple-900/60 border border-purple-400/30 text-purple-200">
                rCB / INDUSTRIAL MATERIALS / FINSTER CARBON
              </span>
            </div>
          </Reveal>

          {/* Oversized Typography Aligned Left */}
          <div className="max-w-4xl">
            <Reveal delay={0.06}>
              <h1 className="text-[clamp(2.8rem,6.2vw,5.5rem)] font-extrabold tracking-tight text-white leading-[1.04]">
                Recovered Carbon Black. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-300">
                  Reimagining Industrial Materials.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-8 text-lg sm:text-xl text-purple-100/80 max-w-2xl leading-relaxed font-light">
                Recovered carbon black (rCB) is a sustainable output from the pyrolysis of end-of-life tyres. It serves as a greener alternative to conventional petroleum-based carbon black, offering a lower carbon footprint for reinforcing rubber, plastics and coatings.
              </p>
            </Reveal>

            {/* CTAs */}
            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#7c3aed] text-white text-sm font-semibold tracking-wide shadow-lg shadow-purple-900/40 hover:bg-[#6d28d9] transition-all duration-300"
                >
                  Request Product Information
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#applications"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white text-sm font-semibold tracking-wide border border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                >
                  Explore Applications
                </a>

                <button
                  type="button"
                  onClick={() => setShowTdsModal(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-purple-200 text-sm font-medium hover:text-white transition-colors"
                >
                  <Download className="w-4 h-4 text-purple-400" />
                  Technical Datasheet
                </button>
              </div>
            </Reveal>
          </div>

          {/* Bottom Hero Metric Strip */}
          <Reveal delay={0.24}>
            <div className="mt-16 sm:mt-24 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-white">85%</span>
                <span className="text-xs text-purple-200/60 uppercase tracking-wider font-mono">CO2e Footprint Reduction</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-white">ASTM</span>
                <span className="text-xs text-purple-200/60 uppercase tracking-wider font-mono">D1765 / D6556 Testing</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-white">Pelletised</span>
                <span className="text-xs text-purple-200/60 uppercase tracking-wider font-mono">Low-Dust Handling</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-white">ISO 9001</span>
                <span className="text-xs text-purple-200/60 uppercase tracking-wider font-mono">Certified Batch Quality</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 02. PRODUCT INTRODUCTION (Warm White Crisp Editorial)          */}
      {/* ============================================================== */}
      <SectionRise className="relative py-24 sm:py-32 bg-[#faf9fc] text-[#240643] border-b border-[#240643]/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Headline & Editorial Overview */}
            <div className="lg:col-span-7">
              <Reveal>
                <SectionLabel tone="dark">PRODUCT OVERVIEW</SectionLabel>
              </Reveal>

              <Reveal delay={0.06}>
                <h2 className="mt-4 text-[clamp(2.3rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-[#240643] leading-[1.1]">
                  From End-of-Life Tyres <br />
                  <span className="text-[#7c3aed]">
                    to Industrial Value.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-6 space-y-4 text-[#4b3e5e] text-base sm:text-lg leading-relaxed font-normal">
                  <p>
                    Recovered Carbon Black (rCB) is a sustainable output from the pyrolysis of end-of-life tyres, and a greener alternative to conventional petroleum-based carbon black. Our rCB serves rubber, plastics, and paints and coatings, maintaining performance while reducing environmental impact.
                  </p>
                  <p>
                    It reduces carbon footprint, offers cost-effective material solutions, enhances material strength and durability, and contributes to circular economy initiatives. Production is ISO 9001:2015 certified.
                  </p>
                </div>
              </Reveal>

              {/* 4 Supporting Highlights */}
              <Reveal delay={0.18}>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Reduces carbon footprint.",
                    "Cost-effective material solution.",
                    "Consistent particle size distribution.",
                    "Excellent dispersion properties."
                  ].map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#240643]/10 shadow-sm"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#7c3aed] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-[#240643] font-semibold leading-snug">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Right Architectural Product Image */}
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="relative rounded-3xl overflow-hidden border border-[#240643]/10 bg-white p-3 shadow-xl">
                  <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden relative">
                    <img
                      src="/images/products/carbon-black.jpg"
                      alt="Finster Recovered Carbon Black Pellets"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120224]/90 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <span className="text-[11px] font-mono uppercase tracking-widest text-purple-300">
                        SURFACE SPECIFICATION
                      </span>
                      <h4 className="text-xl font-bold mt-1">
                        ASTM D6556 Surface Controlled
                      </h4>
                      <p className="text-xs text-purple-200/80 mt-1 leading-relaxed">
                        Granulated jet-black pellets engineered for rapid, dust-free dispersion in industrial mixing Banburys.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </SectionRise>

      {/* ============================================================== */}
      {/* 03. WHAT IS rCB? (Architectural Material Comparison)            */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-white text-[#240643] border-b border-[#240643]/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-3xl mx-auto">
            <Reveal>
              <SectionLabel tone="dark">UNDERSTANDING THE MATERIAL</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold tracking-tight text-[#240643] leading-[1.12]">
                Not All Carbon Has the Same Story.
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-5 text-base sm:text-lg text-[#4b3e5e] leading-relaxed font-normal">
                Conventional carbon black is generally manufactured from petroleum-derived feedstocks. Recovered Carbon Black comes from the recovery of carbon-rich material during tyre pyrolysis. Both materials can serve as fillers or pigments, but their properties and suitability depend on grade, processing and application requirements.
              </p>
            </Reveal>
          </div>

          {/* Side-by-Side Architectural Comparison Cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Card 1: Conventional Carbon Black */}
            <Reveal delay={0.15}>
              <div className="rounded-3xl bg-[#faf9fc] border border-[#240643]/15 p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between pb-6 border-b border-[#240643]/10">
                    <div>
                      <span className="text-xs font-mono text-[#7c3aed] tracking-widest uppercase">
                        PETROLEUM FEEDSTOCK
                      </span>
                      <h3 className="text-2xl font-bold text-[#240643] mt-1">
                        Conventional Carbon Black
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#240643]/5 text-[#4b3e5e] text-xs font-mono">
                      Traditional
                    </span>
                  </div>

                  <p className="mt-6 text-sm sm:text-base text-[#4b3e5e] leading-relaxed font-normal">
                    Produced through the thermal-oxidative decomposition of aromatic petroleum oils or coal tar distillates inside fuel-intensive furnace reactors.
                  </p>

                  <ul className="mt-6 space-y-3.5 text-sm text-[#4b3e5e]">
                    <li className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
                      <span>Manufactured from fossil fuels and petrochemical feedstocks</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
                      <span>High lifecycle greenhouse gas emissions (~2.5+ kg CO2/kg)</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
                      <span>Linear extraction model dependent on global crude oil pricing</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
                      <span>High ash purity with typical silica/zinc content below 0.5%</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#240643]/10 flex items-center justify-between text-xs font-mono text-[#4b3e5e]">
                  <span>SOURCE: Petroleum Feedstock</span>
                  <span>FOOTPRINT: High Fossil Intensity</span>
                </div>
              </div>
            </Reveal>

            {/* Card 2: Recovered Carbon Black */}
            <Reveal delay={0.2}>
              <div className="rounded-3xl bg-[#120224] text-white p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between h-full shadow-2xl">
                {/* Accent Badge */}
                <div className="absolute top-0 right-0 bg-[#7c3aed] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-4 py-1.5 rounded-bl-2xl">
                  CIRCULAR RECOVERY
                </div>

                <div>
                  <div className="flex items-center justify-between pb-6 border-b border-white/10">
                    <div>
                      <span className="text-xs font-mono text-purple-300 tracking-widest uppercase">
                        CIRCULAR POST-CONSUMER RESOURCE
                      </span>
                      <h3 className="text-2xl font-bold text-white mt-1">
                        Recovered Carbon Black (rCB)
                      </h3>
                    </div>
                  </div>

                  <p className="mt-6 text-sm sm:text-base text-purple-100/90 leading-relaxed font-light">
                    Recovered from end-of-life tyre materials through continuous controlled pyrolysis, followed by proprietary de-ashing, jet milling, and pelletising.
                  </p>

                  <ul className="mt-6 space-y-3.5 text-sm text-purple-100">
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-purple-300 flex-shrink-0" />
                      <span>Upcycled from 100% end-of-life tyres otherwise discarded</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-purple-300 flex-shrink-0" />
                      <span>85% reduction in CO2 emissions vs virgin carbon black</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-purple-300 flex-shrink-0" />
                      <span>Decoupled from crude oil volatility with circular supply stability</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-purple-300 flex-shrink-0" />
                      <span>Reinforcing elastomer performance comparable to N660 / N774</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-purple-300">
                  <span>SOURCE: End-of-Life Tyres</span>
                  <span>FOOTPRINT: 85% Lower CO2</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 04. THE RECOVERY PROCESS (Signature Experience: Waste to Carbon)*/}
      {/* ============================================================== */}
      <section id="process" className="relative py-24 sm:py-32 bg-[#120224] text-white border-b border-white/10 overflow-hidden">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/10">
            <div>
              <Reveal>
                <SectionLabel tone="light">FROM WASTE TO MATERIAL</SectionLabel>
              </Reveal>

              <Reveal delay={0.06}>
                <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-tight text-white leading-[1.08]">
                  Every Particle <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-400">
                    Has a Journey.
                  </span>
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <p className="text-sm sm:text-base text-purple-200/70 max-w-md font-light leading-relaxed">
                Discover the precision engineering that transforms discarded rubber into ASTM-grade secondary carbon. Select any stage to inspect the technical conversion parameters.
              </p>
            </Reveal>
          </div>

          {/* Interactive Horizontal Process Navigator */}
          <div className="mt-12">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {processSteps.map((step, idx) => (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveProcessStep(idx)}
                  className={`p-4 rounded-2xl text-left transition-all duration-300 border ${
                    activeProcessStep === idx
                      ? "bg-white text-[#120224] border-white shadow-xl shadow-purple-950/40"
                      : "bg-[#1b0533] text-white border-white/10 hover:border-purple-300/40 hover:bg-[#230842]"
                  }`}
                >
                  <h4 className="text-sm font-bold leading-snug">{step.title}</h4>
                </button>
              ))}
            </div>

            {/* Featured Active Stage Showcase */}
            <div className="mt-10 rounded-3xl bg-[#1a0533] border border-white/15 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Description & Specs */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="flex items-center gap-3">
                    <div>
                      <span className="text-xs font-mono tracking-widest text-purple-300 uppercase">
                        {processSteps[activeProcessStep].subtitle}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                        {processSteps[activeProcessStep].title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg text-purple-100/85 leading-relaxed font-light">
                    {processSteps[activeProcessStep].desc}
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                    <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/20">
                      <span className="text-[11px] font-mono text-purple-300/70 uppercase block">KEY SPECIFICATION</span>
                      <span className="text-sm font-bold text-white mt-1 block">
                        {processSteps[activeProcessStep].highlight}
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/20">
                      <span className="text-[11px] font-mono text-purple-300/70 uppercase block">PROCESS METRIC</span>
                      <span className="text-sm font-bold text-purple-300 mt-1 block">
                        {processSteps[activeProcessStep].metrics}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <span className="text-xs text-purple-300/60 font-mono">
                      * Matched to Finster Carbon continuous plant operational standards.
                    </span>
                  </div>
                </div>

                {/* Right Photographic View */}
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-white/20 bg-zinc-950 shadow-2xl">
                    <img
                      src={processSteps[activeProcessStep].image}
                      alt={processSteps[activeProcessStep].title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120224]/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-purple-200">
                      {processSteps[activeProcessStep].title}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 05. KEY FEATURES & BENEFITS (Warm White Two-Column Editorial)  */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#faf9fc] text-[#240643] border-b border-[#240643]/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          {/* Header */}
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel tone="dark">WHY RECOVERED CARBON BLACK</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.3rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-[#240643] leading-[1.1]">
                Performance Potential. <br />
                <span className="text-[#7c3aed]">
                  Resource Recovery.
                </span>
              </h2>
            </Reveal>
          </div>

          {/* Editorial Two-Column Grid */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[
              {
                num: "01",
                title: "Resource Recovery",
                subtitle: "Closed-Loop Resource Stewardship",
                desc: "Supports the systematic reuse of valuable carbon-rich materials derived from end-of-life tyres, redirecting finite industrial resources into high-value manufacturing cycles."
              },
              {
                num: "02",
                title: "Material Versatility",
                subtitle: "Multi-Polymer Compatibility",
                desc: "Suitable for selected industrial rubber compounds, technical plastics, and surface coatings, functioning effectively as both a semi-reinforcing matrix filler and deep black pigment."
              },
              {
                num: "03",
                title: "Durability Potential",
                subtitle: "Mechanical Reinforcement",
                desc: "Contributes to mechanical tensile strength, tear endurance, and wear resistance in suitable rubber compounds, matching the performance profiles of conventional N660/N774 grades."
              },
              {
                num: "04",
                title: "Material Consistency",
                subtitle: "Controlled Particle Distribution",
                desc: "Continuous automated de-ashing, fine jet-milling, and moisture-controlled pelletisation ensure repeatable dispersion behavior across industrial compounding Banburys."
              },
              {
                num: "05",
                title: "Circular Manufacturing",
                subtitle: "Scope 3 Carbon Mitigation",
                desc: "Significantly lowers the embodied carbon footprint of finished rubber and plastic components, directly advancing corporate circularity targets and ESG compliance."
              },
              {
                num: "06",
                title: "Cost Considerations",
                subtitle: "Predictable Material Sourcing",
                desc: "Provides a reliable, economically stable alternative to volatile petroleum-linked virgin carbon blacks, offering commercial stability across long-term compounding contracts."
              }
            ].map((feature, idx) => (
              <Reveal key={feature.num} delay={0.06 * idx}>
                <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#240643]/10 hover:border-[#7c3aed]/40 transition-all duration-300 relative group shadow-sm">
                  <div className="flex items-center justify-between pb-4 border-b border-[#240643]/10">
                    <span className="text-[11px] font-mono text-[#4b3e5e] uppercase">
                      {feature.subtitle}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#240643] mt-4 group-hover:text-[#7c3aed] transition-colors">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#4b3e5e] leading-relaxed font-normal">
                    {feature.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 06. INDUSTRY APPLICATIONS (Dark Interactive Tabs Layout)        */}
      {/* ============================================================== */}
      <section id="applications" className="relative py-24 sm:py-32 bg-[#120224] text-white border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          {/* Header */}
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="light">WHERE rCB MAKES AN IMPACT</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-tight text-white leading-[1.1]">
                One Recovered Material. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-400">
                  Multiple Industrial Applications.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-4 text-base sm:text-lg text-purple-200/75 leading-relaxed font-light">
                Engineered to meet specific mechanical, rheological, and pigmentary demands across industrial compounders.
              </p>
            </Reveal>
          </div>

          {/* Interactive Application Tabs */}
          <div className="mt-12">
            <div className="inline-flex p-1.5 rounded-full bg-[#1e0738] border border-white/15 gap-1.5">
              {[
                { id: "rubber", label: "Rubber Compounds", icon: Layers },
                { id: "plastics", label: "Plastics & Polymers", icon: Sparkles },
                { id: "coatings", label: "Paints & Coatings", icon: Flame }
              ].map(tab => {
                const Icon = tab.icon;
                const isActive = activeAppTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveAppTab(tab.id as any)}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-[#7c3aed] text-white shadow-lg shadow-purple-900/40"
                        : "text-purple-200 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content Display */}
            <div className="mt-10 rounded-3xl bg-[#1b0533] border border-white/15 p-8 sm:p-12 shadow-2xl">
              <div className="max-w-3xl">
                <span className="text-xs font-mono uppercase tracking-widest text-purple-300">
                  APPLICATION PROFILE
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {appData[activeAppTab].tagline}
                </h3>
                <p className="mt-3 text-base text-purple-100/80 leading-relaxed font-light">
                  {appData[activeAppTab].desc}
                </p>
              </div>

              {/* Application Sub-Areas Grid */}
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {appData[activeAppTab].primaryApplications.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-300/40 transition-all duration-300"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#c084fc]" />
                      <h4 className="text-base font-bold text-white">{item.name}</h4>
                    </div>
                    <p className="mt-2 text-xs text-purple-200/70 leading-relaxed font-light">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Substitution Rate Bar */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-300 flex-shrink-0" />
                  <span className="text-sm font-medium text-purple-100">
                    {appData[activeAppTab].substitutionRate}
                  </span>
                </div>

                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-white hover:text-purple-300 transition-colors"
                >
                  Enquire for {activeAppTab} trial samples
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 07. TECHNICAL SPECIFICATIONS (Warm White B2B Data Table)       */}
      {/* ============================================================== */}
      <section id="specs" className="relative py-24 sm:py-32 bg-white text-[#240643] border-b border-[#240643]/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#240643]/10">
            <div>
              <Reveal>
                <SectionLabel tone="dark">TECHNICAL INFORMATION</SectionLabel>
              </Reveal>

              <Reveal delay={0.06}>
                <h2 className="mt-4 text-[clamp(2.3rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-[#240643] leading-[1.1]">
                  Every Detail <br />
                  <span className="text-[#7c3aed]">
                    Matters.
                  </span>
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <p className="text-sm text-[#4b3e5e] max-w-sm font-normal">
                  Grade-specific technical properties tested in compliance with internationally recognised ASTM and ISO testing standards.
                </p>

                <button
                  type="button"
                  onClick={() => setShowTdsModal(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#7c3aed] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#6d28d9] transition-all flex-shrink-0"
                >
                  <FileText className="w-4 h-4" />
                  Request Full TDS
                </button>
              </div>
            </Reveal>
          </div>

          {/* Structured Technical Specifications Table */}
          <div className="mt-12 rounded-3xl bg-[#faf9fc] border border-[#240643]/15 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-[#240643]/10 bg-white text-xs font-mono tracking-wider text-[#7c3aed] uppercase">
                    <th className="py-4 px-6 sm:px-8">Parameter</th>
                    <th className="py-4 px-6 sm:px-8">Specification / Typical Range</th>
                    <th className="py-4 px-6 sm:px-8">Applicable Test Method</th>
                    <th className="py-4 px-6 sm:px-8">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#240643]/10 text-sm sm:text-base">
                  {techSpecs.map((spec, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-white transition-colors"
                    >
                      <td className="py-4 px-6 sm:px-8 font-semibold text-[#240643]">
                        {spec.parameter}
                      </td>
                      <td className="py-4 px-6 sm:px-8 font-mono text-[#240643] font-bold">
                        {spec.value}
                      </td>
                      <td className="py-4 px-6 sm:px-8 text-xs font-mono text-[#4b3e5e]">
                        {spec.testMethod}
                      </td>
                      <td className="py-4 px-6 sm:px-8 text-xs font-mono">
                        <span className="px-2.5 py-1 rounded-full bg-purple-50 text-[#7c3aed] border border-purple-200">
                          {spec.category}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-6 bg-white border-t border-[#240643]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#4b3e5e]">
              <span>* Values represent typical commercial production lot ranges. Batch-specific CoA provided with dispatch.</span>
              <span className="text-[#7c3aed] font-bold">FINSTER CARBON LABORATORY SPECIFICATION</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 08. QUALITY ASSURANCE & CERTIFICATIONS (Dark Carbon Laboratory) */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#120224] text-white border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Quality Points */}
            <div className="lg:col-span-7">
              <Reveal>
                <SectionLabel tone="light">QUALITY COMMITMENT</SectionLabel>
              </Reveal>

              <Reveal delay={0.06}>
                <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-tight text-white leading-[1.1]">
                  Quality Is Built Into <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-400">
                    Every Single Stage.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-6 text-base sm:text-lg text-purple-200/80 leading-relaxed font-light">
                  From material recovery to final product preparation, quality control plays an important role in ensuring consistency, application suitability, and seamless integration into compounder manufacturing lines.
                </p>
              </Reveal>

              {/* 5 Quality Content Blocks */}
              <div className="mt-8 space-y-4">
                {[
                  {
                    title: "Feedstock Sourcing & Screening",
                    desc: "Rigorous intake screening of incoming tyre feedstocks to ensure baseline polymer purity."
                  },
                  {
                    title: "Automated Particle-Size & Dispersion Analysis",
                    desc: "Continuous laser diffraction sizing and sieve verification to prevent oversize grits."
                  },
                  {
                    title: "Physical & Chemical Property Testing",
                    desc: "In-house ASTM laboratory measuring nitrogen surface area (BET), ash percentage, and OAN structure."
                  },
                  {
                    title: "Continuous Real-Time Process Control",
                    desc: "Real-time thermal monitoring of reactor vacuum and decomposition curves."
                  },
                  {
                    title: "Grade-Specific Quality Documentation",
                    desc: "Every pallet is supplied with a certified batch CoA detailing compliance benchmarks."
                  }
                ].map((item, idx) => (
                  <Reveal key={idx} delay={0.05 * idx}>
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#1d0638] border border-white/10">
                      <ShieldCheck className="w-5 h-5 text-purple-300 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-white">{item.title}</h4>
                        <p className="text-xs text-purple-200/70 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right ISO 9001:2015 Feature Card */}
            <div className="lg:col-span-5">
              <Reveal delay={0.18}>
                <div className="rounded-3xl bg-gradient-to-br from-[#230842] to-[#140428] border-2 border-purple-500/40 p-8 sm:p-10 shadow-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between pb-6 border-b border-white/15">
                    <span className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-purple-300">
                      <Award className="w-6 h-6" />
                    </span>
                    <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/20 text-purple-200 border border-purple-500/30">
                      CERTIFIED SYSTEM
                    </span>
                  </div>

                  <h3 className="text-3xl font-extrabold text-white mt-6">
                    ISO 9001:2015
                  </h3>
                  <p className="text-sm text-purple-200/80 mt-2 font-mono">
                    Quality Management System Certification
                  </p>

                  <p className="mt-4 text-sm text-purple-100/70 leading-relaxed font-light">
                    Our tyre processing, thermal conversion, carbon black recovery, and pelletisation facilities adhere to rigorous international Quality Management System protocols.
                  </p>

                  <div className="mt-8 pt-6 border-t border-white/10 space-y-2 text-xs font-mono text-purple-300/80">
                    <div className="flex justify-between">
                      <span>AUDIT STANDARD:</span>
                      <span className="text-white">ISO 9001:2015</span>
                    </div>
                    <div className="flex justify-between">
                      <span>APPLICABLE SCOPE:</span>
                      <span className="text-white">Tyre Recovery & rCB Refining</span>
                    </div>
                    <div className="flex justify-between">
                      <span>TRACEABILITY:</span>
                      <span className="text-white">Batch Lot Identification</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 09. PACKAGING & SUPPLY (Warm White Architectural)              */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#faf9fc] text-[#240643] border-b border-[#240643]/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          {/* Header */}
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="dark">PRODUCT HANDLING</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.3rem,4.5vw,3.75rem)] font-extrabold tracking-tight text-[#240643] leading-[1.1]">
                Ready for Industrial <br />
                <span className="text-[#7c3aed]">
                  Requirements.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-4 text-base sm:text-lg text-[#4b3e5e] leading-relaxed font-normal">
                Finster Carbon offers flexible, moisture-sealed packaging and containerised logistics tailored to seamless integration into compounder bulk handling or bag discharge stations.
              </p>
            </Reveal>
          </div>

          {/* Packaging Grid */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal delay={0.1}>
              <div className="p-8 rounded-3xl bg-white border border-[#240643]/10 flex flex-col justify-between h-full shadow-sm hover:border-[#7c3aed]/40 transition-all">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#7c3aed] flex items-center justify-center mb-6">
                    <Package className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#240643]">Standard Multi-Wall Bags</h3>
                  <p className="text-sm text-[#4b3e5e] mt-2 leading-relaxed">
                    20 kg or 25 kg multi-wall craft paper valve bags with internal polyethylene moisture liners. Easy manual handling for batch Banbury loading.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#240643]/10 text-xs font-mono text-[#7c3aed] font-bold">
                  WEIGHT: 20 kg / 25 kg Bags
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="p-8 rounded-3xl bg-white border border-[#240643]/10 flex flex-col justify-between h-full shadow-sm hover:border-[#7c3aed]/40 transition-all">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#7c3aed] flex items-center justify-center mb-6">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#240643]">FIBC Jumbo Bulk Bags</h3>
                  <p className="text-sm text-[#4b3e5e] mt-2 leading-relaxed">
                    500 kg or 1,000 kg woven polypropylene bulk big bags fitted with bottom discharge spouts and protective PE liners for automated dispensing systems.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#240643]/10 text-xs font-mono text-[#7c3aed] font-bold">
                  WEIGHT: 500 kg / 1,000 kg Big Bags
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="p-8 rounded-3xl bg-white border border-[#240643]/10 flex flex-col justify-between h-full shadow-sm hover:border-[#7c3aed]/40 transition-all">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#7c3aed] flex items-center justify-center mb-6">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#240643]">Palletisation & Container Delivery</h3>
                  <p className="text-sm text-[#4b3e5e] mt-2 leading-relaxed">
                    Shrink-wrapped, moisture-hooded wooden or plastic pallets optimised for standard 20 ft and 40 ft shipping containers and road freight.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#240643]/10 text-xs font-mono text-[#7c3aed] font-bold">
                  LOGISTICS: Global Sea & Road Freight
                </div>
              </div>
            </Reveal>
          </div>

          {/* Bottom Packaging CTA */}
          <div className="mt-12 text-center">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#7c3aed] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#6d28d9] transition-colors shadow-lg shadow-purple-900/30"
            >
              Discuss Your Supply Requirements
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 10. SUSTAINABILITY CONNECTION (Dark Forest-Green Accents)      */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-[#0c1410] text-white border-b border-white/10 overflow-hidden">
        {/* Deep Forest-Green Ambient Accent */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none opacity-20"
          style={{ background: "radial-gradient(circle, #059669 0%, transparent 70%)" }}
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 text-center">
          <Reveal>
            <SectionLabel tone="light">CIRCULAR IMPACT</SectionLabel>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="mt-4 text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl mx-auto">
              Giving Valuable Materials <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-white to-emerald-400">
                Another Purpose.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 text-base sm:text-xl text-emerald-100/80 max-w-3xl mx-auto leading-relaxed font-light">
              Recovered Carbon Black contributes to a circular material economy by returning carbon-rich resources from end-of-life tyres to industrial applications. Through material recovery and responsible resource utilisation, we aim to reduce dependence on conventional raw materials where technically suitable alternatives are possible.
            </p>
          </Reveal>

          {/* Environmental Metrics Callouts */}
          <Reveal delay={0.18}>
            <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-emerald-500/20 backdrop-blur-sm">
                <Leaf className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                <span className="block text-3xl font-extrabold text-white font-mono">85%</span>
                <span className="text-xs text-emerald-200/70 font-mono uppercase mt-1 block">CO2e Emissions Cut</span>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-emerald-500/20 backdrop-blur-sm">
                <Flame className="w-6 h-6 text-emerald-300 mx-auto mb-2" />
                <span className="block text-3xl font-extrabold text-white font-mono">Zero</span>
                <span className="text-xs text-emerald-200/70 font-mono uppercase mt-1 block">Direct Flaring Waste</span>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-emerald-500/20 backdrop-blur-sm">
                <Layers className="w-6 h-6 text-emerald-300 mx-auto mb-2" />
                <span className="block text-3xl font-extrabold text-white font-mono">100%</span>
                <span className="text-xs text-emerald-200/70 font-mono uppercase mt-1 block">Tyre Resource Reclaimed</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-12">
              <a
                href="#/sustainability"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-emerald-500 text-slate-950 text-xs font-bold uppercase tracking-wider hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-950/40"
              >
                Discover Our Sustainability Approach
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 11. FREQUENTLY ASKED QUESTIONS (Warm White Accordion)          */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-32 bg-white text-[#240643] border-b border-[#240643]/10">
        <div className="mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Reveal>
              <SectionLabel tone="dark">rCB KNOWLEDGE CENTRE</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold tracking-tight text-[#240643] leading-[1.12]">
                Everything You Need to Know About rCB.
              </h2>
            </Reveal>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#240643]/10 bg-[#faf9fc] overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 hover:bg-white transition-colors"
                  >
                    <span className="text-base sm:text-lg font-bold text-[#240643] leading-snug">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#7c3aed] flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-6 pt-2 text-sm sm:text-base text-[#4b3e5e] leading-relaxed font-normal border-t border-[#240643]/5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 12. PRODUCT ENQUIRY CTA & LEAD FORM (Dark Carbon B2B Closing)  */}
      {/* ============================================================== */}
      <section id="enquiry" className="relative py-24 sm:py-32 bg-[#120224] text-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Header & Context */}
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel tone="light">LET'S TALK MATERIALS</SectionLabel>
              </Reveal>

              <Reveal delay={0.06}>
                <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-tight text-white leading-[1.08]">
                  Looking for the <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-400">
                    Right Carbon Solution?
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-6 text-base sm:text-lg text-purple-200/80 leading-relaxed font-light">
                  Tell us about your application, technical requirements and supply needs. Let's explore the right recovered carbon black solution for your business.
                </p>
              </Reveal>

              <div className="mt-8 space-y-4 text-xs font-mono text-purple-300/80">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-purple-300" />
                  <span>Technical samples available in 1 kg, 5 kg, and 25 kg bags</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-purple-300" />
                  <span>Direct technical compounding consultation from materials engineers</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-purple-300" />
                  <span>Global pallet and container shipping capabilities</span>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#1b0533] border border-white/15 p-8 sm:p-10 shadow-2xl">
                {formSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 mx-auto flex items-center justify-center">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Enquiry Received</h3>
                    <p className="text-sm text-purple-200/80 max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Finster Carbon. Our materials engineering team will review your application requirements and respond within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        enquiry.reset();
                        setFormData({ ...formData, message: "" });
                      }}
                      className="mt-4 px-6 py-2.5 rounded-full bg-white/10 text-xs font-mono uppercase tracking-wider text-purple-200 hover:text-white"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={e => {
                      e.preventDefault();
                      enquiry.send({
                        name: formData.fullName,
                        email: formData.workEmail,
                        company: formData.company,
                        product: `rCB – ${formData.application}`,
                        grade: formData.gradePreference,
                        volume: formData.estimatedVolume,
                        message: formData.message,
                      });
                    }}
                    className="relative space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-purple-300 mb-2">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Sarah Jenkins"
                          className="w-full px-4 py-3 rounded-xl bg-[#120224] border border-white/15 text-white placeholder-purple-300/40 text-sm focus:outline-none focus:border-purple-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-purple-300 mb-2">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.workEmail}
                          onChange={e => setFormData({ ...formData, workEmail: e.target.value })}
                          placeholder="s.jenkins@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#120224] border border-white/15 text-white placeholder-purple-300/40 text-sm focus:outline-none focus:border-purple-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-purple-300 mb-2">
                          Company / Organization *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={e => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Rubber or Polymer Compounding Co."
                          className="w-full px-4 py-3 rounded-xl bg-[#120224] border border-white/15 text-white placeholder-purple-300/40 text-sm focus:outline-none focus:border-purple-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-purple-300 mb-2">
                          Target Application *
                        </label>
                        <select
                          value={formData.application}
                          onChange={e => setFormData({ ...formData, application: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#120224] border border-white/15 text-white text-sm focus:outline-none focus:border-purple-400"
                        >
                          <option value="Rubber Compounding">Rubber Compounding (Tyres / Belts / Seals)</option>
                          <option value="Plastics Masterbatch">Plastics Masterbatch & Films</option>
                          <option value="Paints & Coatings">Paints, Primer & Industrial Coatings</option>
                          <option value="Research & Development">R&D / Academic Investigation</option>
                          <option value="Other">Other Industrial Use</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-purple-300 mb-2">
                          Grade Preference
                        </label>
                        <select
                          value={formData.gradePreference}
                          onChange={e => setFormData({ ...formData, gradePreference: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#120224] border border-white/15 text-white text-sm focus:outline-none focus:border-purple-400"
                        >
                          <option value="ASTM Semi-Reinforcing Grade">Pelletised ASTM Semi-Reinforcing</option>
                          <option value="Milled Fine Powder Grade">Jet-Milled Fine Powder Grade</option>
                          <option value="Masterbatch Pigment Grade">Plastics Pigment Grade</option>
                          <option value="Sample Trial Lot">1 kg / 5 kg Trial Sample Kit</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-purple-300 mb-2">
                          Estimated Volume
                        </label>
                        <select
                          value={formData.estimatedVolume}
                          onChange={e => setFormData({ ...formData, estimatedVolume: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#120224] border border-white/15 text-white text-sm focus:outline-none focus:border-purple-400"
                        >
                          <option value="Trial Sample (< 100 kg)">Trial Sample Kit (&lt; 100 kg)</option>
                          <option value="1 - 10 Metric Tons">1 – 10 Metric Tons / Month</option>
                          <option value="10 - 50 Metric Tons">10 – 50 Metric Tons / Month</option>
                          <option value="50+ Metric Tons">50+ Metric Tons / Month (Full Container)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-purple-300 mb-2">
                        Technical Requirements or Questions
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please detail compound requirements, current virgin carbon grades being substituted (e.g. N660), or target specifications..."
                        className="w-full px-4 py-3 rounded-xl bg-[#120224] border border-white/15 text-white placeholder-purple-300/40 text-sm focus:outline-none focus:border-purple-400"
                      />
                    </div>

                    <LeadFormExtras
                      tone="dark"
                      consent={enquiry.consent}
                      onConsent={enquiry.setConsent}
                      trap={enquiry.trap}
                      onTrap={enquiry.setTrap}
                      error={enquiry.error}
                    />

                    <button
                      type="submit"
                      disabled={enquiry.status === "sending"}
                      className="w-full py-4 rounded-full bg-[#7c3aed] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#6d28d9] disabled:opacity-60 disabled:cursor-wait transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40"
                    >
                      <Send className="w-4 h-4" />
                      {enquiry.status === "sending" ? "Sending…" : "Send Product Enquiry"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* TDS REQUEST MODAL                                              */}
      {/* ============================================================== */}
      {showTdsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-3xl bg-[#120224] border border-white/20 p-8 shadow-2xl text-white">
            <button
              type="button"
              onClick={closeTds}
              aria-label="Close"
              className="absolute top-5 right-5 text-purple-300 hover:text-white text-lg"
            >
              ✕
            </button>

            {tdsSubmitted ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-purple-300 mx-auto" />
                <h4 className="text-xl font-bold">Request received</h4>
                <p className="text-xs text-purple-200/80 leading-relaxed">
                  Our team will email the rCB technical datasheet to {tdsEmail}.
                </p>
                <button
                  type="button"
                  onClick={closeTds}
                  className="mt-4 px-6 py-2.5 rounded-full bg-white text-[#120224] text-xs font-bold uppercase"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-purple-300">
                  TECHNICAL DATA SHEET
                </span>
                <h4 className="text-xl font-bold text-white mt-1">
                  Request rCB Specification Sheet
                </h4>
                <p className="text-xs text-purple-200/70 mt-2 leading-relaxed">
                  Enter your work email and our team will send you the rCB technical datasheet.
                </p>

                <form
                  onSubmit={e => {
                    e.preventDefault();
                    tds.send({ email: tdsEmail, product: "rCB technical datasheet" });
                  }}
                  className="relative mt-6 space-y-4"
                >
                  <input
                    type="email"
                    required
                    aria-label="Work email"
                    value={tdsEmail}
                    onChange={e => setTdsEmail(e.target.value)}
                    placeholder="s.jenkins@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#1b0533] border border-white/15 text-white placeholder-purple-300/40 text-sm focus:outline-none focus:border-purple-400"
                  />
                  <LeadFormExtras
                    tone="dark"
                    consent={tds.consent}
                    onConsent={tds.setConsent}
                    trap={tds.trap}
                    onTrap={tds.setTrap}
                    error={tds.error}
                  />
                  <button
                    type="submit"
                    disabled={tds.status === "sending"}
                    className="w-full py-3.5 rounded-full bg-[#7c3aed] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#6d28d9] disabled:opacity-60 disabled:cursor-wait transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40"
                  >
                    <Download className="w-4 h-4" />
                    {tds.status === "sending" ? "Sending…" : "Request Datasheet"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
