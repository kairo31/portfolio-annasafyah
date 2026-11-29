import { useMotionTemplate, useMotionValue, useReducedMotion, useSpring, motion } from "motion/react";
import type { ComponentProps, PointerEvent, ReactNode } from "react";
import { useRef, useState } from "react";

const spring = { type: "spring" as const, stiffness: 420, damping: 30, mass: 0.45 };

export function MagneticLink({
  children,
  className,
  style,
  ...props
}: ComponentProps<typeof motion.a>) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 300, damping: 20, mass: 0.4 });
  const y = useSpring(pointerY, { stiffness: 300, damping: 20, mass: 0.4 });

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left - bounds.width / 2) * 0.14);
    pointerY.set((event.clientY - bounds.top - bounds.height / 2) * 0.14);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.a
      ref={ref}
      {...props}
      className={className}
      style={{ ...style, x: reduceMotion ? 0 : x, y: reduceMotion ? 0 : y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      whileHover={reduceMotion ? undefined : { scale: 1.025 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      transition={spring}
    >
      {children}
    </motion.a>
  );
}

export function SpotlightCard({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const [pointerActive, setPointerActive] = useState(false);
  const spotlight = useMotionTemplate`radial-gradient(180px circle at ${pointerX}px ${pointerY}px, rgba(255,215,0,.95), #000 75%)`;

  const trackPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - bounds.left);
    pointerY.set(event.clientY - bounds.top);
    setPointerActive(true);
  };

  return (
    <motion.div
      className={className}
      onPointerMove={trackPointer}
      onPointerLeave={() => setPointerActive(false)}
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={reduceMotion ? undefined : {
        y: -2,
        transition: { type: "tween", duration: 0.15, ease: "easeOut" },
      }}
      transition={{ ...spring, delay: reduceMotion ? 0 : delay }}
      style={{
        background: pointerActive ? spotlight : "#000",
      }}
    >
      {children}
    </motion.div>
  );
}
