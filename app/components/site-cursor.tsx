"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import styles from "./site-cursor.module.css";

const interactive = "a[href], button:enabled, summary, label[for]";
const nativeCursor = "input, textarea, select, [contenteditable]:not([contenteditable='false'])";
const spring = { stiffness: 440, damping: 34, mass: 0.6 };

export function SiteCursor() {
  const layerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ringX = useSpring(x, spring);
  const ringY = useSpring(y, spring);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const preference = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)"
    );
    const page = document.documentElement;
    let active = false;

    function hide() {
      active = false;
      page.removeAttribute("data-site-cursor");
    }

    function move(event: PointerEvent) {
      const target = event.target;
      if (!preference.matches || event.pointerType !== "mouse" ||
          !(target instanceof Element) || target.closest(nativeCursor)) {
        hide();
        return;
      }

      x.set(event.clientX);
      y.set(event.clientY);
      if (!active) {
        ringX.jump(event.clientX);
        ringY.jump(event.clientY);
        page.setAttribute("data-site-cursor", "");
        active = true;
      }
      layer?.toggleAttribute("data-interactive", Boolean(target.closest(interactive)));
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) hide();
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave);
    window.addEventListener("blur", hide);
    preference.addEventListener("change", hide);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", hide);
      preference.removeEventListener("change", hide);
      hide();
    };
  }, [x, y, ringX, ringY]);

  return (
    <div ref={layerRef} className={styles.layer} aria-hidden="true">
      <motion.div className={styles.ringPosition} style={{ x: ringX, y: ringY }}>
        <div className={styles.ring} />
      </motion.div>
      <motion.div className={styles.dot} style={{ x, y }} />
    </div>
  );
}
