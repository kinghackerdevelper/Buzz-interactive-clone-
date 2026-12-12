import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { computeTitleStaggerDelay, splitWordsForMask } from '../utils/agencyData';
import { useSectionTitleObserver } from '../hooks/useSectionTitleObserver';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
}

function AnimatedCounter({ target, suffix = '' }: AnimatedCounterProps) {
  const [value, setValue] = useState(0);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = elRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const duration = 950;
            const startTime = performance.now();

            const tick = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.max(1, Math.round(eased * target)));
              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setValue(target);
              }
            };

            requestAnimationFrame(tick);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={elRef} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

const ABOUT_PARAGRAPH_1 = splitWordsForMask(
  'We’ve grown into one of the best digital agencies and leading tech agencies in the region (and honestly, beyond). Our work has been featured, awarded, and occasionally copied but never ignored.'
);

const ABOUT_PARAGRAPH_2 = splitWordsForMask(
  'Why? Because we turn bold ideas into beautiful things that actually work. From sleek websites and sharp branding to SEO that gets attention and campaigns that convert, we bring results. We’re the crew you call when you want your brand to stand out without shouting.'
);

export function AboutAndMetrics() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const splitGroupRef = useRef<HTMLDivElement | null>(null);
  const { titleRef: headlineRef, isVisible: isTitleVisible } =
    useSectionTitleObserver<HTMLHeadingElement>();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(section.querySelectorAll('.line-mask'), { width: '0%' });
        return;
      }

      if (splitGroupRef.current) {
        const paragraphs = splitGroupRef.current.querySelectorAll<HTMLElement>('[data-split-word]');
        paragraphs.forEach((paragraph) => {
          const masks = paragraph.querySelectorAll<HTMLElement>('.line-mask');
          gsap.fromTo(
            masks,
            { width: '105%' },
            {
              width: '0%',
              duration: 1,
              stagger: 0.3,
              ease: 'none',
              scrollTrigger: {
                trigger: paragraph,
                start: 'top 85%',
                end: 'bottom 58%',
                scrub: 1,
              },
            }
          );
        });
      }

      const bentoCards = section.querySelectorAll<HTMLElement>('[data-bento-card]');
      bentoCards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            delay: (idx % 3) * 0.07,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-11">
        {/* Intro Headline with official magic-wand WebP + GSAP skew-up */}
        <h2
          ref={headlineRef}
          data-title-revealed={isTitleVisible}
          className="max-w-5xl text-[clamp(2.1rem,4.9vw,4.3rem)] font-normal leading-[1.15] tracking-[-0.025em] text-black"
        >
          {splitWordsForMask('The Creatives Behind Your Digital Magic').map((word, idx) => (
            <span
              key={`h1-${word}-${idx}`}
              className="mr-[0.24em] -mb-[0.16em] -mt-[0.04em] inline-block overflow-hidden pb-[0.16em] pt-[0.04em] align-bottom"
            >
              <span
                data-skew-word
                style={{ transitionDelay: `${computeTitleStaggerDelay(idx, 24)}ms` }}
                className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                  isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
              >
                {word}
              </span>
            </span>
          ))}
          <span className="mr-[0.24em] -mb-[0.16em] -mt-[0.04em] inline-block overflow-hidden pb-[0.16em] pt-[0.04em] align-bottom">
            <span
              data-skew-word
              style={{ transitionDelay: `${computeTitleStaggerDelay(6, 24)}ms` }}
              className={`inline-flex items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                fill="none"
                role="img"
                aria-label="magic"
                className="mx-1 inline-block h-[0.82em] w-[0.82em] align-middle"
              >
                <path
                  d="M6.5 25.5L19.5 12.5"
                  stroke="#171717"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M17 10L22 15"
                  stroke="#ff490c"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M23 4L24.1 6.9L27 8L24.1 9.1L23 12L21.9 9.1L19 8L21.9 6.9L23 4Z"
                  fill="#ff490c"
                />
                <circle cx="13" cy="7" r="1.4" fill="#ff490c" />
                <circle cx="26" cy="17" r="1.4" fill="#ff490c" />
              </svg>
              )
            </span>
          </span>
          {splitWordsForMask(
            'We’re not just a digital agency; we’re the people who get excited about your big ideas and bring them to life.'
          ).map((word, idx) => (
            <span
              key={`h2-${word}-${idx}`}
              className="mr-[0.24em] -mb-[0.16em] -mt-[0.04em] inline-block overflow-hidden pb-[0.16em] pt-[0.04em] align-bottom"
            >
              <span
                data-skew-word
                style={{ transitionDelay: `${computeTitleStaggerDelay(7 + idx, 22, 480)}ms` }}
                className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                  isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                }`}
              >
                {word}
              </span>
            </span>
          ))}
        </h2>

        {/* 2-Column About Showcase */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="group overflow-hidden rounded-[32px] bg-black md:rounded-[44px]">
              <img
                src="/official/images/about-rocket.webp"
                alt="Buzz Interactive 3D metallic orange brand emblem"
                className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div ref={splitGroupRef} className="space-y-8 lg:col-span-6">
            <p
              data-split-word=""
              className="text-lg font-normal leading-[1.6] text-black md:text-[1.35rem]"
            >
              {ABOUT_PARAGRAPH_1.map((word, idx) => (
                <span
                  key={`p1-${word}-${idx}`}
                  className="relative mr-[0.26em] inline-block"
                >
                  {word}
                  <span
                    aria-hidden="true"
                    className="line-mask pointer-events-none absolute right-0 top-0 z-10 h-[105%] w-[105%] bg-white opacity-80"
                  />
                </span>
              ))}
            </p>
            <p
              data-split-word=""
              className="text-lg font-normal leading-[1.6] text-black md:text-[1.35rem]"
            >
              {ABOUT_PARAGRAPH_2.map((word, idx) => (
                <span
                  key={`p2-${word}-${idx}`}
                  className="relative mr-[0.26em] inline-block"
                >
                  {word}
                  <span
                    aria-hidden="true"
                    className="line-mask pointer-events-none absolute right-0 top-0 z-10 h-[105%] w-[105%] bg-white opacity-80"
                  />
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* 3-Row Asymmetric Bento Metrics Grid */}
        <div className="mt-16 flex flex-col gap-5 md:mt-24 md:gap-6">
          {/* Row 1: 3% (orange) + Funnel (dark) + 100% (light) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
            <div
              data-bento-card
              data-cursor="on-orange"
              className="flex min-h-[260px] flex-col justify-between rounded-[32px] bg-[#ff5c00] p-8 text-white md:col-span-4 md:min-h-[300px] md:p-9"
            >
              <div className="text-[clamp(2.75rem,5.4vw,4.5rem)] font-normal leading-none tracking-tight">
                <AnimatedCounter target={3} suffix="%" />
              </div>
              <p className="mt-8 text-base font-light leading-snug text-white/95 md:text-lg">
                lead gen spike within 3 months.
                <br />
                Actual math, not fluff
              </p>
            </div>

            <div
              data-bento-card
              className="group flex min-h-[260px] items-center justify-center overflow-hidden rounded-[32px] bg-black p-4 md:col-span-3 md:min-h-[300px]"
            >
              <img
                src="/official/images/stat-funnel.webp"
                alt="3D orange conversion funnel visual"
                className="max-h-[220px] w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            <div
              data-bento-card
              className="flex min-h-[260px] flex-col justify-between rounded-[32px] bg-[#f7f7f7] p-8 text-black md:col-span-5 md:min-h-[300px] md:p-9"
            >
              <div>
                <div className="text-base font-normal text-black md:text-lg">Zero templates.</div>
                <div className="mt-4 text-[clamp(2.75rem,5.4vw,4.5rem)] font-normal leading-none tracking-tight">
                  <AnimatedCounter target={100} suffix="%" />
                </div>
              </div>
              <p className="mt-8 text-base font-light leading-snug text-black/55 md:text-lg">
                custom-built interfaces.
                <br />
                From brain to pixel.
                <br />
                No cookie-clutter solutions.
              </p>
            </div>
          </div>

          {/* Row 2: 4X (light) + 95% (orange) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
            <div
              data-bento-card
              className="flex min-h-[250px] flex-col justify-between rounded-[32px] bg-[#f7f7f7] p-8 text-black md:col-span-7 md:min-h-[290px] md:p-9"
            >
              <div className="text-[clamp(2.75rem,5.4vw,4.5rem)] font-normal leading-none tracking-tight">
                <AnimatedCounter target={4} suffix="X" />
              </div>
              <p className="mt-8 text-base font-light leading-snug text-black/55 md:text-lg">
                more website engagement.
                <br />
                Turns out, when it looks good and works, people click.
              </p>
            </div>

            <div
              data-bento-card
              data-cursor="on-orange"
              className="flex min-h-[250px] flex-col justify-between rounded-[32px] bg-[#ff5c00] p-8 text-white md:col-span-5 md:min-h-[290px] md:p-9"
            >
              <div className="text-[clamp(2.75rem,5.4vw,4.5rem)] font-normal leading-none tracking-tight">
                <AnimatedCounter target={95} suffix="%" />
              </div>
              <p className="mt-8 text-base font-light leading-snug text-white/95 md:text-lg">
                of clients stick around.
                <br />
                If you actually bring results they come back.
              </p>
            </div>
          </div>

          {/* Row 3: Heart Laptop (dark) + 95% (light) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
            <div
              data-bento-card
              className="group flex min-h-[250px] items-center justify-center overflow-hidden rounded-[32px] bg-black p-4 md:col-span-5 md:min-h-[290px]"
            >
              <img
                src="/official/images/stat-heart.webp"
                alt="3D orange laptop with heart visual"
                className="max-h-[230px] w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            <div
              data-bento-card
              className="flex min-h-[250px] flex-col justify-between rounded-[32px] bg-[#f7f7f7] p-8 text-black md:col-span-7 md:min-h-[290px] md:p-9"
            >
              <div className="text-[clamp(2.75rem,5.4vw,4.5rem)] font-normal leading-none tracking-tight">
                <AnimatedCounter target={95} suffix="%" />
              </div>
              <p className="mt-8 text-base font-light leading-snug text-black/55 md:text-lg">
                Projects where we didn’t settle for ‘meh’.
                <br />
                Generic = forgettable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
