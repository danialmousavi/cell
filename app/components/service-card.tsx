import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import styles from "./service-card.module.css";

type ServiceCardProps = {
  kind: "esim" | "nft" | "sim";
  title: string;
  description: string;
  action: string;
};

const artwork = {
  esim: {
    src: "/assets/DotOne%20Obsidian%20Glass%20eSIM%20Phone%201.svg",
    width: 377,
    height: 398,
  },
  nft: {
    src: "/assets/Obsidian%20Glass%20NFT%20Smart%20Card%202.svg",
    width: 356,
    height: 389,
  },
  sim: {
    src: "/assets/Glossy%20One%20Cell%20eSIM%20Card%20Render%20(1)%201.svg",
    width: 252,
    height: 359,
  },
};

export function ServiceCard({ kind, title, description, action }: ServiceCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.artwork} data-kind={kind}>
        <Image {...artwork[kind]} alt="" />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <button className={styles.action} type="button" disabled>
        {action}
        <ChevronLeft size={16} aria-hidden="true" />
      </button>
    </article>
  );
}
