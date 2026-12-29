import { FinalCta } from "../components/FinalCta";
import { Reveal, SectionRise } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { legalPages, type LegalPageContent, type LegalSlug } from "../data/legal";
import { contactDetails } from "../data/siteContent";

const linkClass = "text-[#6d28d9] font-semibold underline underline-offset-4 decoration-[#7c3aed]/30 hover:decoration-[#7c3aed]";

export function LegalPage({ slug }: { slug: LegalSlug }) {
  const page: LegalPageContent = legalPages[slug];
  const other: LegalSlug = slug === "terms" ? "privacy-policy" : "terms";

  return (
    <article className="w-full bg-[#120224] text-white">
      <header className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 pt-36 sm:pt-44 pb-16 sm:pb-20">
        <Reveal>
          <SectionLabel tone="light">LEGAL</SectionLabel>
          <h1 className="mt-5 text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold tracking-tight leading-[1.06]">{page.title}</h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-purple-200/80 font-light">{page.intro}</p>
          <p className="mt-6 text-sm text-purple-200/80">Last updated: {page.updated}</p>
        </Reveal>
      </header>

      <SectionRise className="py-16 sm:py-24 bg-white text-[#240643]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <nav aria-label="On this page" className="hidden lg:block lg:col-span-4">
            <div className="sticky top-28">
              <p className="text-sm font-bold">On this page</p>
              <ul className="mt-4 space-y-1 border-l border-[#240643]/15">
                {page.sections.map((s, i) => (
                  <li key={s.heading}>
                    {/* A button, because the address hash is used for page routing */}
                    <button
                      type="button"
                      onClick={() => document.getElementById(`section-${i}`)?.scrollIntoView({ behavior: "smooth" })}
                      className="-ml-px border-l-2 border-transparent py-1.5 pl-5 text-left text-[15px] leading-snug text-[#4b3e5e] hover:border-[#7c3aed] hover:text-[#7c3aed] transition-colors"
                    >
                      {s.heading}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-8 min-w-0 max-w-[720px]">
            {page.sections.map((s, i) => (
              <section key={s.heading} id={`section-${i}`} className="scroll-mt-28 pt-12 first:pt-0">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{s.heading}</h2>
                {s.body.map((block, j) =>
                  typeof block === "string" ? (
                    <p key={j} className="mt-4 text-[17px] leading-[1.75] text-[#3a2a50]">{block}</p>
                  ) : (
                    <ul key={j} className="mt-4 list-disc space-y-2.5 pl-5 text-[17px] leading-[1.7] text-[#3a2a50] marker:text-[#7c3aed]">
                      {block.map((item) => (
                        <li key={item} className="pl-1.5">{item}</li>
                      ))}
                    </ul>
                  )
                )}
              </section>
            ))}

            <address className="mt-6 rounded-3xl bg-[#f4f0fa] p-6 sm:p-8 text-[17px] leading-relaxed not-italic text-[#3a2a50]">
              {contactDetails.addresses[1].lines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
              <a href={`mailto:${contactDetails.email}`} className={`mt-4 block w-fit ${linkClass}`}>{contactDetails.email}</a>
              <a href={`tel:${contactDetails.phone.replace(/\s/g, "")}`} className={`mt-2 block w-fit ${linkClass}`}>{contactDetails.phone}</a>
            </address>

            <p className="mt-10 text-[17px] text-[#3a2a50]">
              See also: <a href={`#/${other}`} className={linkClass}>{legalPages[other].title}</a>
            </p>
          </div>
        </div>
      </SectionRise>

      <FinalCta heading="Have a Question?" text="Our team is happy to help with anything on this page." href="#/contact" label="Contact Our Team" />
    </article>
  );
}
