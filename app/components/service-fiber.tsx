"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { FiberStroke } from "./fiber-stroke";
import styles from "./service-fiber.module.css";

export function ServiceFiber({ children }: { children: ReactNode }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const fiberRef = useRef<SVGSVGElement>(null);
  const badgeCutoutRef = useRef<SVGRectElement>(null);
  const maskId = useId();

  useEffect(() => {
    const scene = sceneRef.current;
    const fiber = fiberRef.current;
    const badgeCutout = badgeCutoutRef.current;
    const cards = scene?.querySelectorAll("[data-card-slot]");
    const firstCard = cards?.[0];
    const lastCard = cards?.[cards.length - 1];
    const badge = scene?.querySelector("[data-fiber-badge]");
    const endpoint = scene?.querySelector("[data-fiber-end]");
    if (!scene || !fiber || !firstCard || !lastCard || !badge || !endpoint || !badgeCutout) return;

    const paths = fiber.querySelectorAll("path");
    const stackedCards = window.matchMedia("(width < 640px)");
    let frame = 0;
    let previousPath = "";
    let previousMask = "";
    let previousHeight = 0;

    function update() {
      frame = 0;
      if (!scene || !fiber || !badge || !endpoint || !badgeCutout) return;
      const bounds = scene.getBoundingClientRect();
      const source = stackedCards.matches ? lastCard : firstCard;
      if (!source) return;
      const from = source.getBoundingClientRect();
      const center = badge.getBoundingClientRect();
      const end = endpoint.getBoundingClientRect();
      const maskX = center.left - bounds.left;
      const maskY = center.top - bounds.top;
      const startX = Math.round(from.left + from.width / 2 - bounds.left);
      const startY = Math.round(from.bottom - bounds.top);
      const middleY = Math.round(center.top + center.height / 2 - bounds.top);
      const endX = Math.round(end.left - bounds.left);
      const endY = Math.round(end.top - bounds.top);
      // Leave room for the pulse glow below the path endpoint.
      const height = Math.min(bounds.height, endY + 24);
      if (height !== previousHeight) {
        previousHeight = height;
        fiber.style.height = `${height}px`;
      }
      const mask = `${maskX} ${maskY} ${center.width} ${center.height}`;
      if (mask !== previousMask) {
        previousMask = mask;
        badgeCutout.x.baseVal.value = maskX;
        badgeCutout.y.baseVal.value = maskY;
        badgeCutout.width.baseVal.value = center.width;
        badgeCutout.height.baseVal.value = center.height;
      }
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
    window.addEventListener("resize", scheduleUpdate);
    update();

    return () => {
      observer.disconnect();
      stackedCards.removeEventListener("change", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={sceneRef} className={styles.scene}>
      {children}
      <svg ref={fiberRef} className={styles.fiber} aria-hidden="true">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect width="100%" height="100%" fill="white" />
            <rect ref={badgeCutoutRef} fill="black" />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`}>
          <FiberStroke />
        </g>
      </svg>
    </div>
  );
}
