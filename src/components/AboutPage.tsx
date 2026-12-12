import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SelectedWork } from './SelectedWork';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import { computeTitleStaggerDelay, splitWordsForMask } from '../utils/agencyData';
import { APP_ROUTES } from '../utils/routes';
import { useSectionTitleObserver } from '../hooks/useSectionTitleObserver';

gsap.registerPlugin(ScrollTrigger);

interface RandomizedCounterProps {
  target: number;
  suffix?: string;
}

function RandomizedCounter({ target, suffix = '' }: RandomizedCounterProps) {
  const [displayValue, setDisplayValue] = useState(1);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const duration = 1200;
            const startTime = performance.now();

            const tick = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.max(1, Math.round(1 + eased * (target - 1)));

              setDisplayValue(current);
              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setDisplayValue(target);
              }
            };

            requestAnimationFrame(tick);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

const ABOUT_TEXT_P1 = splitWordsForMask(
  'Here are some brands you’ll probably recognize that we’ve had the pleasure to work with. Cool, right?'
);
const ABOUT_TEXT_P2 = splitWordsForMask(
  'Now that we’ve got your attention, we often say the bigger the brand, the less room there is for creative excitement as other priorities tend to overshadow design.'
);
const ABOUT_TEXT_P3 = splitWordsForMask(
  'But fear not we’re a team of enthusiasts who always deliver, no matter the challenge! By the way, your phone torch is on!'
);

interface AboutPageProps {
  onStartProject: () => void;
}

export function AboutPage({ onStartProject }: AboutPageProps) {
  const { titleRef, isVisible } = useSectionTitleObserver<HTMLHeadingElement>();
  const paragraphGroupRef = useRef<HTMLDivElement | null>(null);
  const [zCount, setZCount] = useState(2);
  const [activeLetterCount, setActiveLetterCount] = useState(0);
  const buzzSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = buzzSectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setZCount(5);
      setActiveLetterCount(20);
      return;
    }

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const containerHeight = el.offsetHeight;
      const windowHeight = window.innerHeight;
      
      const scrolled = windowHeight - rect.top;
      const totalScrollable = containerHeight - windowHeight;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));

      // Phase 1: 0 to 0.4 -> zCount increases from 2 to 5
      const calculatedZ = 2 + Math.floor(Math.min(1, progress / 0.4) * 3.99);
      const newZ = Math.min(5, Math.max(2, calculatedZ));
      setZCount(newZ);

      const totalChars = 2 + 4 + 2 + (2 + newZ);

      // Phase 2: 0.4 to 1.0 -> letter by letter highlight
      if (progress > 0.4) {
        const letterProgress = (progress - 0.4) / 0.6;
        const count = Math.round(letterProgress * totalChars);
        setActiveLetterCount(Math.min(totalChars, Math.max(0, count)));
      } else {
        setActiveLetterCount(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const container = paragraphGroupRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const paragraphs = container.querySelectorAll<HTMLElement>('[data-reveal-paragraph]');
      paragraphs.forEach((paragraph) => {
        const masks = paragraph.querySelectorAll<HTMLElement>('.line-mask');
        gsap.fromTo(
          masks,
          { width: '105%' },
          {
            width: '0%',
            duration: 1,
            stagger: 0.15,
            ease: 'none',
            scrollTrigger: {
              trigger: paragraph,
              start: 'top 85%',
              end: 'bottom 55%',
              scrub: 1,
            },
          }
        );
      });
    }, paragraphGroupRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-11">
        {/* Official About Header with Reveal Effect */}
        <h1
          ref={titleRef}
          className="text-[clamp(3rem,7.2vw,6.8rem)] font-normal leading-[1.05] tracking-[-0.03em] text-black"
        >
          {splitWordsForMask('We Build, We Innovate').map((word, idx) => (
            <span
              key={`ab-h-${word}-${idx}`}
              className="mr-[0.24em] -mb-[0.16em] -mt-[0.04em] inline-block overflow-hidden pb-[0.16em] pt-[0.04em] align-bottom"
            >
              <span
                style={{ transitionDelay: `${computeTitleStaggerDelay(idx, 20)}ms` }}
                className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
              >
                {word}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-16 max-w-6xl">
          <h2 className="text-[clamp(1.85rem,3.8vw,3.4rem)] font-normal leading-[1.25] text-black">
            {splitWordsForMask('Buzz is a digital agency. We craft impactful experiences with magic people,').map((word, idx) => (
              <span
                key={`ab-sub-${word}-${idx}`}
                className="mr-[0.24em] -mb-[0.16em] -mt-[0.04em] inline-block overflow-hidden pb-[0.16em] pt-[0.04em] align-bottom"
              >
                <span
                  style={{ transitionDelay: `${computeTitleStaggerDelay(4 + idx, 22, 300)}ms` }}
                  className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
            <span className="mx-2 inline-flex items-center align-middle">
              <img
                src="/official/images/b-mustache.webp"
                alt=""
                className="inline-block h-[1.1em] w-[1.4em] object-contain align-middle"
                referrerPolicy="no-referrer"
              />
            </span>
            {splitWordsForMask('buzzing people!').map((word, idx) => (
              <span
                key={`ab-sub2-${word}-${idx}`}
                className="mr-[0.24em] -mb-[0.16em] -mt-[0.04em] inline-block overflow-hidden pb-[0.16em] pt-[0.04em] align-bottom"
              >
                <span
                  style={{ transitionDelay: `${computeTitleStaggerDelay(15 + idx, 22, 300)}ms` }}
                  className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
          </h2>

          {/* Stats Bar matching image with count-up effect */}
          <div className="mt-16 flex flex-col gap-10 border-b border-black/15 pb-16 pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-6">
              <span className="text-[clamp(3.5rem,6.8vw,5.75rem)] font-normal tracking-tight text-black">
                <RandomizedCounter target={100} suffix="%" />
              </span>
              <div className="text-base font-normal leading-snug text-black md:text-lg">
                In-house &amp;
                <br />
                independent
              </div>
            </div>

            <div className="hidden h-3 w-3 shrink-0 rounded-full bg-[#ff5c00] lg:block" />

            <div className="flex items-center gap-6">
              <span className="text-[clamp(3.5rem,6.8vw,5.75rem)] font-normal tracking-tight text-black">
                <RandomizedCounter target={10} />
              </span>
              <div className="text-base font-normal leading-snug text-black md:text-lg">
                Years crafting
                <br />
                digital experiences
              </div>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-[clamp(3.5rem,6.8vw,5.75rem)] font-normal tracking-tight text-black">
                <RandomizedCounter target={80} suffix="+" />
              </span>
              <div className="text-base font-normal leading-snug text-black md:text-lg">
                Awards from AWA,
                <br />
                FWA, &amp; Awwwards
              </div>
            </div>
          </div>

          {/* 2-Column layout matching image_36c7e430.png with scroll reveal masks */}
          <div ref={paragraphGroupRef} className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="hidden lg:col-span-5 lg:block" />
            <div className="space-y-8 lg:col-span-7">
              <p
                data-reveal-paragraph=""
                className="text-lg font-normal leading-[1.6] text-black md:text-[1.35rem]"
              >
                {ABOUT_TEXT_P1.map((word, idx) => (
                  <span key={`ap1-${word}-${idx}`} className="relative mr-[0.26em] inline-block">
                    {word}
                    <span
                      aria-hidden="true"
                      className="line-mask pointer-events-none absolute right-0 top-0 z-10 h-[105%] w-[105%] bg-white opacity-90"
                    />
                  </span>
                ))}
              </p>
              <p
                data-reveal-paragraph=""
                className="text-lg font-normal leading-[1.6] text-black md:text-[1.35rem]"
              >
                {ABOUT_TEXT_P2.map((word, idx) => (
                  <span key={`ap2-${word}-${idx}`} className="relative mr-[0.26em] inline-block">
                    {word}
                    <span
                      aria-hidden="true"
                      className="line-mask pointer-events-none absolute right-0 top-0 z-10 h-[105%] w-[105%] bg-white opacity-90"
                    />
                  </span>
                ))}
              </p>
              <p
                data-reveal-paragraph=""
                className="text-lg font-normal leading-[1.6] text-black md:text-[1.35rem]"
              >
                {ABOUT_TEXT_P3.map((word, idx) => (
                  <span key={`ap3-${word}-${idx}`} className="relative mr-[0.26em] inline-block">
                    {word}
                    <span
                      aria-hidden="true"
                      className="line-mask pointer-events-none absolute right-0 top-0 z-10 h-[105%] w-[105%] bg-white opacity-90"
                    />
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-28 max-w-[1440px] px-5 md:px-11">
        <h2 className="text-[clamp(2.5rem,5.4vw,5.25rem)] font-normal leading-[1.15] tracking-[-0.02em] text-black max-w-7xl">
          We work with brands big and small, far and wide, on a broad range of design services.
        </h2>
      </div>

      <div className="mt-14">
        <SelectedWork hideHeading={true} />
      </div>

      <div className="mt-16">
        <TestimonialsCarousel />
      </div>

      <div 
        ref={buzzSectionRef} 
        className="relative h-[300vh] w-full"
      >
        <div className="sticky top-0 h-screen w-full flex items-center justify-center bg-white overflow-hidden select-none">
          <h2 className="text-[clamp(4rem,11vw,12rem)] font-bold uppercase tracking-[-0.04em] leading-[0.85] text-center">
            {(() => {
              const lines = [
                ['W', 'E'],
                ['L', 'O', 'V', 'E'],
                ['T', 'O'],
                ['B', 'U', ...Array(zCount).fill('Z')]
              ];
              let globalIdx = 0;
              return lines.map((lineChars, lIdx) => (
                <div key={`line-${lIdx}`} className="flex justify-center leading-[0.85] m-0 p-0">
                  {lineChars.map((char, cIdx) => {
                    const currentIdx = globalIdx++;
                    const isHighlighted = currentIdx < activeLetterCount;
                    return (
                      <span
                        key={`ch-${currentIdx}-${char}-${cIdx}`}
                        className={`inline-block px-1 transition-colors duration-100 rounded-none ${
                          isHighlighted ? 'bg-[#ff5c00] text-white' : 'bg-transparent text-black'
                        }`}
                      >
                        {char}
                      </span>
                    );
                  })}
                </div>
              ));
            })()}
          </h2>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-11">
        <div className="rounded-[36px] bg-black p-10 text-white md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-3xl font-normal md:text-4xl">Have a project in mind?</h3>
            <p className="mt-2 text-base font-light text-white/75">Let’s engineer your next digital breakthrough together.</p>
          </div>
          <Link
            to={APP_ROUTES.contact}
            className="cursor-pointer rounded-full bg-[#ff5c00] px-8 py-4 text-base font-medium text-white transition-transform hover:scale-[1.02] shrink-0"
          >
            Start A Project
          </Link>
        </div>
      </div>
    </div>
  );
}
