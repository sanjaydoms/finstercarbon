import { motion, useReducedMotion } from "framer-motion";
import { Boxes, Car, Factory, Flame, Globe, Milk, Palette, Recycle, RefreshCw, Settings, Truck, Volleyball } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

// Content follows the value-chain diagram supplied by the client (December 2026).
const feedstock = [
  { name: "Tyre bales", image: "/images/infrastructure/infra-tyre-sorting.jpg" },
  { name: "20 mm chips", image: "/images/plant/processing-hall.webp", position: "0% 88%" },
];

const outputs = [
  { name: "Crumb Rubber", image: "/images/products/crumb-rubber.jpg" },
  { name: "Steel Shots", image: "/images/products/steel-shot-illustration.jpg" },
  { name: "Carbon Black", image: "/images/products/carbon-black.jpg", position: "28% 50%" },
  { name: "Retort Carbon", image: "/images/products/retort-carbon.png" },
  { name: "Steel Scrap", image: "/images/products/recovered-steel.jpg", position: "100% 90%" },
  { name: "Black Masterbatch", image: "/images/products/black-masterbatch.jpg" },
  { name: "Pyrolysis Oil", image: "/images/products/tyre-pyrolysis-oil.jpg" },
];

// "drop" places each icon along the arc on wide screens.
const industries = [
  { name: "Plastics", icon: Milk, drop: 0 },
  { name: "Automotive", icon: Car, drop: 36 },
  { name: "Furnace & Foundry", icon: Flame, drop: 57 },
  { name: "Refineries & Petrochemical Complexes", icon: Factory, drop: 64 },
  { name: "Dyes & Pigments", icon: Palette, drop: 57 },
  { name: "Sports", icon: Volleyball, drop: 36 },
  { name: "Cement & Brick Kiln", icon: Truck, drop: 0 },
];

const VIOLET = "#7c3aed";
const INK = "#240643";

// The two flowing outlines, in the coordinates of the client's diagram.
const FLOW = [
  { color: VIOLET, d: "M345 302V235Q345 195 305 195H110Q70 195 70 235V568Q70 608 110 608H305Q345 608 345 568V485L445 318V235Q445 195 485 195H680Q720 195 720 235V302" },
  { color: INK, d: "M445 502V568Q445 608 485 608H680Q720 608 720 568V485L820 318V235Q820 195 860 195H1055Q1095 195 1095 235V568Q1095 608 1055 608H860Q820 608 820 568V502" },
];
const DOTS = [
  { x: 345, y: 302, color: VIOLET },
  { x: 720, y: 302, color: VIOLET },
  { x: 445, y: 502, color: INK },
  { x: 820, y: 502, color: INK },
];

const FRAME =
  "flex items-center justify-center rounded-3xl border-2 border-[#7c3aed]/40 p-6 xl:aspect-[275/413] xl:rounded-none xl:border-0 xl:p-5";

function StageHeader({ icon: Icon, title }: { icon: typeof Globe; title: string }) {
  return (
    <div className="flex items-center gap-4 pb-5 xl:h-36 xl:flex-col xl:justify-end xl:gap-3 xl:text-center">
      <Icon className="h-10 w-10 text-[#7c3aed]" strokeWidth={1.6} aria-hidden="true" />
      <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
    </div>
  );
}

export function ValueChain() {
  const reduce = useReducedMotion();

  return (
    <section id="value-chain" className="scroll-mt-24 overflow-hidden border-t border-[#240643]/10 bg-[#faf9fc] py-24 text-[#240643] sm:py-32">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12">
        <Reveal className="max-w-3xl">
          <SectionLabel tone="dark">OUR VALUE CHAIN</SectionLabel>
          <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-bold leading-[1.12] tracking-tight">
            From Global Sourcing <span className="text-[#7c3aed]">to Finished Products.</span>
          </h2>
        </Reveal>

        <div className="relative mt-12 grid gap-12 xl:mt-8 xl:grid-cols-3 xl:gap-x-[9.756%]">
          <svg
            viewBox="70 195 1025 413"
            className="pointer-events-none absolute inset-x-0 top-36 hidden w-full overflow-visible xl:block"
            fill="none"
            aria-hidden="true"
          >
            {FLOW.map((line, i) => (
              <motion.path
                key={line.color}
                d={line.d}
                stroke={line.color}
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.6, delay: i * 0.7, ease: "easeInOut" }}
              />
            ))}
            {DOTS.map((dot) => (
              <circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={10} fill={dot.color} />
            ))}
          </svg>

          <div>
            <StageHeader icon={Globe} title="Global Sourcing" />
            <div className={FRAME}>
              <div className="grid w-full max-w-sm grid-cols-2 gap-5 xl:max-w-[170px] xl:grid-cols-1">
                {feedstock.map((item) => (
                  <figure key={item.name} className="text-center">
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[3/2] w-full rounded-xl object-cover"
                      style={{ objectPosition: item.position }}
                    />
                    <figcaption className="mt-2 text-sm font-semibold">{item.name}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <p className="mt-5 text-base leading-relaxed text-[#4b3e5e] xl:text-center">
              A global presence across the value chain, and one of the few companies to hold all government licences and approvals.
            </p>
          </div>

          <div>
            <StageHeader icon={Recycle} title="Processing & Upcycling" />
            <div className={FRAME}>
              <div className="relative flex h-40 w-40 items-center justify-center" aria-hidden="true">
                <RefreshCw className="absolute inset-0 h-full w-full text-[#7c3aed] motion-safe:animate-[spin_24s_linear_infinite]" strokeWidth={0.7} />
                <Settings className="h-16 w-16 text-[#240643]" strokeWidth={1.5} />
              </div>
            </div>
            <p className="mt-5 text-base leading-relaxed text-[#4b3e5e] xl:text-center">
              A state-of-the-art, fully integrated manufacturing facility.
            </p>
          </div>

          <div>
            <StageHeader icon={Boxes} title="Products" />
            <div className={FRAME}>
              <ul className="grid w-full grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4 xl:grid-cols-2">
                {outputs.map((item) => (
                  <li key={item.name} className="flex flex-col items-center text-center last:col-span-2 sm:last:col-span-1 xl:last:col-span-2">
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      className="h-14 w-14 rounded-full border border-[#240643]/10 bg-white object-cover"
                      style={{ objectPosition: item.position }}
                    />
                    <span className="mt-1.5 text-[13px] font-semibold leading-tight">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 text-base leading-relaxed text-[#4b3e5e] xl:text-center">
              Maximising the value of every recovered resource.
            </p>
          </div>
        </div>

        <div className="mt-24">
          <Reveal>
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl xl:text-center">End-Use Industries</h3>
          </Reveal>
          <div className="relative mt-10">
            <svg
              viewBox="0 0 1400 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 top-8 hidden h-[100px] w-full xl:block"
              fill="none"
              aria-hidden="true"
            >
              <path d="M100 0Q700 128 1300 0" stroke={VIOLET} strokeOpacity={0.5} strokeWidth={2} strokeDasharray="8 8" vectorEffect="non-scaling-stroke" />
            </svg>
            <ul className="relative grid gap-5 sm:grid-cols-2 xl:grid-cols-7 xl:gap-0">
              {industries.map(({ name, icon: Icon, drop }, i) => (
                <li key={name} className="xl:translate-y-[var(--drop)]" style={{ "--drop": `${drop}px` } as React.CSSProperties}>
                  <Reveal delay={0.05 * i} className="flex items-center gap-4 xl:flex-col xl:px-2 xl:text-center">
                    <span
                      className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: i % 2 ? INK : VIOLET }}
                    >
                      <Icon className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="text-base font-semibold leading-snug">{name}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
            <div className="hidden h-16 xl:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
