import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionRise, Wipe } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { products } from "../data/siteContent";

/** Opening statement. The product cards follow after the circular process section. */
export function MaterialsIntro() {
  return (
    <SectionRise
      id="materials"
      className="relative w-full scroll-mt-24 bg-[#f8f6fc] text-[#240643] overflow-hidden pt-20 sm:pt-24 lg:pt-32 pb-8 sm:pb-12 -mb-px"
    >
      {/* Soft atmospheric background ambient gradients */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, transparent 70%)",
          transform: "translateZ(0)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[550px] h-[550px] rounded-full pointer-events-none opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.06) 0%, transparent 70%)",
          transform: "translateZ(0)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        {/* ============================================================== */}
        {/* 01. SECTION HEADER                                            */}
        {/* ============================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel tone="dark">MATERIALS</SectionLabel>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-4 text-[clamp(2.5rem,4.5vw,4rem)] font-extrabold tracking-tight text-[#240643] leading-[1.08]">
                Materials engineered
                <br />
                <span className="text-[#7c3aed]">for what comes next.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4b3e5e] max-w-xl">
                Recovered resources. Reliable performance. Designed for demanding
                industrial applications.
              </p>
            </Reveal>
          </div>

          {/* Section CTA linking to the product cards */}
          <Reveal delay={0.15}>
            <div className="flex items-center">
              <a
                href="#our-products"
                className="group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-semibold tracking-wide text-white bg-[#7c3aed] hover:bg-[#6d28d9] shadow-lg shadow-purple-600/25 transition-all duration-300 hover:shadow-xl hover:shadow-purple-600/35 hover:-translate-y-0.5 active:scale-95"
              >
                <span>See Our Products</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

    </SectionRise>
  );
}

/** Product cards: full-width seamless vertical panels. */
export function Products() {
  return (
    <section id="our-products" className="relative w-full scroll-mt-16 bg-[#f8f6fc] text-[#240643] overflow-hidden pt-20 sm:pt-24">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <Reveal>
          <SectionLabel tone="dark">OUR PRODUCTS</SectionLabel>
          <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight leading-[1.12]">
            Explore Our <span className="text-[#7c3aed]">Product Range.</span>
          </h2>
        </Reveal>
      </div>
      <div className="mt-10 sm:mt-14 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full">
          {products.map((product, i) => (
            <Wipe key={product.number} delay={0.1 * (i % 3)} className="h-full">
              <div className="group relative min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] w-full overflow-hidden bg-[#1e2530] border-b sm:border-r border-white/10 flex flex-col justify-end">
                {/* Full-Bleed Background Image */}
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Matte Slate/Charcoal Overlay matching Reference UI (No Blur) */}
                <div
                  className="absolute inset-0 bg-[#1c2430]/65 group-hover:bg-[#1c2430]/50 transition-colors duration-500 pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#141a24]/95 via-[#141a24]/50 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Bottom-Aligned Content Block with Accent Underline */}
                <div className="relative z-10 w-full px-6 sm:px-8 lg:px-6 2xl:px-10 pb-8 sm:pb-10 lg:pb-12 pt-20 sm:pt-24 mt-auto flex flex-col justify-end">
                  <div>
                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl lg:text-[21px] 2xl:text-[25px] font-semibold tracking-tight text-white leading-[1.22] sm:min-h-[3.6rem] lg:min-h-[4rem] flex items-end">
                      {product.title}
                    </h3>

                    {/* Signature Horizontal Accent Line */}
                    <div className="mt-3.5 sm:mt-4 h-[3px] w-14 bg-[#a855f7] group-hover:w-20 transition-all duration-300" />

                    {/* Applications Line */}
                    <p className="mt-4 text-[11.5px] font-semibold tracking-[0.12em] text-[#c084fc] uppercase">
                      APPLICATIONS: {product.applications}
                    </p>

                    {/* Description */}
                    <p className="mt-2.5 sm:mt-3 text-[13.5px] leading-relaxed text-white/85 sm:min-h-[4.8rem] lg:min-h-[5.5rem]">
                      {product.description}
                    </p>

                    {/* Read More / Explore Button */}
                    <div className="mt-5 sm:mt-6 pt-1">
                      <a
                        href={product.href || "#contact"}
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#7c3aed] border border-white/20 hover:border-[#7c3aed] px-5 py-2 text-[13px] font-medium tracking-wide text-white transition-all duration-300 active:scale-95"
                      >
                        <span>{product.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Wipe>
          ))}
        </div>
      </div>
    </section>
  );
}
