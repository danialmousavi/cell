import Image from "next/image";
import { FaqAccordion } from "./faq-accordion";
import { FiberStroke } from "./fiber-stroke";
import { SectionIcon } from "./section-icon";
import styles from "./faq-intro.module.css";

const route = "M 1252 1 H 1070 Q 1054 1 1054 17 V 151 Q 1054 167 1038 167 H 214 Q 198 167 198 151 V 17 Q 198 1 182 1 H 0";

const orangeDots = [
  [112, 90], [208, 72], [294, 149], [394, 92], [446, 50], [529, 31],
  [529, 52], [549, 126], [570, 146], [617, 108], [668, 159], [734, 86],
];

export function FaqIntro() {
  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <div className={styles.numberScene}>
        <Image
          className={styles.number}
          src="/assets/Frame%202147227982.svg"
          alt="۰۹۹۹۷"
          width={824}
          height={229}
        />
      </div>
      <div className={styles.marker}>
        <svg className={styles.fiber} viewBox="0 0 1252 168" preserveAspectRatio="none" aria-hidden="true">
          <FiberStroke path={route} />
        </svg>
        <div className={styles.texture} aria-hidden="true">
          <svg className={styles.sparks} viewBox="0 0 800 180" preserveAspectRatio="none">
            {orangeDots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={0.9} />)}
          </svg>
        </div>
        <div className={styles.badge}>
          <SectionIcon src="/assets/Question%20Icon.svg" />
        </div>
      </div>
      <h2 id="faq-title" className={styles.title}>
        <span>پرسش‌های</span> متداول <span>کاربران</span>
      </h2>
      <p className={styles.description}>
        پاسخ پرسش‌های شما درباره خرید سیم‌کارت و خدمات ارتباطی را اینجا پیدا کنید.
      </p>
      <FaqAccordion />
    </section>
  );
}
