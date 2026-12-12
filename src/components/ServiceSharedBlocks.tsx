import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SERVICE_CASE_STUDIES,
  SERVICE_LIFECYCLE_PHASES,
  splitWordsForMask,
  type ServiceFaqItem,
} from '../utils/agencyData';
import { useSectionTitleObserver } from '../hooks/useSectionTitleObserver';

gsap.registerPlugin(ScrollTrigger);

interface KineticHeadingProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  align?: 'left' | 'center';
}

export function KineticHeading({
  lines,
  as = 'h2',
  className = '',
  align = 'left',
}: KineticHeadingProps) {
  const { titleRef, isVisible } = useSectionTitleObserver<HTMLHeadingElement>({
    threshold: 0.05,
    rootMargin: '0px 0px -20px 0px',
  });

  const Tag = as;
  let globalWordIdx = 0;

  return (
    <Tag
      ref={titleRef}
      data-title-revealed={isVisible}
      className={`${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      {lines.map((line, lineIdx) => {
        const words = splitWordsForMask(line);
        return (
          <span
            key={`line-${lineIdx}-${line}`}
            className={`block ${align === 'center' ? 'text-center' : ''}`}
          >
            {words.map((word, wIdx) => {
              const currentDelay = globalWordIdx * 36;
              globalWordIdx += 1;
              const isLast = wIdx === words.length - 1;
              return (
                <Fragment key={`word-${lineIdx}-${wIdx}-${word}`}>
                  <span className="-mb-[0.18em] -mt-[0.1em] inline-block overflow-hidden pb-[0.18em] pt-[0.1em] align-bottom">
                    <span
                      style={{ transitionDelay: `${Math.min(currentDelay, 420)}ms` }}
                      className={`inline-block transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                        isVisible
                          ? 'translate-y-0 skew-x-0 opacity-100'
                          : 'translate-y-full -skew-x-6 opacity-0'
                      }`}
                    >
                      {word}
                    </span>
                  </span>
                  {!isLast && ' '}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

interface SplitWordScrubParagraphProps {
  text: string;
  className?: string;
}

export function SplitWordScrubParagraph({
  text,
  className = '',
}: SplitWordScrubParagraphProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const words = splitWordsForMask(text);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const masks = el.querySelectorAll<HTMLElement>('.buzz-line-mask');
      if (masks.length === 0) return;

      gsap.to(masks, {
        width: '0%',
        duration: 1,
        stagger: 0.45,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 76%',
          end: 'bottom 46%',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [text]);

  return (
    <p
      ref={containerRef}
      data-split-word=""
      className={`font-normal text-black ${className}`}
    >
      {words.map((word, idx) => (
        <Fragment key={`${word}-${idx}`}>
          <span className="buzz-split-word whitespace-nowrap">
            {word}
            <span aria-hidden="true" className="buzz-line-mask" />
          </span>
          {idx < words.length - 1 && ' '}
        </Fragment>
      ))}
    </p>
  );
}

interface BuzzFlameButtonProps {
  label: string;
  onClick?: () => void;
  to?: string;
  className?: string;
}

export function BuzzFlameButton({
  label,
  onClick,
  to,
  className = '',
}: BuzzFlameButtonProps) {
  const sharedClassName = `group/btn relative inline-flex min-h-[58px] cursor-pointer items-center justify-center gap-[18px] overflow-hidden rounded-[21.6px] border border-black bg-black py-[15px] pr-[28px] pl-[26px] text-[16px] font-normal text-white transition-transform duration-300 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00] md:text-[17.5px] ${className}`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-9 z-[1] h-10 w-10 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:scale-[26]"
      />
      <span className="relative z-[2] flex shrink-0 items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="21"
          height="26"
          viewBox="0 0 37 44"
          fill="none"
          aria-hidden="true"
          className="h-[24px] w-[19px] text-[#ff490c] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:scale-125 group-hover/btn:rotate-[10deg]"
        >
          <path
            d="M36.9011 30.2478C37.0651 28.8835 37.0241 27.5045 36.7856 26.1475C36.5284 24.706 36.029 23.4078 35.2984 22.2936L35.2686 22.2458C34.5269 21.1757 33.7219 20.2379 32.8758 19.462C32.0372 18.6934 31.1538 18.0278 30.2519 17.4799C29.3201 16.9172 28.3548 16.4723 27.382 16.1523C26.5024 15.8655 25.6526 15.6338 24.8065 15.461H24.7953C24.5121 15.4058 24.2251 15.358 23.9418 15.3212C23.4461 15.2514 23.1665 14.9866 23.0473 14.8358C22.9094 14.6593 22.764 14.3725 22.8609 13.99C23.0734 13.1516 23.2262 12.3241 23.3194 11.5298C23.4274 10.6178 23.4312 9.67639 23.3343 8.72395C23.2262 7.68324 22.9392 6.67931 22.4807 5.74157C21.9888 4.74131 21.2694 3.84035 20.3414 3.06441C19.3909 2.27009 18.1759 1.65229 16.7297 1.22571L16.6925 1.21468C15.5408 0.894742 14.4413 0.747641 13.4238 0.773383C12.4062 0.802802 11.4446 0.968284 10.5725 1.27719C9.74506 1.5677 8.98099 1.95383 8.29892 2.42454C7.67648 2.85479 7.10622 3.33654 6.57324 3.87712C5.47 5.0355 4.56431 6.44763 3.87851 8.09143C2.61873 11.1731 1.64593 14.2327 0.978774 17.2004C0.710418 18.4728 0.475609 19.8077 0.281797 21.1683C0.0805305 22.5804 -0.0163756 24.0146 0.00226023 25.4231C0.0171689 26.8573 0.16626 28.2694 0.438343 29.619C0.732788 31.0679 1.25086 32.4322 1.9702 33.6568C2.82372 35.1609 4.06114 36.5877 5.65263 37.8969C7.20313 39.1766 9.0108 40.2688 11.0197 41.1514C12.5628 41.828 14.2288 42.3502 15.9843 42.7143C16.5136 42.8246 17.054 42.9165 17.5982 42.9974C19.9836 43.3431 22.4211 43.3026 24.8512 42.8761C25.865 42.729 26.9086 42.4385 27.9522 42.0119C28.8542 41.6625 29.827 41.1477 30.8445 40.4821C31.9105 39.7834 32.9429 38.8383 33.9045 37.6762C34.7245 36.698 35.3991 35.5286 35.9172 34.1974C36.4166 32.914 36.7483 31.5864 36.9086 30.2478H36.9011Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="relative z-[2] text-white transition-colors duration-300 group-hover/btn:text-black">
        {label}
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={sharedClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClassName}>
      {content}
    </button>
  );
}

interface ServiceLifecycleSectionProps {
  titleLine1: string;
  titleLine2: string;
  subheading: string;
  intro: string;
  footerNote: string;
}

export function ServiceLifecycleSection({
  titleLine1,
  titleLine2,
  subheading,
  intro,
  footerNote,
}: ServiceLifecycleSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-[43.2px]">
        <KineticHeading
          as="h2"
          lines={[titleLine1, titleLine2]}
          className="text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-black sm:text-[58px] md:text-[74px] lg:text-[84px]"
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-6 md:mt-12 md:grid-cols-2 md:gap-12">
          <h3 className="text-[22px] font-normal leading-[1.3] text-black md:text-[28px]">
            {subheading}
          </h3>
          <p className="max-w-[580px] text-[16px] font-normal leading-[1.65] text-black/85 md:text-[20px]">
            {intro}
          </p>
        </div>

        {/* 4 White-BG Cards with Pink 3D Illustrations and #EDEDED Active/Hover Fill */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {SERVICE_LIFECYCLE_PHASES.map((phase, idx) => {
            const isActive = activeIdx === idx;
            return (
              <div
                key={phase.number}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setActiveIdx(idx);
                  }
                }}
                className={`group flex cursor-pointer flex-col justify-start rounded-[36px] p-8 transition-colors duration-300 md:rounded-[56px] md:p-9 ${
                  isActive ? 'bg-[#ededed]' : 'bg-transparent hover:bg-[#ededed]'
                }`}
              >
                <div className="mb-8 flex h-[120px] items-center justify-center md:h-[135px]">
                  <img
                    src={phase.iconSrc}
                    alt={phase.title}
                    loading="lazy"
                    className="h-full w-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <h4 className="text-[26px] font-normal leading-[1.2] text-black md:text-[30px]">
                  {phase.title}
                </h4>
                <p className="mt-4 text-[15px] font-normal leading-[1.65] text-black/80 md:text-[16.5px]">
                  {phase.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Centered Editorial Statement */}
        <p className="mx-auto mt-14 max-w-[920px] text-center text-[17px] font-normal leading-[1.65] text-black/85 md:mt-20 md:text-[22px]">
          {footerNote}
        </p>
      </div>
    </section>
  );
}

interface ServiceCaseStudiesBentoProps {
  titleLine1: string;
  titleLine2: string;
  subtitle?: string;
  onCardClick?: () => void;
}

export function ServiceCaseStudiesBento({
  titleLine1,
  titleLine2,
  subtitle,
  onCardClick,
}: ServiceCaseStudiesBentoProps) {
  const [kfc, funnel, qubit] = SERVICE_CASE_STUDIES;

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-[43.2px]">
        <KineticHeading
          as="h2"
          align="center"
          lines={[titleLine1, titleLine2]}
          className="text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-black sm:text-[58px] md:text-[74px] lg:text-[82px]"
        />

        {subtitle && (
          <p className="mx-auto mt-5 max-w-[760px] text-center text-[16px] font-normal leading-[1.65] text-black/80 md:text-[20px]">
            {subtitle}
          </p>
        )}

        <div className="mt-12 space-y-6 md:mt-16">
          {/* Card 1: Full-width KFC Bento */}
          {kfc && (
            <div
              role="button"
              tabIndex={0}
              onClick={onCardClick}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && onCardClick) onCardClick();
              }}
              data-cursor="link"
              style={{ backgroundColor: kfc.backdropColor || '#f41d3e' }}
              className="group relative flex h-[400px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[36px] p-6 transition-transform duration-500 sm:h-[480px] md:h-[580px] md:rounded-[60px] md:p-12"
            >
              <img
                src={kfc.imgSrc}
                alt={kfc.client}
                loading="lazy"
                className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[84%] w-auto max-w-none object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />

              <div className="relative z-10 flex flex-wrap justify-end gap-2">
                {kfc.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/60 px-4 py-1.5 text-xs font-normal text-black backdrop-blur-sm md:text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="relative z-10 max-w-[420px]">
                <h3 className="text-[28px] font-normal leading-[1.15] text-white md:text-[38px]">
                  {kfc.client}
                </h3>
                <p className="mt-2 text-[14px] font-normal leading-[1.5] text-white/95 md:text-[17px]">
                  {kfc.summary}
                </p>
              </div>
            </div>
          )}

          {/* Row 2: 2-Column Funnel CRM & Qubit */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[funnel, qubit].filter(Boolean).map((item) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={onCardClick}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && onCardClick) onCardClick();
                }}
                data-cursor="link"
                style={{ backgroundColor: item.backdropColor || '#f5f5f5' }}
                className="group relative flex h-[400px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[36px] p-6 sm:h-[460px] md:h-[540px] md:rounded-[60px] md:p-10"
              >
                {item.backdropImg && (
                  <img
                    src={item.backdropImg}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                )}

                <div className="relative z-10 flex shrink-0 flex-wrap justify-end gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/75 px-4 py-1.5 text-xs font-normal text-black backdrop-blur-sm md:text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center py-3">
                  <img
                    src={item.imgSrc}
                    alt={item.client}
                    loading="lazy"
                    className="pointer-events-none max-h-full max-w-[84%] object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="relative z-10 max-w-[380px] shrink-0">
                  <h3
                    className={`text-[28px] font-normal leading-[1.15] md:text-[36px] ${
                      item.darkText ? 'text-black' : 'text-white'
                    }`}
                  >
                    {item.client}
                  </h3>
                  <p
                    className={`mt-2 text-[14px] font-normal leading-[1.5] md:text-[17px] ${
                      item.darkText ? 'text-black/80' : 'text-white/90'
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ServiceFaqSectionProps {
  faqs: ServiceFaqItem[];
}

export function ServiceFaqSection({ faqs }: ServiceFaqSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>('');

  const leftColFaqs = faqs.filter((_, idx) => idx % 2 === 0);
  const rightColFaqs = faqs.filter((_, idx) => idx % 2 === 1);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  const renderFaqCard = (faq: ServiceFaqItem) => {
    const isOpen = openFaqId === faq.id;
    return (
      <div
        key={faq.id}
        className="overflow-hidden rounded-[20px] bg-[#f3f3f3] transition-colors duration-200 hover:bg-[#ececec]"
      >
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => toggleFaq(faq.id)}
          className="flex w-full cursor-pointer items-start gap-4 px-5 py-5 text-left md:gap-5 md:px-7 md:py-6"
        >
          <span
            aria-hidden="true"
            className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center text-[#ff490c] transition-transform duration-300 ${
              isOpen ? 'rotate-45' : 'rotate-0'
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M9 1V17M1 9H17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="text-[17px] font-normal leading-[1.4] text-black md:text-[20px]">
            {faq.question}
          </span>
        </button>
        {isOpen && (
          <div className="px-5 pb-6 pl-[54px] md:px-7 md:pb-6 md:pl-[68px]">
            <p className="text-[15px] font-normal leading-[1.65] text-black/75 md:text-[17px]">
              {faq.answer}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-[43.2px]">
        <KineticHeading
          as="h2"
          lines={['If you’re wondering,', 'we’re answering']}
          className="text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-black sm:text-[58px] md:text-[74px]"
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
          <div className="flex flex-col gap-5">{leftColFaqs.map(renderFaqCard)}</div>
          <div className="flex flex-col gap-5">{rightColFaqs.map(renderFaqCard)}</div>
        </div>
      </div>
    </section>
  );
}
