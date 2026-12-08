"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./site-footer.module.css";

const desktopArtwork = "/assets/footer-desktop.svg";
const mobileArtwork = "/assets/footer-seals.webp";

export function FooterArtwork() {
  const [desktopReady, setDesktopReady] = useState(false);

  return (
    <picture className={styles.artwork} data-desktop-ready={desktopReady}>
      <source media="(min-width: 900px)" srcSet={desktopArtwork} />
      <Image
        src={mobileArtwork}
        alt="نشان‌های اعتبار و نماد تأیید دات وان"
        width={606}
        height={368}
        loading="eager"
        fetchPriority="low"
        unoptimized
        onLoad={({ currentTarget }) => setDesktopReady(currentTarget.currentSrc.endsWith(desktopArtwork))}
        onError={() => setDesktopReady(false)}
      />
    </picture>
  );
}
