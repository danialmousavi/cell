"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";
import styles from "./service-selection.module.css";

function clampProgress(progress: number) {
  return Math.max(0, Math.min(progress, 1));
}

function easeProgress(progress: number) {
  return progress * progress * (3 - 2 * progress);
}

export function ServiceCardScroll({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    if (!track || !stage || !grid) return;

    const slots = Array.from(grid.querySelectorAll<HTMLElement>(":scope > [data-card-slot]"));
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    let waitingForRestore = navigation?.type === "reload";
    let restoreFrame = 0;
    let intro: { started: number; scrollY: number; slots: HTMLElement[] } | undefined;
    let frame = 0;

    function update(now = performance.now()) {
      frame = 0;
      if (!track || !stage || !grid) return;

      if (motionPreference.matches) {
        delete track.dataset.scrollMotion;
        intro = undefined;
        return;
      }

      track.dataset.scrollMotion = "true";
      const gridStyle = getComputedStyle(grid);
      const stageStyle = getComputedStyle(stage);
      const trackTop = track.getBoundingClientRect().top;
      const viewport = document.documentElement.clientHeight;
      const remainingScroll = document.documentElement.scrollHeight - viewport - window.scrollY;
      const gridTop = grid.getBoundingClientRect().top;
      const introDuration = 720;
      const introGap = 220;

      if (intro && (Math.abs(window.scrollY - intro.scrollY) > 2 ||
        now - intro.started >= introDuration + introGap * (intro.slots.length - 1))) {
        intro = undefined;
      }

      function setProgress(slot: HTMLElement, progress: number) {
        const index = intro?.slots.indexOf(slot) ?? -1;
        if (waitingForRestore) {
          progress = 0;
        } else if (intro && index >= 0) {
          const elapsed = clampProgress((now - intro.started - index * introGap) / introDuration);
          progress *= 1 - (1 - elapsed) ** 3;
        }
        slot.style.setProperty("--card-progress", String(progress));
      }

      if (stageStyle.position === "sticky") {
        const pinTop = parseFloat(stageStyle.top);
        const stageHeight = stage.clientHeight;
        const travel = track.offsetHeight - stageHeight;
        const lead = 150;
        const overlap = 0.16;
        const sequenceLength = 1 + (slots.length - 1) * (1 - overlap);
        const sequence = ((pinTop - trackTop + lead) / (travel * 0.84 + lead)) * sequenceLength;
        slots.forEach((slot, index) => {
          const progress = clampProgress(sequence - index * (1 - overlap));
          slot.style.setProperty("--card-entry-distance", `${stageHeight - slot.offsetTop + 1}px`);
          setProgress(slot, easeProgress(progress));
        });
      } else {
        const columns = gridStyle.gridTemplateColumns.split(" ").length;
        slots.forEach((slot, index) => {
          const top = gridTop + slot.offsetTop;
          const latestEnd = top - remainingScroll + 8;

          if (columns === 1) {
            // Start the slide before the slot reaches the viewport so the card
            // itself is already visible when its space scrolls into view.
            const end = Math.max(viewport - 92, latestEnd);
            const start = Math.max(end + 140, viewport + slot.offsetHeight * 1.25);
            setProgress(slot, clampProgress((start - top) / (start - end)));
            return;
          }

          const stagger = (index % columns) * 75;
          // Settle before the bottom of the page, including on short viewports.
          const end = Math.max(viewport * 0.48 - stagger, latestEnd);
          const start = Math.max(end + 140, viewport * 0.94 - stagger);
          const progress = clampProgress((start - top) / (start - end));
          setProgress(slot, columns === 3 ? easeProgress(progress) : progress);
        });
      }

      if (intro) scheduleUpdate();
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function afterScrollRestore() {
      // Let the browser restore the saved scroll position before choosing the visible cards.
      restoreFrame = requestAnimationFrame(() => {
        restoreFrame = requestAnimationFrame((started) => {
          waitingForRestore = false;
          const visibleSlots = slots.filter((slot) => {
            const rect = slot.getBoundingClientRect();
            return rect.bottom > 0 && rect.top < document.documentElement.clientHeight;
          });
          if (visibleSlots.length && !motionPreference.matches) {
            intro = { started, scrollY: window.scrollY, slots: visibleSlots };
          }
          scheduleUpdate();
        });
      });
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(grid);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    motionPreference.addEventListener("change", scheduleUpdate);
    if (waitingForRestore) {
      if (document.readyState === "complete") afterScrollRestore();
      else window.addEventListener("load", afterScrollRestore, { once: true });
    }
    update();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionPreference.removeEventListener("change", scheduleUpdate);
      window.removeEventListener("load", afterScrollRestore);
      cancelAnimationFrame(restoreFrame);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={trackRef} className={styles.cardTrack}>
      <div ref={stageRef} className={styles.cardStage}>
        <div ref={gridRef} className={styles.cards}>
          {Children.toArray(children).map((child, index) => (
            <div className={styles.cardSlot} data-card-slot key={index}>
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
