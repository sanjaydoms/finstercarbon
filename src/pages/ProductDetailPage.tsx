import { ArrowRight, Award, CheckCircle2 } from "lucide-react";
import { Reveal, SectionRise } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";

type ProductDetail = {
  breadcrumb: string;
  title: string;
  accent: string;
  image: string;
  intro: string;
  features: string[];
  certifications: string[];
  applications: (string | { title: string; detail: string })[];
  /** Commercial grade, as supplied by the client. Pages without it skip the section. */
  grade?: { label: string; value: string }[];
  gradeNote?: string;
};

const defineProducts = <K extends string>(details: Record<K, ProductDetail>) => details;

// Content follows the live finstercarbon.com product pages, plus client feedback from December 2026.
export const productDetails = defineProducts({
  tpo: {
    breadcrumb: "TYRE PYROLYSIS OIL",
    title: "Tyre Pyrolysis Oil",
    accent: "(TPO)",
    image: "/images/products/pyrolysis-oil.jpg",
    intro:
      "Tyre Pyrolysis Oil (TPO) is a high-energy liquid fuel derived from the thermal decomposition of waste tyres. It serves as a sustainable, cost-effective alternative to conventional fossil fuels, helping industries reduce their environmental footprint while maintaining high calorific efficiency.",
    features: [
      "A high-energy, eco-friendly industrial fuel recovered from recycled rubber waste.",
      "Transforming waste into power through energy-dense, high-grade tyre pyrolysis oil."
    ],
    certifications: [],
    applications: [
      "Petrochemical complexes",
      "Industrial furnaces",
      "Foundries",
      "Refinery feedstock",
      "Feedstock for carbon black",
      "Marine fuel"
    ],
    grade: [
      { label: "Physical appearance", value: "Liquid" },
      { label: "Packaging", value: "Tanker load" }
    ],
    gradeNote: "Need test reports or a full specification? Contact us and our team will share the details."
  },
  "crumb-rubber": {
    breadcrumb: "CRUMB RUBBER",
    title: "Crumb",
    accent: "Rubber",
    image: "/images/products/crumb-rubber.jpg",
    intro:
      "Crumb rubber is made from 100% recycled scrap tyres. Our advanced mechanical grinding process guarantees a clean granulate free of steel and fibres, making it suitable for high-performance industrial and consumer applications.",
    features: [
      "Multi-stage magnetic and air-suction separation ensures a 99.9% wire-free and fibre-free product.",
      "Uniform particle size distribution through precision sifting, for a consistent texture."
    ],
    certifications: [],
    applications: [
      "Rubberised asphalt for highways and noise-reducing pavements",
      "Sports turf infill and safety flooring for playgrounds",
      "Moulded and extruded rubber products such as tiles, mats and bumpers",
      "Civil engineering materials for vibration damping and lightweight fill",
      "Footwear soles and industrial goods requiring durability"
    ]
  },
  "black-masterbatch": {
    breadcrumb: "BLACK MASTERBATCH",
    title: "Black",
    accent: "Masterbatch",
    image: "/images/products/black-masterbatch.jpg",
    intro:
      "Black masterbatch is a highly concentrated granular additive used in the plastics industry to give thermoplastic products deep black colour, UV resistance and opacity. Ours is made with virgin polymer and offered with a carbon content of 30% to 45%, for injection moulding, blow moulding, roto moulding and extrusion.",
    features: [
      "Made from virgin polymer, for clean processing and consistent quality.",
      "Carbon content from 30% to 45%, so you can choose the loading that suits your product.",
      "High jetness: deep black colour with high gloss.",
      "Uniform colour dispersion: consistent colour and performance across the final product, preventing patches and surface defects.",
      "Compatible with a wide range of polymers, including PE, PC and ABS.",
      "Excellent opacity."
    ],
    certifications: ["RoHS", "Food grade"],
    applications: [
      { title: "Injection moulding", detail: "Buckets, chairs, crates, pallets and other solid articles" },
      { title: "Blow moulding", detail: "Barrels, carboys, jars and jerry cans" },
      { title: "Roto moulding", detail: "Water tanks" },
      { title: "Extrusion", detail: "Mulch film, garbage bags, pipes and pond liner geomembranes" }
    ],
    grade: [
      { label: "Physical appearance", value: "Granules" },
      { label: "Polymer", value: "LLDPE (virgin)" },
      { label: "Carbon content", value: "30% to 45%" },
      { label: "Moisture content", value: "< 0.3%" },
      { label: "Packaging", value: "25 kg laminated PP bags with HM liner" }
    ],
    gradeNote: "Need a specific carbon loading or a full specification? Contact us and our team will help."
  }
});

export type ProductSlug = keyof typeof productDetails;

export function ProductDetailPage({ slug }: { slug: ProductSlug }) {
  const p = productDetails[slug];

  return (
    <div className="w-full bg-white text-[#240643]">
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center pt-32 pb-20 bg-[#120224] text-white overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img
            src={p.image}
            alt=""
            className="w-full h-full object-cover object-center opacity-30 scale-105 filter grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120224] via-[#120224]/90 to-[#120224]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-transparent to-[#120224]/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 w-full">
          <Reveal>
            <div className="flex items-center gap-3 text-xs font-mono tracking-widest uppercase text-purple-300/80 mb-6">
              <a href="#/products" className="hover:text-white transition-colors">
                PRODUCTS
              </a>
              <span className="text-purple-400/50">/</span>
              <span className="text-white font-bold">{p.breadcrumb}</span>
            </div>
          </Reveal>

          <div className="max-w-4xl">
            <Reveal delay={0.06}>
              <h1 className="text-[clamp(2.8rem,6.2vw,5.5rem)] font-extrabold tracking-tight text-white leading-[1.04]">
                {p.title}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-300">
                  {p.accent}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-8 text-lg sm:text-xl text-purple-100/80 max-w-2xl leading-relaxed font-light">
                {p.intro}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#/contact"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#7c3aed] text-white text-sm font-semibold tracking-wide shadow-lg shadow-purple-900/40 hover:bg-[#6d28d9] transition-all duration-300"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#applications"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white text-sm font-semibold tracking-wide border border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                >
                  Explore Applications
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Features & certifications */}
      <SectionRise className="py-20 sm:py-28 bg-[#faf9fc] border-b border-[#240643]/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <Reveal>
            <SectionLabel tone="dark">KEY FEATURES & BENEFITS</SectionLabel>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {p.features.map((f, i) => (
              <Reveal key={f} delay={0.05 * i}>
                <div className="flex h-full items-start gap-3 p-6 rounded-2xl bg-white border border-[#240643]/10 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-[#7c3aed] flex-shrink-0 mt-0.5" />
                  <span className="text-base text-[#240643] leading-relaxed">{f}</span>
                </div>
              </Reveal>
            ))}
          </div>

          {p.certifications.length > 0 && (
            <Reveal delay={0.1}>
              <div className="mt-12">
                <SectionLabel tone="dark">CERTIFICATIONS</SectionLabel>
                <div className="mt-5 flex flex-wrap gap-3">
                  {p.certifications.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#240643] text-white text-sm font-semibold"
                    >
                      <Award className="w-4 h-4 text-purple-300" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </SectionRise>

      {/* Commercial grade */}
      {p.grade && (
        <section className="py-20 sm:py-28 bg-white border-b border-[#240643]/10">
          <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel tone="dark">COMMERCIAL GRADE</SectionLabel>
                <h2 className="mt-4 text-[clamp(2.1rem,4vw,3.25rem)] font-extrabold tracking-tight leading-[1.1]">
                  Product <span className="text-[#7c3aed]">specification.</span>
                </h2>
                <p className="mt-5 text-base text-[#4b3e5e] leading-relaxed max-w-md">{p.gradeNote}</p>
                <a
                  href="#/contact"
                  className="mt-7 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#240643] text-white text-sm font-semibold tracking-wide hover:bg-[#7c3aed] transition-all duration-300"
                >
                  Contact us for details
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-7" delay={0.08}>
              <dl className="rounded-2xl border border-[#240643]/10 bg-[#faf9fc] divide-y divide-[#240643]/10">
                {p.grade.map((row) => (
                  <div key={row.label} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 px-6 sm:px-8 py-5">
                    <dt className="sm:w-52 flex-shrink-0 text-sm text-[#5a4872]">{row.label}</dt>
                    <dd className="text-lg font-bold">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>
      )}

      {/* Applications */}
      <section id="applications" className={`scroll-mt-24 py-20 sm:py-28 ${p.grade ? "bg-[#faf9fc]" : "bg-white"}`}>
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <Reveal>
            <SectionLabel tone="dark">APPLICATIONS</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 text-[clamp(2.1rem,4vw,3.25rem)] font-extrabold tracking-tight leading-[1.1]">
              Where {p.title} {p.accent} <span className="text-[#7c3aed]">is used.</span>
            </h2>
          </Reveal>
          <div className={`mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 ${p.applications.length === 4 ? "" : "lg:grid-cols-3"}`}>
            {p.applications.map((item, i) => {
              const a = typeof item === "string" ? { title: item, detail: "" } : item;
              return (
              <Reveal key={a.title} delay={0.05 * i}>
                <div className="h-full p-6 rounded-2xl border border-[#240643]/10 bg-white">
                  <p className="text-base font-semibold leading-snug">{a.title}</p>
                  {a.detail && <p className="mt-2 text-base text-[#4b3e5e] leading-relaxed">{a.detail}</p>}
                </div>
              </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="py-20 bg-[#120224] text-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <SectionLabel tone="light">WRITE TO US</SectionLabel>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ask us about {p.title} {p.accent}.
            </h2>
          </div>
          <a
            href="#/contact"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#7c3aed] text-white text-sm font-semibold tracking-wide hover:bg-[#6d28d9] transition-all duration-300"
          >
            Send an Enquiry
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
