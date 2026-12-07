import Image from "next/image";
import { ServiceCardScroll } from "./service-card-scroll";
import { ServiceCard } from "./service-card";
import { SectionIcon } from "./section-icon";
import styles from "./service-selection.module.css";

const services = [
  {
    kind: "esim",
    title: "eSIM",
    description: "انتخابی به‌روز برای یک تجربه متفاوت از اتصال، سیم‌کارت دیجیتال نسل جدید، تجربه‌ای مدرن از ارتباطات همراه.",
    action: "ثبت درخواست",
  },
  {
    kind: "nft",
    title: "سیم‌کارت NFT",
    description: "پیوند صنعت ارتباطات با اقتصاد دیجیتال شماره‌ای برای دارایی دیجیتال شماره رند مساوی با NFT",
    action: "فعال‌سازی NFT",
  },
  {
    kind: "sim",
    title: "سیم‌کارت اعتباری و دائمی",
    description: "شماره‌های جذاب، ارتباط پایدار، صورتحساب شفاف، همیشه متصل، همیشه در دسترس، پرداخت صورتحساب به‌صورت دوره‌ای",
    action: "ثبت درخواست",
  },
] as const;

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
      <ServiceCardScroll>
        {services.map((service) => (
          <ServiceCard key={service.kind} {...service} />
        ))}
      </ServiceCardScroll>
    </section>
  );
}
