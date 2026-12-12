import { AboutAndMetrics } from './AboutAndMetrics';
import { ClientMarquee } from './ClientMarquee';
import { HeroSection } from './HeroSection';
import { SelectedWork } from './SelectedWork';
import { ServicesSection } from './ServicesSection';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import type { InterestOption } from '../utils/agencyData';

interface HomePageProps {
  onSelectInterest: (interest: InterestOption) => void;
  onNavigate: (page: string) => void;
}

export function HomePage({ onSelectInterest, onNavigate }: HomePageProps) {
  return (
    <>
      <HeroSection />
      <ClientMarquee />
      <div id="work">
        <SelectedWork />
      </div>
      <div id="services">
        <ServicesSection onSelectInterest={onSelectInterest} />
      </div>
      <div id="about">
        <AboutAndMetrics />
      </div>
      <TestimonialsCarousel />
    </>
  );
}
