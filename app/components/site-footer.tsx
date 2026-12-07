import Image from "next/image";
import styles from "./site-footer.module.css";

const links = [
  { label: "سازمان فناوری اطلاعات", href: "https://ito.gov.ir/" },
  { label: "وزارت فرهنگ و ارشاد اسلامی", href: "https://farhang.gov.ir/" },
  { label: "وزارت ارتباطات و فناوری اطلاعات", href: "https://ict.gov.ir/" },
  { label: "سازمان تنظیم مقررات و ارتباطات رادیویی", href: "https://www.cra.ir/" },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Image
        className={styles.artwork}
        src="/assets/Footer%20V2%20(1).svg"
        alt=""
        width={1440}
        height={661}
      />

      <nav className={styles.links} aria-label="پیوندهای مرتبط">
        <h2>پیوندهای مرتبط</h2>
        <ul>
          {links.map(({ label, href }) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>
      </nav>

      <address className={styles.contact}>
        <div>
          <p>شماره تماس امور مشتریان:</p>
          <a dir="ltr" href="tel:09997770000">۰۹۹۹۷۷۷۰۰۰۰</a>
        </div>
        <div>
          <p>پست الکترونیک:</p>
          <a dir="ltr" href="mailto:cc@dotonecell.ir">cc@dotonecell.ir</a>
        </div>
        <div className={styles.address}>
          <p>نشانی نمایندگی مرکزی:</p>
          <p>تهران - ضلع جنوب شرقی چهارراه جهان کودک</p>
        </div>
      </address>

      <div className={styles.seals} role="img" aria-label="نشان‌های اعتبار و نماد تأیید دات وان" />
      <div className={styles.wordmark} dir="ltr" aria-hidden="true">Dot One Cell</div>

      <p className={styles.legal}>
        کلیه حقوق این سایت متعلق به <strong>شرکت ارتباطات سیار هوشمند امین</strong> دارنده
        پروانه سراسری اپراتور مجازی تلفن همراه (<bdi>MVNO</bdi>) به شماره ۱۹-۱۰۰-۱۰۰ از
        سازمان تنظیم مقررات و ارتباطات رادیویی می‌باشد.
      </p>
    </footer>
  );
}
