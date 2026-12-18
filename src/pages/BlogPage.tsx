import { useState } from "react";
import { useLeadForm } from "../lib/leads";
import { LeadFormExtras } from "../components/LeadFormExtras";
import { ArrowUpRight, Clock } from "lucide-react";
import { Reveal, SectionRise } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { images } from "../data/siteContent";

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [email, setEmail] = useState("");

  const articles = [
    {
      id: "1",
      category: "Material Innovation",
      tag: "rCB Formulation",
      title: "Understanding Recovered Carbon Black and Its Industrial Applications",
      snippet: "How micronized colloidal carbon particles derived from tyre pyrolysis match virgin furnace black performance in dynamic rubber compounds.",
      readTime: "5 min read",
      date: "October 2026",
      image: "/images/products/carbon-black.jpg",
    },
    {
      id: "2",
      category: "Circular Economy",
      tag: "Decarbonization",
      title: "Why Tyre Recovery Matters for the Future of Manufacturing",
      snippet: "Transforming 15 million annual waste tyres into secondary commodities slashes scope-3 footprint across global industrial supply chains.",
      readTime: "4 min read",
      date: "September 2026",
      image: images.brand,
    },
    {
      id: "3",
      category: "Technology",
      tag: "Process Engineering",
      title: "The Role of Process Control in Consistent Recovered Materials",
      snippet: "Continuous PLC automation and de-ashing technology: overcoming historical secondary batch variability in heavy industrial operations.",
      readTime: "6 min read",
      date: "August 2026",
      image: images.engineering,
    },
    {
      id: "4",
      category: "Industry Insights",
      tag: "Polymer Compounding",
      title: "Exploring the Applications of Recovered Materials in Plastics & Masterbatch",
      snippet: "Formulating high-jetness polyolefin masterbatches with secondary carbon black for blown film, agricultural mulch, and pipe extrusions.",
      readTime: "5 min read",
      date: "July 2026",
      image: "/images/products/black-masterbatch.jpg",
    },
  ];

  const categories = [
    { id: "all", label: "All Articles" },
    { id: "Material Innovation", label: "Material Innovation" },
    { id: "Circular Economy", label: "Circular Economy" },
    { id: "Technology", label: "Technology" },
    { id: "Industry Insights", label: "Industry Insights" },
  ];

  const filteredArticles =
    activeCategory === "all"
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  const newsletter = useLeadForm("Newsletter");
  const subscribed = newsletter.status === "sent";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    newsletter.send({ email });
  };

  return (
    <div className="w-full bg-[#120224] text-white">
      {/* ============================================================== */}
      {/* 01. HERO SECTION                                               */}
      {/* ============================================================== */}
      <section className="relative min-h-[70vh] lg:min-h-[75vh] flex items-center justify-center overflow-hidden pt-28 pb-20">
        <img
          src={images.brand}
          alt="Finster Carbon Knowledge & Insights"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-[#120224]/85 to-[#120224]/50" />

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 w-full">
          <div className="max-w-3xl">
            <Reveal>
              <SectionLabel tone="light">INSIGHTS &amp; PERSPECTIVES</SectionLabel>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-5 text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold tracking-tight text-white leading-[1.06]">
                Ideas That Move{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-[#c084fc]">
                  Materials Forward.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-purple-200/80 max-w-2xl font-light">
                Explore technical perspectives, processing innovations, and circular commodity developments shaping the future of industrial manufacturing.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 02. FEATURED ARTICLE                                           */}
      {/* ============================================================== */}
      <section className="relative py-16 sm:py-24 bg-[#0d011a] text-white border-y border-white/10">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="rounded-[32px] overflow-hidden bg-white/[0.04] border border-white/15 grid grid-cols-1 lg:grid-cols-12 shadow-2xl group">
            <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-[460px] overflow-hidden">
              <img
                src="/images/products/carbon-black.jpg"
                alt="Recovered Carbon Black"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full bg-[#7c3aed] text-white text-xs font-mono font-bold uppercase tracking-wider">
                FEATURED STORY
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#c084fc] font-semibold">
                  MATERIAL INNOVATION &bull; 6 MIN READ
                </span>
                <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  The Future of Recovered Carbon Black in Industrial Manufacturing.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-purple-200/80 leading-relaxed font-light">
                  How precision thermal processing and colloidal reinforcement are creating unprecedented substitution opportunities across rubber, plastics, and performance coatings industries.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-purple-300/70">By Dr. Marcus Vance &bull; Oct 2026</span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white hover:text-[#c084fc] transition-colors"
                >
                  <span>Read Story</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 03. CATEGORIES & EDITORIAL MAGAZINE GRID                       */}
      {/* ============================================================== */}
      <SectionRise className="relative py-24 sm:py-32 bg-white text-[#240643]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#240643]/10">
            <div>
              <Reveal>
                <SectionLabel tone="dark">KNOWLEDGE REPOSITORY</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#240643]">
                  Latest Insights
                </h2>
              </Reveal>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCategory(c.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider font-semibold transition-colors ${
                    activeCategory === c.id
                      ? "bg-[#7c3aed] text-white"
                      : "bg-[#240643]/5 text-[#240643] hover:bg-[#240643]/10"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredArticles.map((art) => (
              <div
                key={art.id}
                className="group rounded-3xl overflow-hidden bg-[#faf9fc] border border-[#240643]/8 shadow-sm hover:shadow-xl hover:border-[#7c3aed]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-zinc-200">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[11px] font-mono text-white font-semibold">
                      {art.tag}
                    </div>
                  </div>

                  <div className="p-7 sm:p-9">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#7c3aed] font-semibold">
                      <span>{art.category}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1 text-[#4b3e5e]">
                        <Clock className="w-3.5 h-3.5" />
                        {art.readTime}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#240643] group-hover:text-[#7c3aed] transition-colors leading-snug">
                      {art.title}
                    </h3>

                    <p className="mt-3 text-sm text-[#4b3e5e] leading-relaxed">
                      {art.snippet}
                    </p>
                  </div>
                </div>

                <div className="px-7 sm:px-9 pb-7 pt-2 flex items-center justify-between border-t border-[#240643]/8 text-xs font-mono text-[#4b3e5e]">
                  <span>Published {art.date}</span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 font-semibold text-[#7c3aed] hover:text-[#6d28d9]"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionRise>

      {/* ============================================================== */}
      {/* 04. NEWSLETTER / UPDATES                                       */}
      {/* ============================================================== */}
      <section className="relative py-24 sm:py-28 bg-[#120224] text-white border-t border-white/10 text-center">
        <div className="mx-auto max-w-2xl px-6 sm:px-10">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#c084fc]">
            NEWSLETTER
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Stay Connected With Material Innovation.
          </h2>
          <p className="mt-4 text-base text-purple-200/80 leading-relaxed font-light">
            Receive technical datasheets, circular economy case studies, and corporate quarterly developments directly from Finster Carbon.
          </p>

          {subscribed ? (
            <div className="mt-8 p-4 rounded-2xl bg-[#7c3aed]/20 border border-[#7c3aed]/40 text-[#c084fc] font-semibold text-sm">
              ✓ Thank you for subscribing to Finster Carbon insights!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="relative mt-8 max-w-md mx-auto space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your business email"
                className="flex-1 rounded-full bg-white/10 border border-white/20 px-6 py-3.5 text-sm text-white placeholder-purple-200/40 focus:outline-none focus:ring-2 focus:ring-[#7c3aed]"
              />
              <button
                type="submit"
                disabled={newsletter.status === "sending"}
                className="rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] disabled:opacity-60 disabled:cursor-wait px-7 py-3.5 text-sm font-bold text-white transition-colors"
              >
                {newsletter.status === "sending" ? "Subscribing…" : "Subscribe"}
              </button>
              </div>
              <LeadFormExtras
                tone="dark"
                consent={newsletter.consent}
                onConsent={newsletter.setConsent}
                trap={newsletter.trap}
                onTrap={newsletter.setTrap}
                error={newsletter.error}
              />
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
