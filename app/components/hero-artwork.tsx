"use client";

import Image from "next/image";
import { useState } from "react";
import mountain from "../../public/assets/04_Mountain_Landscape.png.png";
import sim from "../../public/assets/DotOne Cell Obsidian Trifold.png";
import styles from "./home-hero.module.css";

export function HeroArtwork() {
  const [simReady, setSimReady] = useState(false);
  const [mountainReady, setMountainReady] = useState(false);

  return (
    <>
      <Image
        className={styles.sim}
        data-ready={simReady && mountainReady}
        src={sim}
        alt="سیم‌کارت دات وان سل با پیش‌شمارهٔ ۰۹۹۹"
        sizes="(min-width: 1440px) 451px, (min-width: 640px) 32vw, 65vw"
        loading="eager"
        onLoad={() => setSimReady(true)}
      />
      <div className={styles.mountain}>
        <Image
          src={mountain}
          alt=""
          sizes="(min-width: 1680px) 1600px, (min-width: 768px) calc(100vw - 80px), (min-width: 640px) calc(100vw - 32px), max(620px, (100vw - 32px) * 1.55)"
          loading="eager"
          fetchPriority="high"
          onLoad={() => setMountainReady(true)}
          onError={() => setMountainReady(true)}
        />
      </div>
    </>
  );
}
