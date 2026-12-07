import Image from "next/image";
import styles from "./section-icon.module.css";

export function SectionIcon({ src, alt = "" }: { src: string; alt?: string }) {
  return (
    <span className={styles.frame}>
      <span className={styles.innerFrame}>
        <span className={styles.tile}>
          <Image src={src} alt={alt} width={32} height={32} />
        </span>
      </span>
    </span>
  );
}
