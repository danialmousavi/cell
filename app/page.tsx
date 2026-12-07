import { FaqIntro } from "./components/faq-intro";
import { HomeHero } from "./components/home-hero";
import { ServiceBenefits } from "./components/service-benefits";
import { ServiceFiber } from "./components/service-fiber";
import { ServiceSelection } from "./components/service-selection";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <ServiceFiber>
        <ServiceSelection />
        <ServiceBenefits />
      </ServiceFiber>
      <FaqIntro />
    </main>
  );
}
