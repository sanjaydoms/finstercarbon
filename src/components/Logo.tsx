type LogoProps = {
  className?: string;
  variant?: "light" | "dark";
};

export function Logo({ className = "", variant = "light" }: LogoProps) {
  const src = variant === "dark" ? "/logo-dark.png" : "/logo.png";

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={src}
        alt="Finster Carbon"
        className="h-8 sm:h-9 md:h-10 w-auto object-contain"
        loading="eager"
      />
    </div>
  );
}