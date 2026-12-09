import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react";

type ArrowButtonProps = {
  href: string;
  label: string;
  variant?: "light" | "dark" | "accent";
  direction?: "up-right" | "down";
  className?: string;
};

export function ArrowButton({
  href,
  label,
  variant = "light",
  direction = "up-right",
  className = "",
}: ArrowButtonProps) {
  const Icon = direction === "down" ? ArrowDownIcon : ArrowUpRightIcon;
  const iconMotion =
    direction === "down"
      ? "group-hover:translate-y-0.5"
      : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

  const buttonStyles = {
    light:
      "border border-white/30 text-white bg-white/[0.06] hover:bg-white hover:text-[#250742] hover:border-white shadow-sm",
    dark:
      "border border-[#36175e]/30 text-[#36175e] bg-purple-50/50 hover:bg-[#36175e] hover:text-white hover:border-[#36175e] shadow-sm",
    accent:
      "bg-[#7c3aed] text-white hover:bg-[#6d28d9] shadow-lg shadow-purple-600/25",
  };

  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 rounded-full pl-6 pr-2.5 py-2 text-[14.5px] font-medium transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 ${buttonStyles[variant]} ${className}`}
    >
      <span>{label}</span>
      <span
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
          variant === "accent"
            ? "bg-white/20 text-white"
            : variant === "dark"
            ? "bg-[#36175e]/10 text-[#36175e] group-hover:bg-white/20 group-hover:text-white"
            : "bg-white/10 text-white group-hover:bg-[#250742]/10 group-hover:text-[#250742]"
        } transition-all duration-200`}
        aria-hidden="true"
      >
        <Icon
          className={`h-4 w-4 transition-transform duration-200 ease-out ${iconMotion}`}
          strokeWidth={2}
        />
      </span>
    </a>
  );
}