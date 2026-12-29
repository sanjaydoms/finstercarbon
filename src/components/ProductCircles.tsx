import { Wipe } from "./Reveal";

const IMG = "/images/products/";

// The Finster emblem on a 284 x 428 grid: three circles, plus one shape that joins the other three positions.
const JOINED =
  "M148 70A66 66 0 1 1 214 136A78 78 0 0 0 136 214A78 78 0 0 0 214 292A66 66 0 1 1 148 358A78 78 0 0 0 70 280A66 66 0 0 1 70 148A78 78 0 0 0 148 70Z";

// x and y are the centre of each position. Oil sits in the middle of the joined shape, the largest space.
const CIRCLES = [
  { name: ["Crumb", "Rubber"], href: "#/products/crumb-rubber", image: "crumb-rubber.jpg", x: 70, y: 70 },
  { name: ["Pyrolysis", "Steel Wire"], href: "#/products/pyrolysis-steel", image: "pyrolysis-steel-wire.webp", x: 214, y: 214 },
  { name: ["Steel", "Shots"], href: "#/products/steel-shots", image: "steel-shots-closeup.webp", x: 70, y: 358 },
];
const LOBES = [
  { name: ["Recovered", "Carbon Black"], href: "#/products/rcb", x: 214, y: 70 },
  { name: ["Tyre Pyrolysis", "Oil"], href: "#/products/tpo", x: 70, y: 214 },
  { name: ["Black", "Masterbatch"], href: "#/products/black-masterbatch", x: 214, y: 358 },
];

const photo = { preserveAspectRatio: "xMidYMid slice" };

/** The six products inside the Finster emblem shape (Home, About section). */
export function ProductCircles() {
  return (
    <Wipe delay={0.1} className="mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[460px]">
      <svg viewBox="0 0 284 428" className="block h-auto w-full" role="group" aria-label="Our products">
        <defs>
          <clipPath id="emblem-joined">
            <path d={JOINED} />
          </clipPath>
          {CIRCLES.map((p, i) => (
            <clipPath key={p.href} id={`emblem-circle-${i}`}>
              <circle cx={p.x} cy={p.y} r={66} />
            </clipPath>
          ))}
          {/* Soft joins where one photo meets the next inside the joined shape */}
          <linearGradient id="emblem-fade-top" gradientUnits="userSpaceOnUse" x1={154} y1={130} x2={130} y2={154}>
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <linearGradient id="emblem-fade-bottom" gradientUnits="userSpaceOnUse" x1={154} y1={298} x2={130} y2={274}>
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id="emblem-top" maskUnits="userSpaceOnUse" x={0} y={0} width={284} height={428}>
            <rect width={284} height={214} fill="url(#emblem-fade-top)" />
          </mask>
          <mask id="emblem-bottom" maskUnits="userSpaceOnUse" x={0} y={0} width={284} height={428}>
            <rect y={214} width={284} height={214} fill="url(#emblem-fade-bottom)" />
          </mask>
          {/* Shade behind each name */}
          <linearGradient id="emblem-shade" x1={0} y1={0} x2={0} y2={1}>
            <stop offset="0.3" stopColor="#120224" stopOpacity={0} />
            <stop offset="0.7" stopColor="#120224" stopOpacity={0.85} />
          </linearGradient>
          <radialGradient id="emblem-glow">
            <stop offset="0.4" stopColor="#120224" stopOpacity={0.8} />
            <stop offset="1" stopColor="#120224" stopOpacity={0} />
          </radialGradient>
        </defs>

        <g clipPath="url(#emblem-joined)">
          <rect width={284} height={428} fill="#fff" />
          <image href={`${IMG}tpo-sample.webp`} x={-6} y={118} width={152} height={228} {...photo} />
          <image href={`${IMG}rcb-beads.webp`} x={136} y={-12} width={156} height={156} mask="url(#emblem-top)" {...photo} />
          <image href={`${IMG}black-masterbatch.jpg`} x={110} y={254} width={174} height={174} mask="url(#emblem-bottom)" {...photo} />
          {/* Shade behind the names; on the bottle it stays inside the glass and hides the reflection */}
          <rect x={28} y={222} width={84} height={70} fill="url(#emblem-shade)" />
          <ellipse cx={214} cy={106} rx={52} ry={26} fill="url(#emblem-glow)" />
          <ellipse cx={214} cy={394} rx={52} ry={26} fill="url(#emblem-glow)" />
        </g>
        <path d={JOINED} fill="none" stroke="#c084fc" strokeWidth={1.5} />

        {CIRCLES.map((p, i) => (
          <g key={p.href}>
            <g clipPath={`url(#emblem-circle-${i})`}>
              <image href={IMG + p.image} x={p.x - 66} y={p.y - 66} width={132} height={132} {...photo} />
              <circle cx={p.x} cy={p.y} r={66} fill="url(#emblem-shade)" />
            </g>
            <circle cx={p.x} cy={p.y} r={66} fill="none" stroke="#c084fc" strokeWidth={1.5} />
          </g>
        ))}

        {[...CIRCLES, ...LOBES].map((p) => (
          <a key={p.href} href={p.href} aria-label={p.name.join(" ")} className="group focus-visible:outline-none">
            <circle
              cx={p.x}
              cy={p.y}
              r={62}
              strokeWidth={1.5}
              className="fill-transparent stroke-transparent transition-colors duration-200 group-hover:fill-white/10 group-focus-visible:stroke-white"
            />
            <text textAnchor="middle" className="fill-white text-[10.5px] font-semibold" aria-hidden="true">
              <tspan x={p.x} y={p.y + 33}>{p.name[0]}</tspan>
              <tspan x={p.x} y={p.y + 45}>{p.name[1]}</tspan>
            </text>
          </a>
        ))}
      </svg>
    </Wipe>
  );
}
