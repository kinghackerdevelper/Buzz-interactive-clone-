import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ALL_DETAILED_SERVICES,
  type InterestOption,
} from '../utils/agencyData';
import { APP_ROUTES } from '../utils/routes';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import {
  BuzzFlameButton,
  KineticHeading,
  ServiceCaseStudiesBento,
  ServiceFaqSection,
  ServiceLifecycleSection,
  SplitWordScrubParagraph,
} from './ServiceSharedBlocks';
import { SERVICE_FAQS } from '../utils/agencyData';

interface ServicesPageProps {
  onSelectInterest: (interest: InterestOption) => void;
  onStartProject: () => void;
  onSelectService?: (serviceId: string) => void;
}

export function ServicesPage({ onStartProject }: ServicesPageProps) {
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="w-full bg-white text-black">
      {/* Section 0: Clean Live Buzz Interactive Hero */}
      <section className="mx-auto max-w-[1440px] px-5 pt-[44px] pb-[44px] md:px-[43.2px] md:pt-[76px] md:pb-[72px]">
        <KineticHeading
          as="h1"
          lines={['Unlock Your Potential', 'With Our Services']}
          className="text-[44px] font-normal leading-[1.15] tracking-[-0.025em] text-black sm:text-[64px] md:text-[84px] lg:text-[106px]"
        />
      </section>

      {/* Section 1: 20 Alternating Services with Word-by-Word .line-mask Scroll Scrubbing */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 md:px-[43.2px] md:pb-24">
        <div className="space-y-20 md:space-y-32">
          {ALL_DETAILED_SERVICES.map((service) => {
            const isImageLeft = service.layout === 'image-left';
            const servicePath = APP_ROUTES.serviceDetail(service.id);
            return (
              <article
                key={service.id}
                className="group grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16 xl:gap-20"
              >
                {/* Visual Column */}
                <Link
                  to={servicePath}
                  data-cursor="link"
                  aria-label={`Explore ${service.title}`}
                  className={`relative block w-full cursor-pointer overflow-hidden rounded-[36px] bg-[#f7f7f7] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5c00] md:rounded-[56px] ${
                    isImageLeft ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <div className="aspect-[1.18/1] w-full overflow-hidden">
                    <img
                      src={service.imgSrc}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </Link>

                {/* Content Column */}
                <div
                  className={`flex flex-col items-start justify-center space-y-6 md:space-y-7 ${
                    isImageLeft ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <Link
                    to={servicePath}
                    data-cursor="link"
                    className="group/title cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5c00]"
                  >
                    <KineticHeading
                      as="h2"
                      lines={[service.titleLine1, service.titleLine2]}
                      className="text-[32px] font-normal leading-[1.14] tracking-[-0.015em] text-black transition-colors duration-300 group-hover/title:text-[#ff490c] sm:text-[38px] md:text-[42px]"
                    />
                  </Link>

                  <SplitWordScrubParagraph
                    text={service.desc}
                    className="max-w-[580px] text-[17px] leading-[1.9] md:text-[19.5px] md:leading-[2]"
                  />

                  <div className="pt-1">
                    <BuzzFlameButton
                      label="Explore"
                      to={servicePath}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: White-Background Software Development Life-Cycle */}
      <ServiceLifecycleSection
        titleLine1="Software Development"
        titleLine2="Life-Cycle"
        subheading="How Our App Development Team Works"
        intro="Finding gaps in your digital needs, digging the latest digital trends of the market, and finding innovative methods."
        footerNote="As a full-service mobile app development agency, we handle every stage of your app’s journey. Whether you’re building a new digital product or improving an existing one."
      />

      {/* Section 3: Software Development Case Studies Bento */}
      <ServiceCaseStudiesBento
        titleLine1="Software Development"
        titleLine2="Case Studies"
        onCardClick={onStartProject}
      />

      {/* Section 4: Client Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* Section 5: If you're wondering, we're answering FAQ */}
      <ServiceFaqSection faqs={SERVICE_FAQS} />
    </div>
  );
}
