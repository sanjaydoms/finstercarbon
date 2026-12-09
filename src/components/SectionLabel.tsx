import React from "react";

type SectionLabelProps = {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

export function SectionLabel({
  children,
  tone = "dark",
  className = "",
}: SectionLabelProps) {
  const textColor = tone === "dark" ? "text-[#581c87]" : "text-[#c084fc]";

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <span
        className={`text-[12.5px] font-bold tracking-[0.22em] uppercase ${textColor}`}
      >
        {children}
      </span>
    </div>
  );
}