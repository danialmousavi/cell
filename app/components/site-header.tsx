import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import styles from "./site-header.module.css";

const navItems = [
  { label: "طرح و تعرفه", href: "/plans", chevron: true },
  { label: "محصولات", href: "/products", chevron: true },
  { label: "سرویس ها", href: "/services", chevron: true },
  { label: "پشتیبانی", href: "/support", chevron: false },
  { label: "درباره ما", href: "/about", chevron: false },
] as const;

function BusinessLink({ mobile = false }: { mobile?: boolean }) {
  return (
    <Link
      className={`${styles.businessLink} ${mobile ? styles.mobileBusinessLink : ""}`}
      href="/business"
    >
      مشترکین تجاری
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link className={styles.logoLink} href="/" aria-label="صفحه اصلی سل">
          <Image src="/assets/Frame.svg" alt="Cell" width={56} height={48} priority />
        </Link>

        <nav className={styles.desktopNav} aria-label="منوی اصلی">
          {navItems.map((item) => (
            <Link className={styles.navLink} href={item.href} key={item.href}>
              <span>{item.label}</span>
              {item.chevron && (
                <Image
                  className={styles.chevron}
                  src="/assets/elements%20(2).svg"
                  alt=""
                  width={12}
                  height={7}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className={styles.desktopActions}>
          <BusinessLink />
          <Link className={styles.loginLink} href="/login">
            <Image src="/assets/User%20Icon.svg" alt="" width={20} height={20} />
            <span>ورود مشترکین</span>
          </Link>
        </div>

        <div className={styles.mobileActions}>
          <BusinessLink mobile />
          <details className={styles.mobileMenu}>
            <summary className={styles.menuToggle} aria-label="منوی اصلی">
              <Menu className={styles.menuIcon} size={20} strokeWidth={1.7} aria-hidden="true" />
              <X className={styles.closeIcon} size={20} strokeWidth={1.7} aria-hidden="true" />
            </summary>
            <nav className={styles.mobilePanel} aria-label="منوی موبایل">
              {navItems.map((item) => (
                <Link className={styles.mobileNavLink} href={item.href} key={item.href}>
                  <span>{item.label}</span>
                  {item.chevron && (
                    <Image src="/assets/elements%20(2).svg" alt="" width={12} height={7} />
                  )}
                </Link>
              ))}
              <Link className={styles.mobileLoginLink} href="/login">
                <Image src="/assets/User%20Icon.svg" alt="" width={20} height={20} />
                <span>ورود مشترکین</span>
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
