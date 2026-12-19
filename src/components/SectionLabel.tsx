import React from "react";

const TONES = {
  dark: "text-[#581c87]",
  light: "text-[#c084fc]",
  white: "text-white",
  green: "text-[#047857]",
  greenLight: "text-[#6ee7b7]",
};

type SectionLabelProps = {
  children: React.ReactNode;
  tone?: keyof typeof TONES;
  className?: string;
};

export function SectionLabel({
  children,
  tone = "dark",
  className = "",
}: SectionLabelProps) {
  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <span
        className={`text-[12.5px] font-bold tracking-[0.22em] uppercase ${TONES[tone]}`}
      >
        {children}
      </span>
    </div>
  );
}