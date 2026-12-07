import { SectionIcon } from "./section-icon";
import { ServiceBenefitCards } from "./service-benefit-cards";
import styles from "./service-fiber.module.css";

const letters = [
  "L K H D Q V . X A R N J C T W B U H S L M P O",
  "T Y P K Z O C N + Z C G N U T L Q E I B X A R",
  "C A M V C T + U N J . H Q Z W E X A Q A K O Y",
  "S S O X Y P B Q A H . K M U M E * Y . X Q L R",
  "Q G J K T S + A G I F Y U O S X Z U B L M N R",
  "A Z X R + * D K L S & B R + T D Q I E B C O U",
  "H L M X & H P . E N M C + Q H + I B S M N T E",
  "Y M S O P C + & R V H J K L G E + E V N Q U V",
  "Q F B U N K Q . K O H T W F A X V Z S O K C J",
  "L D P R O Y . S G N L K A Z J O C Y G X W R",
  "T C M K W Q R U & S A P K B X Z C E M D U W",
  "Y C H N U R O P M E V J Q A Z L I S X D F G K",
];

export function ServiceBenefits() {
  return (
    <section className={styles.benefits} aria-labelledby="service-benefits-title">
      <div className={styles.letters} aria-hidden="true" dir="ltr">
        {letters.map((row) => <span key={row}>{row}</span>)}
      </div>
      <div data-fiber-badge className={styles.badge}>
        <SectionIcon src="/assets/layers-01.svg" />
      </div>
      <h2 id="service-benefits-title" className={styles.title}>
        فراتر از یک سیم‌کارت، <span>تجربه‌ای متفاوت از ارتباط</span>
      </h2>
      <p className={styles.description}>
        دات‌وان‌سل با رویکردی نوآورانه به خدمات ارتباطی، تجربه‌ای ساده، هوشمند و متناسب با نیازهای امروز شما ارائه می‌دهد.
      </p>
      <ServiceBenefitCards />
    </section>
  );
}
