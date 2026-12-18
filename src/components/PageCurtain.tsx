import { motion } from "framer-motion";
import { EASE_OUT } from "./Reveal";

export type CurtainPhase = "idle" | "cover" | "reveal";

interface PageCurtainProps {
  phase: CurtainPhase;
  label: string;
  onCovered: () => void;
  onRevealed: () => void;
}

/** Brand panel that sweeps up over the old page and off the new one. Sits below the header, which stays usable. */
export function PageCurtain({ phase, label, onCovered, onRevealed }: PageCurtainProps) {
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-40 flex items-center justify-center border-y-4 border-[#a855f7] bg-[#1a032f]"
      initial="idle"
      animate={phase}
      variants={{
        idle: { y: "105%", visibility: "hidden", transition: { duration: 0 } },
        cover: { y: "0%", visibility: "visible", transition: { duration: 0.32, ease: EASE_OUT } },
        reveal: { y: "-105%", visibility: "visible", transition: { duration: 0.45, ease: [0.65, 0, 0.35, 1] } },
      }}
      onAnimationComplete={(finished) => {
        if (finished === "cover") onCovered();
        if (finished === "reveal") onRevealed();
      }}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <img src="/logo-icon-stroke-white.png" alt="" className="h-24 w-24 object-contain" />
        <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{label}</span>
      </div>
    </motion.div>
  );
}
