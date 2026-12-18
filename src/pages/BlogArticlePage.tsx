import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock } from "lucide-react";
import { Reveal, SectionRise, Wipe } from "../components/Reveal";
import { articles, readMinutes, type Article, type Block } from "../data/articles";

export function BlogArticlePage({ article }: { article: Article }) {
  const others = articles.filter((a) => a !== article);
  // Same category first, then the rest
  const related = [...others.filter((a) => a.category === article.category), ...others.filter((a) => a.category !== article.category)].slice(0, 3);

  return (
    <article className="w-full bg-[#120224] text-white">
      <header className="relative overflow-hidden pt-36 pb-20 sm:pb-24">
        <img src={article.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-[#120224]/85 to-[#120224]/60" />
        <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <Reveal>
            <a href="#/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-purple-200 hover:text-white transition-colors">
              <ArrowLeft className="w-4 h-4" />
              All articles
            </a>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-8 max-w-4xl text-[clamp(2.1rem,4.6vw,4rem)] font-extrabold tracking-tight leading-[1.1]">{article.title}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-purple-100/80 font-light">{article.snippet}</p>
            <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-purple-200/80">
              <span className="font-semibold text-[#c084fc]">{article.category}</span>
              <span>Finster Carbon</span>
              <span>{article.date}</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {readMinutes(article)} min read
              </span>
            </p>
          </Reveal>
        </div>
      </header>

      <SectionRise className="py-16 sm:py-24 bg-white text-[#240643]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <nav aria-label="In this article" className="hidden lg:block lg:col-span-4">
            <div className="sticky top-28">
              <p className="text-sm font-bold">In this article</p>
              <ul className="mt-4 space-y-1 border-l border-[#240643]/15">
                {article.sections.map((s, i) => (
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
            <div className="rounded-3xl bg-[#f4f0fa] p-6 sm:p-8">
              <h2 className="text-lg font-bold">Key points</h2>
              <ul className="mt-4 space-y-3">
                {article.takeaways.map((t) => (
                  <li key={t} className="flex gap-3 text-base leading-relaxed text-[#3a2a50]">
                    <Check className="w-5 h-5 mt-1 flex-shrink-0 text-[#7c3aed]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {article.sections.map((s, i) => (
              <section key={s.heading} id={`section-${i}`} className="scroll-mt-28 pt-12">
                <h2 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight leading-snug">{s.heading}</h2>
                {s.body.map((block, j) => (
                  <BodyBlock key={j} block={block} label={s.heading} />
                ))}
                {i === 1 && (
                  <Wipe>
                    <figure className="mt-10">
                      <img src={article.figure.src} alt="" className="aspect-[16/9] w-full rounded-3xl object-cover" />
                      <figcaption className="mt-3 text-sm text-[#5a4872]">{article.figure.caption}</figcaption>
                    </figure>
                  </Wipe>
                )}
              </section>
            ))}

            <div className="mt-14 rounded-3xl bg-[#120224] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="text-lg font-bold leading-snug max-w-sm">{article.cta.text}</p>
              <a
                href={article.cta.href}
                className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-full bg-[#7c3aed] px-7 py-3.5 text-sm font-semibold hover:bg-[#6d28d9] transition-colors"
              >
                {article.cta.label}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-[#240643]/10">
              <h2 className="text-lg font-bold">Sources</h2>
              <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed">
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="text-[#6d28d9] underline underline-offset-4 decoration-[#7c3aed]/30 hover:decoration-[#7c3aed]">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-[#5a4872]">
                This article is general information. Confirm any material choice with your own trials and the standards that apply to your product.
              </p>
            </div>
          </div>
        </div>
      </SectionRise>

      <section className="py-20 sm:py-24 bg-[#faf9fc] text-[#240643]">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Keep Reading</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={0.06 * i} className="h-full">
                <a
                  href={`#/blog/${a.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#240643]/10 bg-white hover:border-[#7c3aed]/40 hover:shadow-xl transition-all duration-300"
                >
                  <img src={a.image} alt="" className="aspect-[16/9] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm text-[#7c3aed] font-semibold">{a.category}</p>
                    <h3 className="mt-2 text-lg font-bold leading-snug group-hover:text-[#7c3aed] transition-colors">{a.title}</h3>
                    <p className="mt-auto pt-5 flex items-center justify-between text-sm text-[#4b3e5e]">
                      {readMinutes(a)} min read
                      <ArrowUpRight className="w-4 h-4 text-[#7c3aed]" />
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

function BodyBlock({ block, label }: { block: Block; label: string }) {
  if (typeof block === "string") return <p className="mt-5 text-[17px] leading-[1.75] text-[#3a2a50]">{block}</p>;

  if ("list" in block) {
    return (
      <ul className="mt-5 list-disc space-y-3 pl-5 text-[17px] leading-[1.7] text-[#3a2a50] marker:text-[#7c3aed]">
        {block.list.map((item) => (
          <li key={item} className="pl-1.5">
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-[#240643]/15" tabIndex={0} role="region" aria-label={`Table: ${label}`}>
      <table className="w-full min-w-[560px] text-left text-[15px] leading-snug">
        <thead className="bg-[#240643] text-white">
          <tr>
            {block.table.head.map((h, i) => (
              <th key={i} scope="col" className="px-5 py-3.5 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#240643]/10">
          {block.table.rows.map((row) => (
            <tr key={row[0]} className="even:bg-[#faf9fc] align-top">
              {row.map((cell, i) => (
                <td key={i} className={`px-5 py-3.5 ${i === 0 ? "font-semibold" : "text-[#4b3e5e]"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
