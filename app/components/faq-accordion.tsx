import Image from "next/image";
import styles from "./faq-accordion.module.css";

const questions = [
  {
    question: "چگونه شماره دلخواه خود را پیدا کنم؟",
    answer: "در بخش انتخاب شماره، فهرست شماره‌های موجود را بررسی کنید و شماره‌ای را که می‌خواهید برای ادامه خرید انتخاب کنید.",
  },
  {
    question: "برای خرید سیم‌کارت چه مدارکی لازم است؟",
    answer: "مدارک موردنیاز را متناسب با نوع سیم‌کارت و شرایط ثبت‌نام، پیش از خرید از پشتیبانی استعلام کنید.",
  },
  {
    question: "آیا پرداخت به‌صورت آنلاین انجام می‌شود؟",
    answer: "روش پرداخت را در مرحله نهایی سفارش بررسی کنید. اگر گزینه پرداخت آنلاین در دسترس باشد، می‌توانید همان‌جا پرداخت کنید.",
  },
  {
    question: "پس از ثبت سفارش، سیم‌کارت چه زمانی ارسال می‌شود؟",
    answer: "زمان ارسال را در اطلاعات سفارش بررسی کنید. اگر زمان ارسال مشخص نشده، با شماره سفارش از پشتیبانی پیگیری کنید.",
  },
  {
    question: "آیا امکان فعال‌سازی آنلاین سیم‌کارت وجود دارد؟",
    answer: "امکان فعال‌سازی آنلاین به نوع سیم‌کارت و شرایط احراز هویت بستگی دارد. برای مراحل دقیق، راهنمای سیم‌کارت خود را بررسی کنید.",
  },
];

export function FaqAccordion() {
  return (
    <div className={styles.list}>
      {questions.map(({ question, answer }) => (
        <details key={question} className={styles.item} name="home-faq">
          <summary className={styles.question}>
            <span>{question}</span>
            <Image className={styles.chevron} src="/assets/elements%20(2).svg" alt="" width={12} height={7} />
          </summary>
          <p className={styles.answer}>{answer}</p>
        </details>
      ))}
    </div>
  );
}
