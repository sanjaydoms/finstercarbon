import { Logo } from "./Logo";
import { contactDetails, footerLinks, socialLinks } from "../data/siteContent";

const linkClass =
  "text-purple-200/70 transition-colors duration-200 ease-out hover:text-white focus-visible:outline-none focus-visible:text-white";

// Builds perspective-sloped, ultra-condensed display paths with sharp inward bevels for "FINSTER CARBON"
const WEDGE_W = 1200;
const WEDGE_H = 380;
const Y_BOT = 372;
function wedgePt(x0: number, x1: number, u: number, v: number): string {
  const x = x0 + (x1 - x0) * u;
  const yTop = 200 - (x / WEDGE_W) * 190;
  const y = yTop + (Y_BOT - yTop) * v;
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
}

type Cmd =
  | ["M", number, number]
  | ["L", number, number]
  | ["C", number, number, number, number, number, number]
  | ["Z"];

function compileGlyph(x0: number, x1: number, cmds: Cmd[]): string {
  return cmds
    .map((c) => {
      if (c[0] === "Z") return "Z";
      if (c[0] === "M" || c[0] === "L") {
        return `${c[0]}${wedgePt(x0, x1, c[1], c[2])}`;
      }
      return `C${wedgePt(x0, x1, c[1], c[2])}, ${wedgePt(x0, x1, c[3], c[4])}, ${wedgePt(x0, x1, c[5], c[6])}`;
    })
    .join(" ");
}

// Ultra-condensed letterforms with crisp inward-cutting triangular bevels matching reference
const GLYPH_CMDS: Record<string, Cmd[][]> = {
  F: [[
    ["M", 0, 0], ["L", 1, 0], ["L", 1, 0.21], ["L", 0.14, 0.21],
    ["L", 0.36, 0.30], ["L", 0.36, 0.43], ["L", 0.90, 0.43],
    ["L", 0.90, 0.61], ["L", 0.14, 0.61], ["L", 0.36, 0.70],
    ["L", 0.36, 1], ["L", 0, 1], ["Z"],
  ]],
  I: [[
    ["M", 0.20, 0], ["L", 0.80, 0], ["L", 0.80, 1], ["L", 0.20, 1], ["Z"],
  ]],
  N: [[
    ["M", 0, 0], ["L", 0.34, 0], ["L", 0.66, 0.64], ["L", 0.66, 0],
    ["L", 1, 0], ["L", 1, 1], ["L", 0.66, 1], ["L", 0.34, 0.36],
    ["L", 0.34, 1], ["L", 0, 1], ["Z"],
  ]],
  S: [[
    ["M", 0.94, 0.04], ["C", 0.78, -0.02, 0.22, -0.02, 0.06, 0.14],
    ["C", -0.02, 0.24, -0.02, 0.42, 0.14, 0.50],
    ["L", 0.62, 0.62], ["C", 0.68, 0.65, 0.68, 0.78, 0.56, 0.80],
    ["C", 0.40, 0.83, 0.18, 0.80, 0.04, 0.74], ["L", 0.04, 0.95],
    ["C", 0.24, 1.02, 0.76, 1.02, 0.92, 0.88],
    ["C", 1.02, 0.78, 1.02, 0.56, 0.84, 0.46],
    ["L", 0.38, 0.34], ["C", 0.32, 0.31, 0.32, 0.20, 0.44, 0.19],
    ["C", 0.60, 0.17, 0.80, 0.20, 0.94, 0.25], ["Z"],
  ]],
  T: [[
    ["M", 0, 0], ["L", 1, 0], ["L", 1, 0.22], ["L", 0.34, 0.22],
    ["L", 0.66, 0.31], ["L", 0.66, 1], ["L", 0.32, 1],
    ["L", 0.32, 0.22], ["L", 0, 0.22], ["Z"],
  ]],
  E: [[
    ["M", 0, 0], ["L", 1, 0], ["L", 1, 0.20], ["L", 0.14, 0.20],
    ["L", 0.36, 0.29], ["L", 0.36, 0.42], ["L", 0.88, 0.42],
    ["L", 0.88, 0.59], ["L", 0.14, 0.59], ["L", 0.36, 0.68],
    ["L", 0.36, 0.80], ["L", 1, 0.80], ["L", 1, 1], ["L", 0, 1], ["Z"],
  ]],
  R: [
    [
      ["M", 0, 0], ["L", 0.68, 0],
      ["C", 0.94, 0, 1.02, 0.12, 1.00, 0.29],
      ["C", 0.98, 0.43, 0.88, 0.52, 0.72, 0.55],
      ["L", 1, 1], ["L", 0.64, 1], ["L", 0.40, 0.56],
      ["L", 0.34, 0.56], ["L", 0.34, 1], ["L", 0, 1], ["Z"],
      // Inner counter with sharp inward top-left notch
      ["M", 0.14, 0.19], ["L", 0.34, 0.28], ["L", 0.34, 0.38],
      ["L", 0.58, 0.38], ["C", 0.68, 0.38, 0.68, 0.19, 0.58, 0.19], ["Z"],
    ],
  ],
  C: [[
    ["M", 0.96, 0.04], ["C", 0.76, -0.02, 0.22, -0.02, 0.08, 0.14],
    ["C", -0.02, 0.26, -0.02, 0.74, 0.08, 0.86],
    ["C", 0.22, 1.02, 0.76, 1.02, 0.96, 0.96],
    ["L", 0.96, 0.75], ["C", 0.78, 0.81, 0.46, 0.82, 0.38, 0.74],
    ["C", 0.34, 0.68, 0.34, 0.32, 0.38, 0.26],
    ["C", 0.46, 0.18, 0.78, 0.19, 0.96, 0.25], ["Z"],
  ]],
  A: [
    [
      ["M", 0.24, 0], ["L", 0.76, 0], ["L", 1, 1], ["L", 0.66, 1],
      ["L", 0.59, 0.72], ["L", 0.18, 0.72], ["L", 0.39, 0.80],
      ["L", 0.34, 1], ["L", 0, 1], ["Z"],
      // Inner triangle counter
      ["M", 0.44, 0.52], ["L", 0.56, 0.52], ["L", 0.50, 0.22], ["Z"],
    ],
  ],
  B: [
    [
      ["M", 0, 0], ["L", 0.66, 0],
      ["C", 0.92, 0, 0.98, 0.11, 0.96, 0.25],
      ["C", 0.95, 0.36, 0.86, 0.44, 0.76, 0.47],
      ["C", 0.90, 0.51, 1.00, 0.60, 1.00, 0.74],
      ["C", 1.00, 0.90, 0.88, 1, 0.64, 1],
      ["L", 0, 1], ["Z"],
      // Top counter with inward notch
      ["M", 0.14, 0.18], ["L", 0.34, 0.26], ["L", 0.34, 0.38], ["L", 0.56, 0.38],
      ["C", 0.64, 0.38, 0.64, 0.18, 0.56, 0.18], ["Z"],
      // Bottom counter
      ["M", 0.34, 0.58], ["L", 0.58, 0.58], ["C", 0.68, 0.58, 0.68, 0.81, 0.58, 0.81], ["L", 0.34, 0.81], ["Z"],
    ],
  ],
  O: [
    [
      ["M", 0.50, 0], ["C", 0.84, 0, 1, 0.12, 1, 0.50],
      ["C", 1, 0.88, 0.84, 1, 0.50, 1],
      ["C", 0.16, 1, 0, 0.88, 0, 0.50],
      ["C", 0, 0.12, 0.16, 0, 0.50, 0], ["Z"],
      // Inner oval counter
      ["M", 0.50, 0.20], ["C", 0.38, 0.20, 0.35, 0.28, 0.35, 0.50],
      ["C", 0.35, 0.72, 0.38, 0.80, 0.50, 0.80],
      ["C", 0.62, 0.80, 0.65, 0.72, 0.65, 0.50],
      ["C", 0.65, 0.28, 0.62, 0.20, 0.50, 0.20], ["Z"],
    ],
  ],
};

function buildFooterWordmarkPaths(): string[] {
  const chars = [
    { ch: "F", w: 60 },
    { ch: "I", w: 38 },
    { ch: "N", w: 72 },
    { ch: "S", w: 70 },
    { ch: "T", w: 68 },
    { ch: "E", w: 66 },
    { ch: "R", w: 74 },
    { ch: " ", w: 42 },
    { ch: "C", w: 76 },
    { ch: "A", w: 82 },
    { ch: "R", w: 82 },
    { ch: "B", w: 82 },
    { ch: "O", w: 86 },
    { ch: "N", w: 88 },
  ];
  const gap = 12;
  const totalUnits = chars.reduce((s, c) => s + c.w, 0) + gap * (chars.length - 1);
  const scale = WEDGE_W / totalUnits;
  let cursor = 0;
  const paths: string[] = [];

  for (const item of chars) {
    const x0 = cursor * scale;
    const x1 = (cursor + item.w) * scale;
    cursor += item.w + gap;
    if (item.ch === " ") continue;
    const shapes = GLYPH_CMDS[item.ch];
    if (!shapes) continue;
    for (const cmds of shapes) {
      paths.push(compileGlyph(x0, x1, cmds));
    }
  }
  return paths;
}

const WORDMARK_PATHS = buildFooterWordmarkPaths();

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0e011a] text-white border-t border-white/10 overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-12 pt-16 sm:pt-20 lg:pt-24">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-purple-200/60">
              Industrial innovation and resource recovery for a more circular future.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-[13px] font-bold tracking-[0.16em] text-purple-300 uppercase">
              EXPLORE
            </h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold tracking-[0.16em] text-purple-300 uppercase">
              CONTACT
            </h3>
            <address className="mt-5 space-y-3 text-[15px] not-italic">
              <a href={`mailto:${contactDetails.email}`} className={`block ${linkClass}`}>
                {contactDetails.email}
              </a>
              <a
                href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
                className={`block ${linkClass}`}
              >
                {contactDetails.phone}
              </a>
              <p className="leading-relaxed text-purple-200/60">
                {contactDetails.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </address>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-bold tracking-[0.16em] text-purple-300 uppercase">
              FOLLOW
            </h3>
            <ul className="mt-5 space-y-3 text-[15px]">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 sm:mt-18 pb-4 select-none overflow-hidden" aria-hidden="true">
          <svg
            viewBox={`0 0 ${WEDGE_W} ${WEDGE_H}`}
            className="w-full h-auto text-[#a855f7]/30"
            fill="currentColor"
          >
            {WORDMARK_PATHS.map((d, idx) => (
              <path key={idx} d={d} fillRule="evenodd" />
            ))}
          </svg>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-[14px] text-purple-200/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} Finster Carbon. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className={linkClass}>
              Privacy Policy
            </a>
            <a href="#terms" className={linkClass}>
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}