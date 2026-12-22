import { useState } from "react";
import { ArrowRight, Award, Check, CheckCircle2, ChevronDown, Leaf, Package, Send, ShieldCheck } from "lucide-react";
import { LeadFormExtras } from "../components/LeadFormExtras";
import { CtaTexture } from "../components/FinalCta";
import { Reveal, SectionRise, Wipe } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { productDetails, type ProductDetail, type ProductSlug } from "../data/productDetails";
import { useLeadForm } from "../lib/leads";

const WRAP = "relative mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12";
const H2 = "mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold tracking-tight leading-[1.1]";
// The padding keeps descenders (g, y, p) inside the clipped gradient.
const LIGHT_ON_DARK = "pb-[0.12em] text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-purple-400";
const FIELD =
  "w-full px-4 py-3 rounded-xl bg-[#120224] border border-white/15 text-white placeholder-purple-300/50 text-base focus:outline-none focus:border-purple-400";
const PRIMARY =
  "inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#7c3aed] text-white text-sm font-semibold tracking-wide shadow-lg shadow-purple-900/30 hover:bg-[#6d28d9] transition-all duration-300";

const qualityPoints = [
  { title: "Feedstock checks", desc: "Incoming material is inspected and sorted before it enters the process." },
  { title: "Process control", desc: "Each stage is monitored, so results stay steady from batch to batch." },
  { title: "In-house laboratory", desc: "Batches are tested in our own laboratory before dispatch." },
  { title: "Clear documentation", desc: "Ask us for the test reports and data sheets that apply to your order." },
];

export function ProductDetailPage({ slug }: { slug: ProductSlug }) {
  const p: ProductDetail = productDetails[slug];
  const name = `${p.title} ${p.accent}`;

  return (
    <div className="w-full bg-white text-[#240643]">
      <Hero p={p} />

      {/* Overview */}
      <SectionRise className="py-24 sm:py-32 bg-[#faf9fc] border-b border-[#240643]/10">
        <div className={`${WRAP} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel tone="dark">PRODUCT OVERVIEW</SectionLabel>
              <h2 className={H2}>
                {p.overview.heading} <span className="block text-[#7c3aed]">{p.overview.accent}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="mt-6 space-y-4 text-base sm:text-lg text-[#4b3e5e] leading-relaxed">
                {p.overview.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.14}>
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {p.overview.highlights.map((text) => (
                  <li key={text} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#240643]/10 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#7c3aed] flex-shrink-0 mt-0.5" />
                    <span className="text-[15px] font-semibold leading-snug">{text}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            {p.certifications.length > 0 && (
              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="text-sm text-[#5a4872]">Certifications</span>
                  {p.certifications.map((c) => (
                    <span key={c} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#240643] text-white text-sm font-semibold">
                      <Award className="w-4 h-4 text-purple-300" />
                      {c}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
          <Wipe className="lg:col-span-5" delay={0.1}>
            <figure className="rounded-3xl border border-[#240643]/10 bg-white p-3 shadow-xl">
              <img src={p.image} alt={name} className="aspect-[4/5] w-full rounded-2xl object-cover" />
              <figcaption className="px-3 pt-4 pb-2 text-sm text-[#4b3e5e]">{p.overview.caption}</figcaption>
            </figure>
          </Wipe>
        </div>
      </SectionRise>

      {/* Comparison */}
      <section className="py-24 sm:py-32 bg-white border-b border-[#240643]/10">
        <div className={WRAP}>
          <Reveal className="text-center max-w-3xl mx-auto">
            <SectionLabel tone="dark">UNDERSTANDING THE MATERIAL</SectionLabel>
            <h2 className={H2}>{p.comparison.heading}</h2>
            <p className="mt-5 text-base sm:text-lg text-[#4b3e5e] leading-relaxed">{p.comparison.text}</p>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[p.comparison.usual, p.comparison.ours].map((side, i) => (
              <Reveal key={side.title} delay={0.08 * i} className="h-full">
                <div
                  className={`h-full rounded-3xl p-8 sm:p-10 ${
                    i ? "bg-[#120224] text-white shadow-2xl" : "bg-[#faf9fc] border border-[#240643]/15"
                  }`}
                >
                  <span className={`text-xs font-mono tracking-widest ${i ? "text-purple-300" : "text-[#7c3aed]"}`}>{side.tag}</span>
                  <h3 className={`mt-1 pb-6 text-2xl font-bold border-b ${i ? "border-white/10" : "border-[#240643]/10"}`}>{side.title}</h3>
                  <p className={`mt-6 text-base leading-relaxed ${i ? "text-purple-100/90" : "text-[#4b3e5e]"}`}>{side.desc}</p>
                  <ul className={`mt-6 space-y-3.5 text-[15px] ${i ? "text-purple-100" : "text-[#4b3e5e]"}`}>
                    {side.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        {i ? (
                          <CheckCircle2 className="w-4 h-4 mt-1 text-purple-300 flex-shrink-0" />
                        ) : (
                          <span className="w-1.5 h-1.5 mt-2.5 mx-[5px] rounded-full bg-[#7c3aed] flex-shrink-0" />
                        )}
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process process={p.process} />

      {/* Benefits */}
      <section className="py-24 sm:py-32 bg-[#faf9fc] border-b border-[#240643]/10">
        <div className={WRAP}>
          <Reveal className="max-w-2xl">
            <SectionLabel tone="dark">KEY FEATURES & BENEFITS</SectionLabel>
            <h2 className={H2}>
              {p.benefits.heading} <span className="block text-[#7c3aed]">{p.benefits.accent}</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {p.benefits.items.map((item, i) => (
              <Reveal key={item.title} delay={0.06 * (i % 3)} className="h-full">
                <div className="h-full p-8 rounded-3xl bg-white border border-[#240643]/10 hover:border-[#7c3aed]/40 transition-colors duration-300 shadow-sm">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-base text-[#4b3e5e] leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Applications applications={p.applications} />
      <Specs specs={p.specs} />

      {/* Quality */}
      <section className="py-24 sm:py-32 bg-[#120224] text-white border-b border-white/10">
        <div className={`${WRAP} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel tone="light">QUALITY COMMITMENT</SectionLabel>
              <h2 className={H2}>
                Checked at <span className={LIGHT_ON_DARK}>Every Stage.</span>
              </h2>
            </Reveal>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {qualityPoints.map((item, i) => (
                <Reveal key={item.title} delay={0.05 * i} className="h-full">
                  <div className="h-full p-5 rounded-2xl bg-[#1d0638] border border-white/10">
                    <ShieldCheck className="w-5 h-5 text-purple-300" />
                    <h3 className="mt-3 text-base font-bold">{item.title}</h3>
                    <p className="mt-1 text-[15px] text-purple-200/75 leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="lg:col-span-5" delay={0.12}>
            <div className="rounded-3xl bg-gradient-to-br from-[#230842] to-[#140428] border-2 border-purple-500/40 p-8 sm:p-10 shadow-2xl">
              <Award className="w-10 h-10 text-purple-300" />
              <h3 className="mt-6 text-3xl font-extrabold">ISO 9001:2015</h3>
              <p className="mt-2 text-base text-purple-200/80">Certified quality management system</p>
              <p className="mt-4 text-base text-purple-100/75 leading-relaxed">
                Our operations are ISO 9001:2015 certified, so the same checks and records apply to every order.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Packaging & supply */}
      <section className="py-24 sm:py-32 bg-[#faf9fc] border-b border-[#240643]/10">
        <div className={WRAP}>
          <Reveal className="max-w-3xl">
            <SectionLabel tone="dark">PACKAGING & SUPPLY</SectionLabel>
            <h2 className={H2}>
              Ready When <span className="text-[#7c3aed]">You Are.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4b3e5e] leading-relaxed">{p.supply.text}</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {p.supply.cards.map((card, i) => (
              <Reveal key={card.title} delay={0.06 * i} className="h-full">
                <div className="h-full p-8 rounded-3xl bg-white border border-[#240643]/10 shadow-sm">
                  <Package className="w-7 h-7 text-[#7c3aed]" />
                  <h3 className="mt-5 text-xl font-bold">{card.title}</h3>
                  <p className="mt-2 text-base text-[#4b3e5e] leading-relaxed">{card.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Circular impact */}
      {p.circular && (
        <section className="relative py-24 sm:py-32 bg-[#0c1410] text-white overflow-hidden">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none opacity-20"
            style={{ background: "radial-gradient(circle, #059669 0%, transparent 70%)" }}
            aria-hidden="true"
          />
          <Reveal className={`${WRAP} text-center`}>
            <Leaf className="w-8 h-8 mx-auto mb-5 text-emerald-400" />
            <SectionLabel tone="light">CIRCULAR IMPACT</SectionLabel>
            <h2 className={H2}>
              {p.circular.heading}{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-white to-emerald-400">
                {p.circular.accent}
              </span>
            </h2>
            <p className="mt-6 text-base sm:text-xl text-emerald-100/80 max-w-3xl mx-auto leading-relaxed">{p.circular.text}</p>
            <a
              href="#/sustainability"
              className="mt-10 inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-emerald-500 text-slate-950 text-sm font-bold hover:bg-emerald-400 transition-colors"
            >
              Our Sustainability Approach
              <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>
        </section>
      )}

      <Faqs faqs={p.faqs} name={name} />
      <Enquiry enquiry={p.enquiry} name={name} />
    </div>
  );
}

function Hero({ p }: { p: ProductDetail }) {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 bg-[#120224] text-white overflow-hidden">
      <div className="absolute inset-0">
        <img src={p.heroImage} alt="" className="w-full h-full object-cover opacity-30 scale-105 grayscale contrast-125" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120224] via-[#120224]/90 to-[#120224]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-transparent to-[#120224]/80" />
      </div>

      <div className={`${WRAP} z-10 w-full`}>
        <Reveal>
          <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-purple-300/80 mb-6">
            <a href="#/products" className="hover:text-white transition-colors">
              PRODUCTS
            </a>
            <span className="text-purple-400/50">/</span>
            <span className="text-white font-bold">{p.breadcrumb}</span>
          </div>
        </Reveal>
        <div className="max-w-4xl">
          <Reveal delay={0.06}>
            <h1 className="text-[clamp(2.6rem,6vw,5.25rem)] font-extrabold tracking-tight leading-[1.04]">
              {p.title} {p.accent}. <span className={`block ${LIGHT_ON_DARK}`}>{p.tagline}</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 text-lg sm:text-xl text-purple-100/80 max-w-2xl leading-relaxed font-light">{p.intro}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#enquiry" className={PRIMARY}>
                Request Product Information
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#applications"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/10 text-sm font-semibold tracking-wide border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                Explore Applications
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.24}>
          <dl className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {p.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-sm text-purple-200/70">{m.label}</dt>
                <dd className="text-2xl sm:text-3xl font-extrabold">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Process({ process }: { process: ProductDetail["process"] }) {
  const [active, setActive] = useState(0);
  const step = process.steps[active];

  return (
    <section id="process" className="scroll-mt-20 py-24 sm:py-32 bg-[#120224] text-white">
      <div className={WRAP}>
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <SectionLabel tone="light">HOW IT'S MADE</SectionLabel>
            <h2 className={H2}>
              {process.heading} <span className={`block ${LIGHT_ON_DARK}`}>{process.accent}</span>
            </h2>
          </div>
          <p className="text-base text-purple-200/75 max-w-md leading-relaxed">{process.text}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-5 gap-3">
          {process.steps.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`p-4 rounded-2xl text-left text-[15px] font-bold leading-snug border transition-colors duration-300 last:col-span-2 lg:last:col-span-1 ${
                active === i ? "bg-white text-[#120224] border-white" : "bg-[#1b0533] border-white/10 hover:border-purple-300/40 hover:bg-[#230842]"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-3xl bg-[#1a0533] border border-white/15 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div aria-live="polite">
            <span className="text-sm text-purple-300">{step.subtitle}</span>
            <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold">{step.title}</h3>
            <p className="mt-5 text-base sm:text-lg text-purple-100/85 leading-relaxed">{step.desc}</p>
            <p className="mt-6 inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-500/20 text-[15px] font-bold">
              <CheckCircle2 className="w-5 h-5 text-purple-300 flex-shrink-0" />
              {step.highlight}
            </p>
          </div>
          <img src={step.image} alt="" className="aspect-[16/11] w-full rounded-2xl border border-white/20 object-cover" />
        </div>
      </div>
    </section>
  );
}

function Applications({ applications }: { applications: ProductDetail["applications"] }) {
  const [active, setActive] = useState(0);
  const tab = applications.tabs[active];

  return (
    <section id="applications" className="scroll-mt-20 py-24 sm:py-32 bg-[#120224] text-white">
      <div className={WRAP}>
        <Reveal className="max-w-3xl">
          <SectionLabel tone="light">APPLICATIONS</SectionLabel>
          <h2 className={H2}>
            {applications.heading} <span className={`block ${LIGHT_ON_DARK}`}>{applications.accent}</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-purple-200/75 leading-relaxed">{applications.text}</p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2">
          {applications.tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              className={`px-6 py-3 rounded-full text-sm font-semibold border transition-colors duration-300 ${
                active === i ? "bg-[#7c3aed] border-[#7c3aed]" : "bg-[#1e0738] border-white/15 text-purple-200 hover:text-white hover:border-white/40"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-3xl bg-[#1b0533] border border-white/15 p-6 sm:p-12">
          <h3 className="text-2xl sm:text-3xl font-extrabold">{tab.tagline}</h3>
          <p className="mt-3 max-w-3xl text-base text-purple-100/80 leading-relaxed">{tab.desc}</p>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tab.items.map((item) => (
              <li key={item.name} className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-base font-bold">{item.name}</h4>
                <p className="mt-1.5 text-[15px] text-purple-200/75 leading-relaxed">{item.detail}</p>
              </li>
            ))}
          </ul>
          <a href="#enquiry" className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold hover:text-purple-300 transition-colors">
            Ask about your application
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Specs({ specs }: { specs: ProductDetail["specs"] }) {
  return (
    <section id="specs" className="scroll-mt-20 py-24 sm:py-32 bg-white">
      <div className={WRAP}>
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <SectionLabel tone="dark">TECHNICAL INFORMATION</SectionLabel>
            <h2 className={H2}>
              Product <span className="text-[#7c3aed]">Specification.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-base text-[#4b3e5e] leading-relaxed">{specs.text}</p>
            <a href="#enquiry" className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#7c3aed] hover:text-[#240643] transition-colors">
              Request test reports
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="mt-12 rounded-3xl border border-[#240643]/15 bg-[#faf9fc] divide-y divide-[#240643]/10">
            {specs.rows.map((row) => (
              <div key={row.label} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 px-6 sm:px-8 py-5">
                <dt className="sm:w-64 flex-shrink-0 text-base text-[#5a4872]">{row.label}</dt>
                <dd className="text-lg font-bold">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {specs.table && (
          <Reveal delay={0.08}>
            <h3 className="mt-14 text-2xl font-bold">{specs.table.title}</h3>
            <div className="mt-5 rounded-3xl border border-[#240643]/15 overflow-x-auto" tabIndex={0} role="region" aria-label={specs.table.title}>
              <table className="w-full min-w-[860px] text-left text-[15px]">
                <thead className="bg-[#240643] text-white">
                  <tr>
                    {specs.table.head.map((h) => (
                      <th key={h} scope="col" className="py-4 px-5 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#240643]/10">
                  {specs.table.rows.map((row) => (
                    <tr key={row[0]} className="even:bg-[#faf9fc]">
                      {row.map((cell, i) =>
                        i === 0 ? (
                          <th key={i} scope="row" className="py-4 px-5 font-bold">
                            {cell}
                          </th>
                        ) : (
                          <td key={i} className="py-4 px-5 text-[#4b3e5e]">
                            {cell}
                          </td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-[#5a4872]">{specs.table.note}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function Faqs({ faqs, name }: { faqs: ProductDetail["faqs"]; name: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-12">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <SectionLabel tone="dark">QUESTIONS & ANSWERS</SectionLabel>
          <h2 className={H2}>
            Good to Know About <span className="text-[#7c3aed]">{name}.</span>
          </h2>
        </Reveal>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="rounded-2xl border border-[#240643]/10 bg-[#faf9fc] overflow-hidden">
              <h3>
                <button
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 text-base sm:text-lg font-bold leading-snug hover:bg-white transition-colors"
                >
                  {faq.q}
                  <ChevronDown className={`w-5 h-5 text-[#7c3aed] flex-shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} />
                </button>
              </h3>
              {open === i && <p className="px-6 sm:px-8 pb-6 text-base text-[#4b3e5e] leading-relaxed">{faq.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Enquiry({ enquiry, name }: { enquiry: ProductDetail["enquiry"]; name: string }) {
  const lead = useLeadForm(`${name} enquiry`);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    application: enquiry.applications[0],
    volume: enquiry.volumes[0],
    message: "",
  });
  const bind = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [key]: e.target.value }),
  });

  return (
    <section id="enquiry" className="relative scroll-mt-16 py-24 sm:py-32 bg-[#7c3aed] text-white overflow-hidden">
      <CtaTexture />
      <div className={`${WRAP} z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start`}>
        <Reveal className="lg:col-span-5">
          <SectionLabel tone="white">WRITE TO US</SectionLabel>
          <h2 className={H2}>
            {enquiry.heading} <span className="block">{enquiry.accent}</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-purple-100 leading-relaxed">{enquiry.text}</p>
        </Reveal>

        <div className="lg:col-span-7 rounded-3xl bg-[#1b0533] border border-white/15 p-6 sm:p-10 shadow-2xl">
          {lead.status === "sent" ? (
            <div role="status" className="py-12 text-center">
              <Check className="w-16 h-16 p-4 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300" />
              <h3 className="mt-4 text-2xl font-bold">Enquiry received</h3>
              <p className="mt-3 text-base text-purple-200/80">Thank you. Our team will review your requirements and get in touch.</p>
              <button
                type="button"
                onClick={() => {
                  lead.reset();
                  setForm({ ...form, message: "" });
                }}
                className="mt-6 px-6 py-3 rounded-full bg-white/10 text-sm font-semibold hover:bg-white/20 transition-colors"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                lead.send({
                  name: form.name,
                  email: form.email,
                  company: form.company,
                  phone: form.phone,
                  product: `${name} – ${form.application}`,
                  volume: form.volume,
                  message: form.message,
                });
              }}
              className="relative space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Full name *">
                  <input type="text" required autoComplete="name" className={FIELD} {...bind("name")} />
                </Field>
                <Field label="Work email *">
                  <input type="email" required autoComplete="email" className={FIELD} {...bind("email")} />
                </Field>
                <Field label="Company *">
                  <input type="text" required autoComplete="organization" className={FIELD} {...bind("company")} />
                </Field>
                <Field label="Phone">
                  <input type="tel" autoComplete="tel" className={FIELD} {...bind("phone")} />
                </Field>
                <Field label="Application">
                  <select className={FIELD} {...bind("application")}>
                    {enquiry.applications.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Estimated volume">
                  <select className={FIELD} {...bind("volume")}>
                    {enquiry.volumes.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="Your requirements">
                <textarea rows={4} className={FIELD} {...bind("message")} />
              </Field>
              <LeadFormExtras tone="dark" consent={lead.consent} onConsent={lead.setConsent} trap={lead.trap} onTrap={lead.setTrap} error={lead.error} />
              <button type="submit" disabled={lead.status === "sending"} className={`${PRIMARY} w-full disabled:opacity-60 disabled:cursor-wait`}>
                <Send className="w-4 h-4" />
                {lead.status === "sending" ? "Sending…" : "Send Enquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block mb-2 text-sm text-purple-200">{label}</span>
      {children}
    </label>
  );
}
