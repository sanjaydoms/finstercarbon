import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/** False while the intro or page curtain covers the page, so entrances aren't played unseen. */
export const PageReadyContext = createContext(true);

/** Turns true the first time the element is on screen with nothing covering it, then stays true. */
function useRevealed<T extends Element>() {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const ready = useContext(PageReadyContext);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (inView && ready) setShown(true);
  }, [inView, ready]);

  return [ref, shown] as const;
}

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
};

/** Fade and rise. The default entrance for text and cards. */
export function Reveal({ children, delay = 0, className, y = 32 }: RevealProps) {
  const reduce = useReducedMotion();
  const [ref, shown] = useRevealed<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={reduce || shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

// The negative insets keep shadows visible once the wipe has finished
const WIPE_HIDDEN = "inset(100% -20% -20% -20%)";
const WIPE_SHOWN = "inset(-20% -20% -20% -20%)";

/** Uncovers its content from the bottom up. For key photos and product panels. */
export function Wipe({ children, delay = 0, className }: Omit<RevealProps, "y">) {
  const reduce = useReducedMotion();
  const [ref, shown] = useRevealed<HTMLDivElement>();

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full"
        initial={reduce ? false : { clipPath: WIPE_HIDDEN }}
        animate={{ clipPath: reduce || shown ? WIPE_SHOWN : WIPE_HIDDEN }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** One headline line that rises out of a mask. */
export function LineRise({ children, delay = 0 }: Pick<RevealProps, "children" | "delay">) {
  const reduce = useReducedMotion();
  const [ref, shown] = useRevealed<HTMLSpanElement>();

  return (
    <span ref={ref} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
      <motion.span
        className="block"
        initial={reduce ? false : { y: "115%" }}
        animate={{ y: reduce || shown ? "0%" : "115%" }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** A light section that opens from an inset rounded card to full width as it scrolls in over a dark one. */
export function SectionRise({ children, id, className }: { children: React.ReactNode; id?: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  const inset = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const clipPath = useMotionTemplate`inset(0% ${inset}% 0% ${inset}% round ${radius}px ${radius}px 0px 0px)`;

  return (
    <motion.section ref={ref} id={id} className={className} style={reduce ? undefined : { clipPath }}>
      {children}
    </motion.section>
  );
}

/** Counts up the leading number in values like "36,000 Tons"; text such as "Zero" is left alone. */
export function CountUp({ value }: { value: string }) {
  const reduce = useReducedMotion();
  const [ref, shown] = useRevealed<HTMLSpanElement>();
  const [, prefix = "", digits = ""] = value.match(/^(\D*)([\d,]+)/) ?? [];
  const target = digits ? Number(digits.replace(/,/g, "")) : 0;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shown || reduce || !target) return;
    const controls = animate(0, target, {
      duration: 1.2,
      ease: EASE_OUT,
      onUpdate: (n) => setCount(Math.round(n)),
    });
    return () => controls.stop();
  }, [shown, reduce, target]);

  if (!digits || reduce) return <>{value}</>;
  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {prefix}
        {count.toLocaleString("en-US")}
        {value.slice(prefix.length + digits.length)}
      </span>
    </span>
  );
}
