import Image from "next/image";
import { SectionIcon } from "./section-icon";
import styles from "./service-selection.module.css";

export function ServiceSelection() {
  return (
    <section className={styles.section} aria-labelledby="service-selection-title">
      <div className={styles.marker}>
        <Image
          className={styles.lines}
          src="/assets/Vector%207977%20(1).svg"
          alt=""
          width={1126}
          height={146}
        />
        <SectionIcon src="/assets/simcard-02.svg" />
      </div>
      <h2 id="service-selection-title" className={styles.title}>
        سرویسی <span>متناسب با نیاز خود</span> انتخاب کنید
      </h2>
    </section>
  );
}
