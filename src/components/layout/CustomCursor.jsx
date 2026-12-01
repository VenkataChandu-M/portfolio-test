import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, [data-cursor='hover']";

export default function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 170, damping: 22, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 170, damping: 22, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches || reduce) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const handleMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };

    const handleOver = (event) => {
      const target = event.target;
      setHovering(target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR)));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true">
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100]"
        style={{ x, y }}
      >
        <div
          className={`size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime transition-opacity duration-200 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        />
      </motion.div>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[99]"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/50 transition-opacity duration-200 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
          animate={{
            width: hovering ? 54 : 32,
            height: hovering ? 54 : 32,
            backgroundColor: hovering
              ? "rgba(201, 255, 77, 0.08)"
              : "rgba(201, 255, 77, 0)",
            borderColor: hovering
              ? "rgba(201, 255, 77, 0.75)"
              : "rgba(201, 255, 77, 0.4)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
        />
      </motion.div>
    </div>
  );
}
