import { useState } from 'react';
import {
  CASE_STUDY_ITEMS,
  CASE_STUDY_TABS,
  computeTitleStaggerDelay,
  filterCaseStudies,
  splitWordsForMask,
  type CaseStudyItem,
  type CaseStudyTab,
} from '../utils/agencyData';
import { useSectionTitleObserver } from '../hooks/useSectionTitleObserver';

interface WorkPageProps {
  onStartProject?: () => void;
}

const HERO_LINE_1_WORDS = splitWordsForMask('We’re Moving');
const HERO_LINE_2_WORDS = splitWordsForMask('Brands To Action');

interface CaseStudyCardProps {
  item: CaseStudyItem;
  index: number;
}

function CaseStudyCard({ item, index }: CaseStudyCardProps) {
  const { titleRef: cardRef, isVisible } = useSectionTitleObserver<HTMLAnchorElement>({
    threshold: 0.08,
    rootMargin: '0px 0px -24px 0px',
  });

  const isRightCol = index % 2 === 1;
  const textColorClass = item.textTheme === 'dark' ? 'text-black' : 'text-white';
  const hasExternalUrl = Boolean(item.liveUrl);

  return (
    <a
      ref={cardRef}
      href={item.liveUrl ?? '#'}
      target={hasExternalUrl ? '_blank' : undefined}
      rel={hasExternalUrl ? 'noopener noreferrer' : undefined}
      onClick={!hasExternalUrl ? (e) => e.preventDefault() : undefined}
      data-case-study-card={item.id}
      data-cursor="link"
      aria-label={hasExternalUrl ? `Open ${item.title} in a new tab` : item.title}
      style={{ transitionDelay: `${isRightCol ? 90 : 0}ms` }}
      className={`group relative block aspect-[89/99] w-full cursor-pointer overflow-hidden rounded-[28px] text-left transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5c00] md:rounded-[44px] lg:rounded-[60px] ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      <img
        src={item.image}
        alt={item.title}
        loading="eager"
        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        referrerPolicy="no-referrer"
      />

      {/* Top-right category pills matching live portfolio */}
      <div className="pointer-events-none absolute right-5 top-5 z-10 flex flex-wrap justify-end gap-2 md:right-8 md:top-8">
        {item.badges.map((badge) => (
          <span
            key={badge}
            className="rounded-full bg-white/50 px-[13px] py-[6.5px] text-[11.5px] font-normal leading-none text-[#2e2e2e]"
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Bottom-left title & subtitle matching exact typography & contrast */}
      <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-10 md:bottom-9 md:left-9 md:right-9">
        <h2
          className={`text-[24px] font-normal leading-[1.3] tracking-normal md:text-[28px] lg:text-[32.4px] ${textColorClass}`}
        >
          {item.title}
        </h2>
        <p
          className={`mt-0.5 text-[15px] font-normal leading-[1.45] md:text-[18px] lg:text-[21.6px] ${textColorClass}`}
        >
          {item.subtitle}
        </p>
      </div>
    </a>
  );
}

export function WorkPage(_props: WorkPageProps) {
  const [activeTab, setActiveTab] = useState<CaseStudyTab>('All');
  const { titleRef: heroTitleRef, isVisible: heroRevealed } =
    useSectionTitleObserver<HTMLHeadingElement>({ threshold: 0.05, rootMargin: '0px' });

  const filteredItems = filterCaseStudies(CASE_STUDY_ITEMS, activeTab);

  return (
    <section className="w-full bg-white pb-12 md:pb-16">
      <div className="mx-auto max-w-[1440px] px-5 pt-8 md:px-11 md:pt-12">
        {/* Hero Headline matching live "We're Moving / Brands To Action" */}
        <h1
          ref={heroTitleRef}
          data-title-revealed={heroRevealed}
          className="text-[clamp(2.4rem,7.75vw,6.975rem)] font-normal leading-[1.2] tracking-normal text-black"
        >
          <span className="block">
            {HERO_LINE_1_WORDS.map((word, idx) => (
              <span
                key={`l1-${word}-${idx}`}
                className="mr-[0.24em] -mb-[0.14em] -mt-[0.04em] inline-block overflow-hidden pb-[0.14em] pt-[0.04em] align-bottom"
              >
                <span
                  style={{ transitionDelay: `${computeTitleStaggerDelay(idx, 60)}ms` }}
                  className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                    heroRevealed ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
          </span>
          <span className="block">
            {HERO_LINE_2_WORDS.map((word, idx) => (
              <span
                key={`l2-${word}-${idx}`}
                className="mr-[0.24em] -mb-[0.14em] -mt-[0.04em] inline-block overflow-hidden pb-[0.14em] pt-[0.04em] align-bottom"
              >
                <span
                  style={{
                    transitionDelay: `${computeTitleStaggerDelay(
                      idx + HERO_LINE_1_WORDS.length,
                      60
                    )}ms`,
                  }}
                  className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                    heroRevealed ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
          </span>
        </h1>

        {/* Right-aligned filter pills */}
        <div className="mt-6 mb-8 flex flex-col gap-4 md:mt-7 md:mb-11 md:flex-row md:items-center md:justify-end">
          <div
            role="tablist"
            aria-label="Case study categories"
            className="flex flex-wrap items-center justify-start gap-[11.5px] md:justify-end"
          >
            {CASE_STUDY_TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={`cursor-pointer rounded-full border border-black px-[14.4px] py-[7.2px] text-[14.4px] font-normal leading-[1.2] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00] ${
                    isSelected
                      ? 'bg-black text-white'
                      : 'bg-transparent text-black hover:bg-black/5'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Case Study Card Grid */}
        <div
          role="tabpanel"
          aria-label={activeTab}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-[14.4px]"
        >
          {filteredItems.map((item, idx) => (
            <CaseStudyCard
              key={`${activeTab}-${item.id}`}
              item={item}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
