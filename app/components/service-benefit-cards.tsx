"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./service-benefit-cards.module.css";

const rows = [
  [
    {
      title: "پشتیبانی ۲۴ ساعته",
      description: "شبانه‌روز همراه شماییم تا با خیالی آسوده در ارتباط باشید.",
      icon: "/assets/elements%20(3).svg",
      width: 177,
      height: 160,
    },
    {
      title: "ارتباطی پایدار و مطمئن",
      description: "تجربه‌ای قابل اتکا از ارتباطات روزمره، برای لحظاتی که متصل ماندن اهمیت دارد.",
      icon: "/assets/elements%20(4).svg",
      width: 217,
      height: 159,
      dots: "top",
    },
  ],
  [
    {
      title: "تجربه‌ای کاملاً دیجیتال",
      description: "از انتخاب و خرید سیم‌کارت تا مدیریت خدمات، همه‌چیز ساده و در دسترس شماست.",
      icon: "/assets/elements%20(5).svg",
      width: 115,
      height: 160,
      dots: "bottom",
    },
    {
      title: "نسل جدید خدمات ارتباطی",
      description: "با eSIM و سیم‌کارت‌های NFT، نسل جدید ارتباطات را تجربه کنید.",
      icon: "/assets/elements%20(6).svg",
      width: 160,
      height: 160,
    },
  ],
];

export function ServiceBenefitCards() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const slots = Array.from(grid.querySelectorAll<HTMLElement>("[data-benefit-slot]"));
    const stacked = window.matchMedia("(width < 640px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lastProgress: number[] = [];
    let slotOffsets: number[] | undefined;
    let frame = 0;

    function update() {
      frame = 0;
      if (!grid || reducedMotion.matches) return;

      const viewport = document.documentElement.clientHeight;
      const remainingScroll = document.documentElement.scrollHeight - viewport - window.scrollY;
      const gridTop = grid.getBoundingClientRect().top;
      const offsets = slotOffsets ??= slots.map((slot) => slot.getBoundingClientRect().top - gridTop);
      const stagger = stacked.matches ? 0 : 84;

      slots.forEach((slot, index) => {
        const top = gridTop + offsets[index];
        const start = viewport - (index % 2) * stagger;
        const end = Math.max(start - 172, top - remainingScroll + 4);
        const progress = Math.max(0, Math.min(1, (start - top) / Math.max(1, start - end)));
        if (progress === lastProgress[index]) return;
        lastProgress[index] = progress;
        slot.style.setProperty("--benefit-progress", String(progress));
      });
    }

    function scheduleUpdate() {
      if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(update);
    }

    function refreshLayout() {
      slotOffsets = undefined;
      scheduleUpdate();
    }

    const observer = new ResizeObserver(refreshLayout);
    observer.observe(grid);
    slots.forEach((slot) => observer.observe(slot));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", refreshLayout);
    reducedMotion.addEventListener("change", refreshLayout);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", refreshLayout);
      reducedMotion.removeEventListener("change", refreshLayout);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={gridRef} className={styles.grid}>
      <span className={styles.endpoint} data-fiber-end aria-hidden="true" />
      {rows.map((row) => (
        <div key={row[0].title} className={styles.row}>
          {row.map(({ title, description, icon, width, height, dots }) => (
            <div key={title} className={styles.slot} data-benefit-slot>
              <article className={styles.card} data-dots={dots}>
                <Image className={styles.tick} src="/assets/tick-02.svg" alt="" width={32} height={32} />
                <Image className={styles.artwork} src={icon} alt="" width={width} height={height} />
                <div className={styles.copy}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
