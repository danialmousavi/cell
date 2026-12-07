"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./service-fiber.module.css";

export function ServiceFiber({ children }: { children: ReactNode }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const fiberRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const fiber = fiberRef.current;
    const cards = scene?.querySelectorAll("[data-card-slot]");
    const firstCard = cards?.[0];
    const lastCard = cards?.[cards.length - 1];
    const badge = scene?.querySelector("[data-fiber-badge]");
    const endpoint = scene?.querySelector("[data-fiber-end]");
    if (!scene || !fiber || !firstCard || !lastCard || !badge || !endpoint) return;

    const paths = fiber.querySelectorAll("path");
    const stackedCards = window.matchMedia("(width < 640px)");
    let frame = 0;
    let previousPath = "";

    function update() {
      frame = 0;
      if (!scene || !badge || !endpoint) return;
      const bounds = scene.getBoundingClientRect();
      const source = stackedCards.matches ? lastCard : firstCard;
      if (!source) return;
      const from = source.getBoundingClientRect();
      const center = badge.getBoundingClientRect();
      const end = endpoint.getBoundingClientRect();
      const startX = Math.round(from.left + from.width / 2 - bounds.left);
      const startY = Math.round(from.bottom - bounds.top);
      const middleY = Math.round(center.top + center.height / 2 - bounds.top);
      const endX = Math.round(end.left - bounds.left);
      const endY = Math.round(end.top - bounds.top);
      const radius = Math.max(0, Math.min(16, (middleY - startY) / 2, (startX - endX) / 2));
      const route = `M ${startX} ${startY} V ${middleY - radius} Q ${startX} ${middleY} ${startX - radius} ${middleY} H ${endX + radius} Q ${endX} ${middleY} ${endX} ${middleY + radius} V ${endY}`;
      if (route === previousPath) return;
      previousPath = route;
      paths.forEach((path) => path.setAttribute("d", route));
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    [scene, firstCard, lastCard, badge, endpoint].forEach((element) => observer.observe(element));
    stackedCards.addEventListener("change", scheduleUpdate);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    update();

    return () => {
      observer.disconnect();
      stackedCards.removeEventListener("change", scheduleUpdate);
      window.removeEventListener("scroll", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={sceneRef} className={styles.scene}>
      {children}
      <svg ref={fiberRef} className={styles.fiber} aria-hidden="true">
        <path className={styles.track} />
        {[styles.wave, styles.offsetWave].map((wave) => (
          <g key={wave} className={wave}>
            {[styles.tail, styles.trail, styles.head].map((layer) => (
              <path key={layer} className={`${styles.pulse} ${layer}`} pathLength={1000} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
