import { Calendar, Check, MapPin } from "lucide-react";
import { FinalCta } from "../components/FinalCta";
import { Reveal, SectionRise, Wipe } from "../components/Reveal";
import { SectionLabel } from "../components/SectionLabel";
import { csrActivities, csrPress, type CsrActivity } from "../data/csr";

const WRAP = "mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12";

const stats = [
  { value: "120", label: "Homes given electric cooktops" },
  { value: "160", label: "Students given school supplies" },
  { value: "100 LPH", label: "Drinking water plant for a school" },
  { value: "5", label: "Community programmes since September 2025" },
];

export function CsrPage() {
  return (
    <div className="w-full bg-[#120224] text-white">
      <section className="relative flex min-h-[75vh] items-center overflow-hidden pt-32 pb-20 lg:min-h-[85vh]">
        <img src="/images/csr/vashivali-school-group.webp" alt="" className="absolute inset-0 h-full w-full object-cover object-[center_75%] opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120224] via-[#120224]/75 to-[#120224]/55" />
        <div className={`relative z-10 w-full ${WRAP}`}>
          <Reveal>
            <SectionLabel tone="light">CORPORATE SOCIAL RESPONSIBILITY</SectionLabel>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold tracking-tight leading-[1.06]">
              Good Neighbours,{" "}
              <span className="block pb-[0.12em] text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-white to-[#c084fc]">Close to Home.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-purple-100/85 font-light">
              We support the schools and villages around our plant in Raigad, starting with what people tell us they need.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-8 lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-purple-100/85">{s.label}</dt>
                  <dd className="text-3xl sm:text-4xl font-bold tracking-tight">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <SectionRise className="bg-white py-24 text-[#240643] sm:py-32">
        <div className={WRAP}>
          <Reveal className="max-w-3xl">
            <SectionLabel tone="dark">OUR ACTIVITIES</SectionLabel>
            <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight leading-[1.12]">
              Practical Help, <span className="text-[#7c3aed]">Where It's Needed.</span>
            </h2>
          </Reveal>
          <div className="mt-16 space-y-20 sm:space-y-28">
            {csrActivities.map((a, i) => (
              <Activity key={a.title} activity={a} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </SectionRise>

      <section id="press" className="scroll-mt-20 bg-[#f4f0fa] py-24 text-[#240643] sm:py-32">
        <div className={WRAP}>
          <Reveal className="max-w-3xl">
            <SectionLabel tone="dark">IN THE NEWS</SectionLabel>
            <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold tracking-tight leading-[1.12]">
              Seven Papers, <span className="text-[#7c3aed]">One Village.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[#4b3e5e]">Our cooktop distribution in Vanivali was reported on 10 April 2026. Headlines are translated or shortened.</p>
          </Reveal>
          <ul className="mt-12 gap-6 sm:columns-2 lg:columns-3">
            {csrPress.map((p) => (
              <li key={p.paper} className="mb-6 break-inside-avoid overflow-hidden rounded-3xl border border-[#240643]/10 bg-white">
                <img src={p.image} width={p.width} height={p.height} alt={`Clipping from ${p.paper}`} loading="lazy" className="h-auto w-full" />
                <div className="p-6">
                  <p className="text-sm font-semibold text-[#7c3aed]">{p.paper}</p>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug">{p.headline}</h3>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta
        heading="Know Where We Could Help?"
        text="If your school or village is near our plant and needs support, tell us about it."
        href="#/contact"
        label="Get in Touch"
      />
    </div>
  );
}

function Activity({ activity: a, flip }: { activity: CsrActivity; flip: boolean }) {
  const [main, second] = a.images;
  return (
    <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <Wipe className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <div className={second ? "pb-12 sm:pb-20" : ""}>
          <div className="relative">
            <img src={main.src} alt={main.alt} loading="lazy" className={`w-full rounded-3xl object-cover ${second ? "aspect-[3/2]" : "aspect-[2/1]"}`} />
            {second && (
              <img
                src={second.src}
                alt={second.alt}
                loading="lazy"
                className={`absolute -bottom-12 aspect-[4/3] w-[46%] rounded-2xl border-4 border-white object-cover shadow-xl sm:-bottom-20 ${flip ? "left-4 sm:left-8" : "right-4 sm:right-8"}`}
              />
            )}
          </div>
        </div>
      </Wipe>
      <Reveal className="lg:col-span-5">
        <h3 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-balance">{a.title}</h3>
        <div className="mt-4 space-y-2 text-[15px] font-medium text-[#4b3e5e]">
          <p className="flex gap-2.5">
            <Calendar className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#7c3aed]" aria-hidden="true" />
            {a.date}
          </p>
          <p className="flex gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#7c3aed]" aria-hidden="true" />
            {a.place}
          </p>
        </div>
        <p className="mt-5 text-[17px] leading-[1.7] text-[#3a2a50]">{a.text}</p>
        <ul className="mt-5 space-y-2.5">
          {a.points.map((p) => (
            <li key={p} className="flex gap-3 text-base font-medium">
              <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#7c3aed]" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
        {a.partners && <p className="mt-5 text-sm leading-relaxed text-[#5a4872]">{a.partners}</p>}
      </Reveal>
    </article>
  );
}
