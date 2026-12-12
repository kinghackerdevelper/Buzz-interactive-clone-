import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ALL_DETAILED_SERVICES,
  getServiceDetailContent,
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

interface SingleServicePageProps {
  serviceId: string;
  onBackToServices: () => void;
  onStartProject: () => void;
  onSelectInterest: (interest: InterestOption) => void;
  onSelectService?: (serviceId: string) => void;
}

export function SingleServicePage({
  serviceId,
  onBackToServices,
  onStartProject,
  onSelectInterest,
  onSelectService,
}: SingleServicePageProps) {
  const baseService =
    ALL_DETAILED_SERVICES.find((s) => s.id === serviceId) || ALL_DETAILED_SERVICES[2];
  const detail = getServiceDetailContent(baseService.id);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [serviceId]);

  const handleGetStarted = () => {
    onSelectInterest(baseService.interestTag);
    onStartProject();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-white text-black">
      {/* Section 0: Service Hero + Intro + Full-Bleed Rounded Showcase Visual */}
      <section className="mx-auto max-w-[1440px] px-5 pt-[28px] pb-12 md:px-[43.2px] md:pt-[52px] md:pb-20">
        <div className="mb-6">
          <Link
            to={APP_ROUTES.services}
            className="group inline-flex cursor-pointer items-center gap-2.5 text-[14px] font-normal text-black/60 transition-colors hover:text-[#ff490c]"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            <span>All Services</span>
          </Link>
        </div>

        <KineticHeading
          as="h1"
          lines={[detail.heroTitleLine1, detail.heroTitleLine2]}
          className="text-[44px] font-normal leading-[1.12] tracking-[-0.025em] text-black sm:text-[64px] md:text-[84px] lg:text-[104px]"
        />

        <div className="mt-8 max-w-[1180px] space-y-2 md:mt-12">
          <p className="text-[19px] font-normal leading-[1.55] text-black md:text-[26px]">
            {detail.introHeading}
          </p>
          <p className="text-[17px] font-normal leading-[1.6] text-black/85 md:text-[23px]">
            {detail.introBody}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[32px] bg-[#111111] md:mt-14 md:rounded-[60px]">
          <img
            src={detail.heroBannerImg}
            alt={`${detail.heroTitleLine1} ${detail.heroTitleLine2}`}
            className="h-auto max-h-[680px] w-full object-cover"
          />
        </div>
      </section>

      {/* Section 1: Architectural Stripe-Wave Quote CTA Banner */}
      <section className="buzz-cta-stripes w-full py-24 md:py-36">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center px-5 text-center md:px-[43.2px]">
          <KineticHeading
            as="h2"
            align="center"
            lines={[detail.ctaHeading]}
            className="max-w-[1120px] text-[34px] font-normal leading-[1.14] tracking-[-0.02em] text-black sm:text-[50px] md:text-[64px] lg:text-[74px]"
          />

          <div className="mt-10 md:mt-12">
            <BuzzFlameButton label={detail.ctaButtonText} onClick={handleGetStarted} />
          </div>
        </div>
      </section>

      {/* Section 2: Centered Heading + Alternating Sub-Services with Word-by-Word .line-mask Scrub */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-[43.2px] md:py-24">
        <KineticHeading
          as="h2"
          align="center"
          lines={[detail.subSectionTitleLine1, detail.subSectionTitleLine2]}
          className="text-[34px] font-normal leading-[1.12] tracking-[-0.02em] text-black sm:text-[52px] md:text-[68px] lg:text-[78px]"
        />

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {detail.subServices.map((sub, idx) => {
            const isImageLeft = idx % 2 === 0;
            const hasLinkedRoute = Boolean(sub.linkedServiceId && sub.linkedServiceId !== serviceId);

            return (
              <article
                key={sub.id}
                className="group grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16 xl:gap-20"
              >
                <div
                  className={`relative overflow-hidden rounded-[36px] bg-[#0d0d0d] md:rounded-[56px] ${
                    isImageLeft ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <div className="aspect-[1.18/1] w-full overflow-hidden">
                    <img
                      src={sub.imgSrc}
                      alt={`${sub.titleLine1} ${sub.titleLine2}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div
                  className={`flex flex-col items-start justify-center space-y-6 ${
                    isImageLeft ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  {hasLinkedRoute ? (
                    <Link
                      to={APP_ROUTES.serviceDetail(sub.linkedServiceId!)}
                      data-cursor="link"
                      className="group/title cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5c00]"
                    >
                      <KineticHeading
                        as="h3"
                        lines={[sub.titleLine1, sub.titleLine2]}
                        className="text-[30px] font-normal leading-[1.15] tracking-[-0.015em] text-black transition-colors duration-300 group-hover/title:text-[#ff490c] sm:text-[36px] md:text-[42px]"
                      />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={handleGetStarted}
                      data-cursor="link"
                      className="group/title cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5c00]"
                    >
                      <KineticHeading
                        as="h3"
                        lines={[sub.titleLine1, sub.titleLine2]}
                        className="text-[30px] font-normal leading-[1.15] tracking-[-0.015em] text-black transition-colors duration-300 group-hover/title:text-[#ff490c] sm:text-[36px] md:text-[42px]"
                      />
                    </button>
                  )}

                  <SplitWordScrubParagraph
                    text={sub.desc}
                    className="max-w-[580px] text-[17px] leading-[1.9] md:text-[19.5px] md:leading-[2]"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 3: White-Background Full-Cycle Delivery Process */}
      <ServiceLifecycleSection
        titleLine1={detail.processTitleLine1}
        titleLine2={detail.processTitleLine2}
        subheading={detail.processSubheading}
        intro={detail.processIntro}
        footerNote={detail.processFooterNote}
      />

      {/* Section 4: Solutions for Every Industry (3x3 White Shadow Cards with Top-Right Orange Dot -> Arrow) */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-5 md:px-[43.2px]">
          <KineticHeading
            as="h2"
            lines={[detail.industriesTitleLine1, detail.industriesTitleLine2]}
            className="text-[38px] font-normal leading-[1.08] tracking-[-0.02em] text-black sm:text-[56px] md:text-[72px] lg:text-[82px]"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-16 md:gap-8">
            {detail.industries.map((industry) => (
              <button
                key={industry}
                type="button"
                onClick={handleGetStarted}
                className="buzz-industry-card flex min-h-[160px] cursor-pointer flex-col justify-between rounded-[28px] p-7 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5c00] md:min-h-[190px] md:rounded-[38.4px] md:p-8"
              >
                <div className="flex w-full justify-end">
                  <span className="buzz-industry-dot flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#ff490c]">
                    <img
                      src="/official/services/68073816226ba4baf2185208_Group_16179.svg"
                      alt=""
                      aria-hidden="true"
                      className="buzz-industry-arrow object-contain"
                    />
                  </span>
                </div>
                <p className="pr-4 text-[20px] font-normal leading-[1.3] text-black md:text-[24px]">
                  {industry}
                </p>
              </button>
            ))}
          </div>

          <p className="mx-auto mt-14 max-w-[920px] text-center text-[17px] font-normal leading-[1.65] text-black/85 md:mt-16 md:text-[21px]">
            {detail.industriesFooterNote}
          </p>
        </div>
      </section>

      {/* Section 5: Case Studies Bento */}
      <ServiceCaseStudiesBento
        titleLine1={detail.caseStudiesTitleLine1}
        titleLine2={detail.caseStudiesTitleLine2}
        subtitle={detail.caseStudiesSubtitle}
        onCardClick={handleGetStarted}
      />

      {/* Section 6: Service-Specific Testimonials Carousel */}
      <TestimonialsCarousel items={detail.testimonials} />

      {/* Section 7: If you're wondering, we're answering FAQ */}
      <ServiceFaqSection faqs={detail.faqs} />
    </div>
  );
}
