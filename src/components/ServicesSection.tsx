import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SERVICE_PILLARS,
  calculateHorizontalSlideDistance,
  computeTitleStaggerDelay,
  splitWordsForMask,
  type InterestOption,
} from '../utils/agencyData';
import { useSectionTitleObserver } from '../hooks/useSectionTitleObserver';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectInterest: (interest: InterestOption) => void;
}

const HEADING_WORDS = splitWordsForMask(
  'We’re a digital & tech agency making brands people remember'
);

export function ServicesSection({ onSelectInterest }: ServicesSectionProps) {
  const stickyTrackRef = useRef<HTMLDivElement | null>(null);
  const cardsWrapRef = useRef<HTMLDivElement | null>(null);
  const cardsInnerRef = useRef<HTMLDivElement | null>(null);
  const mistRef = useRef<HTMLImageElement | null>(null);
  const [activeSubItem, setActiveSubItem] = useState<string | null>(null);
  const { titleRef: headingRef, isVisible: isTitleVisible } =
    useSectionTitleObserver<HTMLHeadingElement>();

  useEffect(() => {
    const stickyTrack = stickyTrackRef.current;
    const cardsWrap = cardsWrapRef.current;
    const cardsInner = cardsInnerRef.current;
    if (!stickyTrack || !cardsWrap || !cardsInner) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {

      if (mistRef.current) {
        gsap.fromTo(
          mistRef.current,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: stickyTrack,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      const cards = cardsInner.querySelectorAll<HTMLElement>('article');
      gsap.fromTo(
        cards,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: stickyTrack,
            start: 'top 78%',
            once: true,
          },
        }
      );

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.set(cardsInner, { x: 0 });

        gsap.to(cardsInner, {
          x: () =>
            -calculateHorizontalSlideDistance(cardsInner.scrollWidth, cardsWrap.clientWidth, 16),
          ease: 'none',
          scrollTrigger: {
            trigger: stickyTrack,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    }, stickyTrackRef);

    return () => ctx.revert();
  }, []);

  const handleCardSelect = (interest: InterestOption) => {
    onSelectInterest(interest);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const nudgeSlideTrack = (direction: 'left' | 'right') => {
    const delta = direction === 'left' ? -460 : 460;
    if (window.innerWidth >= 1024) {
      window.scrollBy({ top: delta, behavior: 'smooth' });
    } else if (cardsWrapRef.current) {
      cardsWrapRef.current.scrollBy({ left: delta, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      ref={stickyTrackRef}
      className="sticky-track is-services relative w-full bg-white lg:h-[260vh]"
    >
      <div className="sticky-section relative flex w-full flex-col justify-center overflow-x-clip py-20 lg:sticky lg:top-0 lg:h-screen lg:overflow-clip lg:py-0">
        {/* Official Soft Orange 3D Mist Backdrop + Top/Bottom White Fade Masks */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            ref={mistRef}
            src="/official/images/about-buzz-3d.webp"
            alt=""
            className="h-full w-full object-cover opacity-55 will-change-transform"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/85 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-11">
          {/* Headline */}
          <div className="mb-10 lg:mb-14">
            <h2
              ref={headingRef}
              data-title-revealed={isTitleVisible}
              className="max-w-5xl text-[clamp(2.2rem,5.2vw,4.75rem)] font-normal leading-[1.08] tracking-[-0.025em] text-black"
            >
              {HEADING_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="mr-[0.24em] -mb-[0.16em] -mt-[0.04em] inline-block overflow-hidden pb-[0.16em] pt-[0.04em] align-bottom"
                >
                  <span
                    data-skew-word
                    style={{ transitionDelay: `${computeTitleStaggerDelay(idx, 36)}ms` }}
                    className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                      isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                    }`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          {/* Left Caption + Scroll-Driven Horizontal Service Cards */}
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col justify-between gap-6 lg:col-span-3">
              <p className="max-w-[18rem] text-[0.95rem] leading-relaxed text-black/85 md:text-base">
                Big ideas. Loud design. Real results. You bring the vision. We’ll wire it into reality.
              </p>

              <div className="hidden items-center gap-3 lg:flex">
                <button
                  type="button"
                  aria-label="Scroll services left"
                  onClick={() => nudgeSlideTrack('left')}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/25 bg-white/85 text-black transition-colors hover:border-black hover:bg-black hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll services right"
                  onClick={() => nudgeSlideTrack('right')}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/25 bg-white/85 text-black transition-colors hover:border-black hover:bg-black hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Horizontal Sliding Track (Desktop) / Responsive Grid (Mobile & Tablet) */}
            <div ref={cardsWrapRef} className="relative overflow-visible lg:col-span-9 lg:overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-white/95 to-transparent lg:block"
              />
              <div
                ref={cardsInnerRef}
                data-testid="services-card-inner"
                className="services-card-inner grid grid-cols-1 gap-5 sm:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:gap-7 lg:will-change-transform"
              >
                {SERVICE_PILLARS.map((pillar) => (
                  <article
                    key={pillar.id}
                    className="group flex min-h-[19rem] flex-col justify-between rounded-[24px] border border-black bg-white/92 p-7 backdrop-blur-[2px] transition-colors duration-200 hover:bg-white lg:min-h-[22rem] lg:w-[23rem] lg:shrink-0 lg:p-8"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => handleCardSelect(pillar.interestTag)}
                          className="cursor-pointer text-left text-[1.6rem] font-normal leading-tight tracking-tight text-black transition-colors hover:text-[#ff5c00] lg:text-[1.9rem]"
                        >
                          {pillar.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCardSelect(pillar.interestTag)}
                          aria-label={`Request a quote for ${pillar.title}`}
                          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white/90 transition-transform duration-200 group-hover:scale-105 hover:border-[#ff5c00]"
                        >
                          <img
                            src="/official/images/service-pointer.svg"
                            alt=""
                            aria-hidden="true"
                            className="h-5 w-5 object-contain"
                            referrerPolicy="no-referrer"
                          />
                        </button>
                      </div>

                      <ul className="mt-6 space-y-2.5 lg:mt-7">
                        {pillar.items.map((item) => {
                          const itemKey = `${pillar.id}-${item.label}`;
                          const isSelected = activeSubItem === itemKey;
                          return (
                            <li key={item.label}>
                              <button
                                type="button"
                                onClick={() => setActiveSubItem(isSelected ? null : itemKey)}
                                className="group/item flex w-full cursor-pointer items-center text-left text-[1rem] font-light text-black/85 transition-colors duration-150 hover:text-black lg:text-[1.125rem]"
                              >
                                <span
                                  aria-hidden="true"
                                  className={`inline-flex shrink-0 items-center overflow-hidden transition-all duration-300 ${
                                    isSelected
                                      ? 'mr-2.5 w-6 opacity-100'
                                      : 'mr-0 w-0 opacity-0 group-hover/item:mr-2.5 group-hover/item:w-6 group-hover/item:opacity-100'
                                  }`}
                                >
                                  <img
                                    src="/official/images/service-pointer.svg"
                                    alt=""
                                    className="h-5 w-5 object-contain"
                                    referrerPolicy="no-referrer"
                                  />
                                </span>
                                <span
                                  className={
                                    isSelected ? 'font-normal text-[#ff5c00]' : 'text-black/85'
                                  }
                                >
                                  {item.label}
                                </span>
                              </button>
                              {isSelected && (
                                <div className="mt-1.5 pl-8">
                                  <p className="text-xs leading-relaxed text-black/70">
                                    {item.summary}
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => handleCardSelect(pillar.interestTag)}
                                    className="mt-1 cursor-pointer text-xs font-medium uppercase tracking-wider text-[#ff5c00] hover:underline"
                                  >
                                    Brief {pillar.title} &rarr;
                                  </button>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
