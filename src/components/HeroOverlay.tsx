/** Shading over a hero photo: darkest behind the text on the left, so the photo stays visible on the right. */
export function HeroOverlay({ green = false }: { green?: boolean }) {
  return green ? (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0 bg-[#04170f]/65 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#04170f]/90 sm:via-[#04170f]/70 sm:to-[#04170f]/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#04170f]/80 via-transparent to-[#04170f]/50" />
    </div>
  ) : (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0 bg-[#120224]/65 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#120224]/90 sm:via-[#120224]/70 sm:to-[#120224]/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120224]/80 via-transparent to-[#120224]/50" />
    </div>
  );
}
