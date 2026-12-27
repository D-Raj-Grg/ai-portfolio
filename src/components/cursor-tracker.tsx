"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

interface TapRipple {
  id: number;
  x: number;
  y: number;
}

export function CursorTracker() {
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [ripples, setRipples] = useState<TapRipple[]>([]);
  const nextRippleId = useRef(0);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);
  const ringXSpring = useSpring(ringX, { damping: 20, stiffness: 400 });
  const ringYSpring = useSpring(ringY, { damping: 20, stiffness: 400 });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointerType = () => {
      setHasFinePointer(pointerQuery.matches);
      if (!pointerQuery.matches) {
        setIsVisible(false);
      }
    };

    updatePointerType();
    pointerQuery.addEventListener("change", updatePointerType);
    return () => pointerQuery.removeEventListener("change", updatePointerType);
  }, []);

  // Desktop: smooth custom cursor (hidden until first move and on leave)
  useEffect(() => {
    if (!hasFinePointer) return;

    let rafId = 0;
    let lastTarget: HTMLElement | null = null;
    let hasMoved = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMoved) {
        // Jump straight to first pointer position instead of flying in from (-100, -100)
        cursorX.jump(e.clientX - 8);
        cursorY.jump(e.clientY - 8);
        ringX.jump(e.clientX - 20);
        ringY.jump(e.clientY - 20);
        hasMoved = true;
      }

      if (rafId) return;

      rafId = requestAnimationFrame(() => {
        setIsVisible(true);
        cursorX.set(e.clientX - 8);
        cursorY.set(e.clientY - 8);
        ringX.set(e.clientX - 20);
        ringY.set(e.clientY - 20);

        const target = e.target as HTMLElement | null;
        if (target && target !== lastTarget) {
          const isClickable =
            target.tagName === "A" ||
            target.tagName === "BUTTON" ||
            target.getAttribute("role") === "button" ||
            target.onclick !== null ||
            target.closest("a, button, [role='button']") !== null;

          setIsPointer(isClickable);
          lastTarget = target;
        }

        rafId = 0;
      });
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => {
      if (hasMoved) setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("blur", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("blur", handleMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [hasFinePointer, cursorX, cursorY, ringX, ringY]);

  // Touch devices: subtle tap ripple instead of a stuck cursor
  useEffect(() => {
    if (hasFinePointer) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timeouts = new Set<number>();

    const handlePointerDown = (e: PointerEvent) => {
      if (motionQuery.matches) return;
      if (e.pointerType !== "touch" && e.pointerType !== "pen") return;

      const id = ++nextRippleId.current;
      const ripple: TapRipple = { id, x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev.slice(-2), ripple]);

      const timeoutId = window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
        timeouts.delete(timeoutId);
      }, 480);
      timeouts.add(timeoutId);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, [hasFinePointer]);

  if (!hasFinePointer) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
      >
        <AnimatePresence>
          {ripples.map((ripple) => (
            <motion.span
              key={ripple.id}
              initial={{ opacity: 0.55, scale: 0.25 }}
              animate={{ opacity: 0, scale: 1.9 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              style={{
                left: ripple.x - 20,
                top: ripple.y - 20,
              }}
              className="absolute h-10 w-10 rounded-full border border-primary/45 bg-primary/10"
            />
          ))}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] h-4 w-4 rounded-full bg-primary dark:mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isPointer ? 1.5 : 1,
        }}
        transition={{
          opacity: { duration: 0.18 },
          scale: { duration: 0.15 },
        }}
      />

      {/* Cursor ring/outline */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] h-10 w-10 rounded-full border-2 border-primary/50 dark:mix-blend-difference"
        style={{
          x: ringXSpring,
          y: ringYSpring,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isPointer ? 1.5 : 1,
        }}
        transition={{
          opacity: { duration: 0.18 },
          scale: { duration: 0.15 },
        }}
      />
    </>
  );
}
