import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/** Brand texture behind every closing section. The parent needs `relative`, and its content `relative z-10`. */
export function CtaTexture() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.06]"
      style={{ backgroundImage: "url('/cta-texture.png')", backgroundSize: "150px auto" }}
      aria-hidden="true"
    />
  );
}

type FinalCtaProps = {
  heading: string;
  text?: string;
  /** Sustainability page colour */
  green?: boolean;
} & ({ href: string; label: string } | { children: ReactNode });

/** Closing section shared by every page: one button, or a small form passed as children. */
export function FinalCta({ heading, text, green = false, ...action }: FinalCtaProps) {
  return (
    <section
      className={`relative py-24 sm:py-28 text-white text-center overflow-hidden ${green ? "bg-[#047857]" : "bg-[#7c3aed]"}`}
    >
      <CtaTexture />
      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-balance">{heading}</h2>
        {text && <p className={`mt-5 text-base sm:text-lg max-w-xl mx-auto ${green ? "text-emerald-50" : "text-purple-100"}`}>{text}</p>}
        {"children" in action ? (
          action.children
        ) : (
          <a
            href={action.href}
            className={`mt-8 inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-sm font-bold transition-all duration-300 shadow-xl ${
              green ? "text-[#04170f] hover:bg-emerald-50" : "text-[#160226] hover:bg-purple-50"
            }`}
          >
            <span>{action.label}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>
    </section>
  );
}
