import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Download,
  ShieldCheck,
  Package,
  Layers,
  Send,
  Check,
  Award
} from "lucide-react";
import { Reveal, SectionRise } from "../components/Reveal";
import { CtaTexture } from "../components/FinalCta";
import { HeroOverlay } from "../components/HeroOverlay";
import { ProductEmails } from "../components/ProductEmails";
import { ScrollApplications } from "../components/ScrollApplications";
import { SectionLabel } from "../components/SectionLabel";
import { useLeadForm } from "../lib/leads";
import { LeadFormExtras } from "../components/LeadFormExtras";

export function RcbProductPage() {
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
    gradePreference: "Pelletised Semi-Reinforcing Grade",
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

  const applications = [
    {
      label: "Rubber",
      tagline: "Built for Demanding Rubber Formulations",
      desc: "Recovered carbon black (rCB), derived from end-of-life tyre pyrolysis, is a sustainable, semi-reinforcing filler that blends with virgin carbon black in rubber products.",
      items: [
        { name: "Tyres", detail: "Reinforcing filler that blends with virgin carbon black." },
        { name: "Tubes" },
        { name: "Conveyor Belts" },
        { name: "Rubber Fenders" },
        { name: "Oil Seals" },
        { name: "Gaskets" },
        { name: "Rubber Profiles" },
        { name: "Moulded, Extruded & Other Industrial Rubber Products" }
      ]
    },
    {
      label: "Plastics",
      tagline: "Black Colour, UV Resistance and Opacity",
      desc: "Our rCB gives black colour, UV resistance and opacity to plastic products. It is a black solid pigment with consistent quality, reliable UV resistance and thermal stability.",
      items: [
        { name: "Black Masterbatch" },
        { name: "PVC Pipes" },
        { name: "PVC Compounds" },
        { name: "Reprocess Granules" }
      ]
    },
    {
      label: "Paints & Coatings",
      tagline: "A Black Pigment for Surface Finishes",
      desc: "Our rCB is a black pigment for protective, decorative and functional finishes, giving colour, UV resistance and improved durability.",
      items: [{ name: "Paints" }, { name: "Coatings" }]
    }
  ];

  const faqs = [
    {
      q: "What is Recovered Carbon Black (rCB)?",
      a: "Recovered Carbon Black (rCB) is an engineered secondary carbon material recovered through the continuous thermal pyrolysis of end-of-life tyres in an oxygen-depleted reactor. The process vaporises the volatile oils and syngas, leaving behind a high-purity carbonaceous char that is then milled and pelletised into industrial-grade rCB."
    },
    {
      q: "How is rCB different from virgin carbon black?",
      a: "Virgin carbon black is manufactured via the partial combustion of virgin petroleum or coal tar feedstocks, generating up to 2.5–3.0 kg of direct CO2 emissions per kilogram produced. In contrast, Finster rCB is recovered from existing end-of-life rubber materials without burning virgin oil, with more than 85% GHG savings compared with virgin carbon black production, while offering comparable reinforcing properties in selected rubber and plastic formulations."
    },
    {
      q: "Which industries use recovered carbon black?",
      a: "The largest consumers of rCB include tyre manufacturing (inner liners, apex, carcass plies), technical rubber goods (conveyor belts, dock fenders, seals, gaskets, extruded profiles), plastics compounding (black masterbatches, agricultural mulch films, conduit pipes), and industrial protective coatings (asphalt mastics, underbody sealers)."
    },
    {
      q: "Can rCB replace virgin carbon black completely?",
      a: "Depending on the application, rCB can replace between 15% and 100% of conventional virgin furnace blacks such as N660, N774, N550, or N330. For semi-reinforcing mechanical rubber goods, 50% to 100% substitution is frequently achieved. For high-stress dynamic applications, partial hybrid blending (20%–40% rCB) ensures equal tensile strength while meeting strict corporate circularity targets."
    },
    {
      q: "What technical specifications and grades are available?",
      a: "Finster Carbon produces both pelletised (low-dust) and milled powder rCB. Contact us with your application and our team will share the technical data sheet for the right grade."
    },
    {
      q: "Is recovered carbon black a truly sustainable material?",
      a: "Yes. By transforming end-of-life tyres into secondary carbon, rCB diverts valuable elastomers from landfills and enables closed-loop circular manufacturing with more than 85% GHG savings compared to virgin carbon black production."
    },
    {
      q: "How can I request a sample lot or formal quotation?",
      a: "You can request a sample batch or a commercial quotation through the enquiry form below, or by emailing bp@finstercarbon.com. Our team will review your enquiry and get back to you shortly."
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
            src="/images/products/rcb-granules.webp"
            alt=""
            className="w-full h-full object-cover object-center brightness-[2.2]"
          />
          <HeroOverlay />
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
                <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-white">&gt; 85%</span>
                <span className="text-xs text-purple-200/60 uppercase tracking-wider font-mono">GHG Savings</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-white">Tested</span>
                <span className="text-xs text-purple-200/60 uppercase tracking-wider font-mono">Every Batch</span>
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
                      src="/images/products/rcb-beads.webp"
                      alt="Finster Recovered Carbon Black Pellets"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120224]/90 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <h4 className="text-xl font-bold">
                        Pelletized recovered carbon black
                      </h4>
                      <p className="text-xs text-purple-200/80 mt-1 leading-relaxed">
                        Black pellets engineered for rapid, dust-free dispersion in industrial mixers.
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
                    Recovered from end-of-life tyre materials through continuous controlled pyrolysis, followed by milling and pelletising.
                  </p>

                  <ul className="mt-6 space-y-3.5 text-sm text-purple-100">
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-purple-300 flex-shrink-0" />
                      <span>Upcycled from 100% end-of-life tyres otherwise discarded</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-purple-300 flex-shrink-0" />
                      <span>Reduction in CO₂ emissions versus virgin carbon black</span>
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
                  <span>FOOTPRINT: 85% Lower CO₂</span>
                </div>
              </div>
            </Reveal>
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
                desc: "Suitable for selected industrial rubber compounds, technical plastics, and surface coatings, functioning effectively as both a semi-reinforcing matrix filler and black pigment."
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
                desc: "Continuous milling and moisture-controlled pelletization ensure repeatable dispersion across compounding mixers."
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
      <ScrollApplications
        label="WHERE rCB MAKES AN IMPACT"
        heading="One Recovered Material."
        accent="Multiple Industrial Applications."
        text="Engineered to meet specific mechanical, rheological, and pigmentary demands across industrial compounders."
        tabs={applications}
      />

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
                    desc: "Precision sieve verification ensuring grit-free material and smooth compound processing."
                  },
                  {
                    title: "Physical & Chemical Property Testing",
                    desc: "Testing for toluene transmittance and other key properties before release."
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
                      <span className="text-white">Tyre Recovery & rCB Production</span>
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
                Finster Carbon offers flexible, moisture-sealed packaging and containerised logistics tailored to seamless integration into compounder material handling or bag discharge stations.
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
                  <h3 className="text-xl font-bold text-[#240643]">Multi-Layered Bags</h3>
                  <p className="text-sm text-[#4b3e5e] mt-2 leading-relaxed">
                    20 or 25 kg multi-layered bags with internal HM liners. Easy manual handling for batch loading.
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
                  <h3 className="text-xl font-bold text-[#240643]">FIBC Jumbo Bags</h3>
                  <p className="text-sm text-[#4b3e5e] mt-2 leading-relaxed">
                    500 kg or 1,000 kg bags fitted with bottom discharge spouts and protective liners for automated dispensing systems.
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
                    Shrink-wrapped, moisture-proofed wooden or plastic pallets optimised for standard 20 ft and 40 ft shipping containers and road freight.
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

          <Reveal delay={0.18}>
            <p className="mt-6 text-base sm:text-lg font-semibold text-white">
              More than 85% GHG savings. Zero landfill. 100% tyre resource recovery.
            </p>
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
      <section id="enquiry" className="relative py-24 sm:py-32 bg-[#7c3aed] text-white overflow-hidden">
        <CtaTexture />
        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Header & Context */}
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel tone="white">LET'S TALK MATERIALS</SectionLabel>
              </Reveal>

              <Reveal delay={0.06}>
                <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-tight text-white leading-[1.08]">
                  Looking for the <br />
                  Right Carbon Solution?
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-6 text-base sm:text-lg text-purple-100 leading-relaxed font-light">
                  Share your requirements. Our team will review your enquiry and get back to you shortly.
                </p>
              </Reveal>

              <div className="mt-8 space-y-4 text-xs font-mono text-purple-100">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Sample batches available upon formal request</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Direct technical compounding consultation from materials engineers</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Global pallet and container shipping capabilities</span>
                </div>
              </div>
              <ProductEmails emails={["bp@finstercarbon.com", "marketing1@finstercarbon.com"]} />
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
                      Thank you for contacting Finster Carbon. Our team will review your enquiry and get back to you shortly.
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
                          <option value="Pelletised Semi-Reinforcing Grade">Pelletised Semi-Reinforcing</option>
                          <option value="Milled Fine Powder Grade">Milled Fine Powder Grade</option>
                          <option value="Masterbatch Pigment Grade">Plastics Pigment Grade</option>
                          <option value="Sample Trial Lot">Trial Sample</option>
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
                          <option value="Trial Sample (< 100 kg)">Trial Sample (&lt; 100 kg)</option>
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
