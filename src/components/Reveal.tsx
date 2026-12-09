import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
};

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Reveal({ children, delay = 0, className, y = 20 }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, ease: EASE_OUT, delay }}
      style={{ transform: "translateZ(0)" }}
    >
      {children}
    </motion.div>
  );
}