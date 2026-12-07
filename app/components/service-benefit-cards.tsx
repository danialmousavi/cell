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
    let frame = 0;

    function update() {
      frame = 0;
      const viewport = document.documentElement.clientHeight;
      const remainingScroll = document.documentElement.scrollHeight - viewport - window.scrollY;
      slots.forEach((slot, index) => {
        const { top } = slot.getBoundingClientRect();
        const delay = stacked.matches ? 0 : (index % 2) * 84;
        const start = viewport - delay;
        const end = Math.max(start - 172, top - remainingScroll + 4);
        const progress = (start - top) / Math.max(1, start - end);
        slot.style.setProperty("--benefit-progress", String(Math.max(0, Math.min(1, progress))));
      });
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(grid);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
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
