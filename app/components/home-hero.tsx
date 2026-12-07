import Image from "next/image";
import { HeroArtwork } from "./hero-artwork";
import styles from "./home-hero.module.css";

export function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title" data-home-hero>
      <div className={styles.grid} aria-hidden="true">
        <div className={styles.gridColumn} />
        <div className={styles.gridColumn} />
        <div className={styles.gridLine} />
        <div className={styles.gridLine} />
      </div>
      <Image
        className={styles.moon}
        src="/assets/Subtract.svg"
        alt=""
        width={580}
        height={410}
        loading="eager"
      />
      <HeroArtwork />
      <div className={styles.copy}>
        <h1 id="home-hero-title" className={styles.title}>
          <span className={styles.brand}>دات وان سل</span>
          <span>همراه آغاز یک ارتباط تازه</span>
        </h1>
        <p className={styles.description}>
          با مجموعه‌ای از راهکارهای ارتباطی، دات وان ‌سل انتخابی هوشمند برای سبک زندگی دیجیتال توست.
        </p>
      </div>
    </section>
  );
}
