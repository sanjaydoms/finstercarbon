import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "./Reveal";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-center items-center text-white select-none"
      style={{
        background:
          "radial-gradient(125% 100% at 50% 30%, #6817a0 0%, #4f0f7f 35%, #2a0747 70%, #160226 100%)",
      }}
    >
      {/* Ambient background lighting highlights */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50 mix-blend-screen"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 25%, rgba(168, 85, 247, 0.35) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />


      {/* Main Hero Copy - Centered exactly as in reference */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-24 pb-32 sm:pt-28 sm:pb-36 text-center">
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold text-white tracking-tight leading-[1.08] text-center"
        >
          Engineering a More
          <br />
          Circular Future.
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.16 }}
          className="mt-6 sm:mt-7 text-base sm:text-lg md:text-xl text-white/90 font-light leading-relaxed max-w-2xl mx-auto text-center"
        >
          Building a future where industrial expertise and responsible
          <br className="hidden sm:inline" />
          {" "}resource management come together to
          <br className="hidden sm:inline" />
          {" "}create lasting value.
        </motion.p>
      </div>

      {/* Bottom Glowing Stage / Horizon Floor - Seamless blend into the white section */}
      <div
        className="absolute inset-x-0 bottom-0 h-48 sm:h-64 md:h-72 pointer-events-none overflow-hidden select-none"
        aria-hidden="true"
      >
        {/* Soft atmospheric lilac horizon glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 130% 90% at 50% 100%, rgba(216, 180, 254, 0.45) 0%, rgba(192, 132, 252, 0.22) 35%, rgba(147, 51, 234, 0.08) 60%, transparent 80%)",
          }}
        />

        {/* Radiant white stage floor reflection (elliptical curve matching reference) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 110% 75% at 50% 100%, #ffffff 0%, rgba(255, 255, 255, 0.95) 25%, rgba(255, 255, 255, 0.65) 45%, rgba(243, 232, 255, 0.25) 70%, transparent 88%)",
          }}
        />

        {/* Seamless multi-stop eased gradient: eliminates banding and ensures 100% smooth transition to #ffffff */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, #ffffff 0%, rgba(255, 255, 255, 0.98) 10%, rgba(255, 255, 255, 0.88) 22%, rgba(255, 255, 255, 0.65) 36%, rgba(243, 232, 255, 0.38) 52%, rgba(216, 180, 254, 0.16) 68%, rgba(168, 85, 247, 0.04) 84%, transparent 100%)",
          }}
        />

        {/* Solid white anchor strip at the bottom edge to guarantee a 100% seamless joint */}
        <div className="absolute inset-x-0 bottom-0 h-3 bg-white" />
      </div>
    </section>
  );
}