import { HeroArtwork } from "./hero-artwork";
import styles from "./home-hero.module.css";

export function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title" data-home-hero>
      <HeroArtwork />
      <div className={styles.copy}>
        <h1 id="home-hero-title" className={styles.title}>
          <span className={styles.brand}>دات وان سل</span>
          <span>همراه آغاز یک ارتباط تازه</span>
        </h1>
        <p className={styles.description}>
          با مجموعه‌ای از راهکارهای ارتباطی، دات وان سل انتخابی هوشمند برای سبک زندگی دیجیتال توست.
        </p>
      </div>
    </section>
  );
}
