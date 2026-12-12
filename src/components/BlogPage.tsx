import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BLOG_POSTS,
  BLOG_TABS,
  computeBlogCardRevealDelay,
  computeTitleStaggerDelay,
  filterBlogPosts,
  splitWordsForMask,
  type BlogPostItem,
  type BlogTab,
} from '../utils/agencyData';
import { APP_ROUTES } from '../utils/routes';
import { useSectionTitleObserver } from '../hooks/useSectionTitleObserver';

interface BlogPageProps {
  onStartProject?: () => void;
  onSelectPost?: (postId: string) => void;
}

const HERO_LINE_1_WORDS = splitWordsForMask('Your Source');
const HERO_LINE_2_WORDS = splitWordsForMask('For All Things Digital');

interface BlogCardProps {
  post: BlogPostItem;
  index: number;
  onSelectPost?: (postId: string) => void;
}

function BlogCard({ post, index, onSelectPost }: BlogCardProps) {
  const { titleRef: cardRef, isVisible } = useSectionTitleObserver<HTMLAnchorElement>({
    threshold: 0.08,
    rootMargin: '0px 0px -24px 0px',
  });

  const revealDelayMs = computeBlogCardRevealDelay(index, 120, 75, 3);

  return (
    <Link
      ref={cardRef}
      to={APP_ROUTES.blogDetail(post.id)}
      onClick={() => onSelectPost?.(post.id)}
      data-blog-card={post.id}
      data-card-revealed={isVisible}
      data-cursor="link"
      aria-label={`Read ${post.title}`}
      style={{ transitionDelay: `${revealDelayMs}ms` }}
      className={`group flex flex-col text-left transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5c00] ${
        isVisible
          ? 'translate-y-0 scale-100 opacity-100'
          : 'translate-y-4 scale-[0.75] opacity-0'
      }`}
    >
      {/* Thumbnail (441.6 x 252.1 aspect ratio ~ 1.75:1, rounded-[30px]) matching live 1.25x outExpo hover */}
      <div className="aspect-[442/252] w-full overflow-hidden rounded-[22px] bg-[#f7f7f7] md:rounded-[30px]">
        <img
          src={post.image}
          alt={post.title}
          loading="eager"
          className="buzz-blog-thumb h-full w-full object-fill will-change-transform"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Content */}
      <div className="pt-[16px]">
        <div className="flex items-center gap-[9px]">
          <span
            aria-hidden="true"
            className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#ff490c] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-125"
          />
          <time className="text-[14px] font-normal leading-[1.3] text-black/25 transition-colors duration-300 group-hover:text-black/45">
            {post.date}
          </time>
        </div>

        <h2 className="mt-[8px] line-clamp-2 text-[22px] font-normal leading-[1.3] tracking-normal text-black transition-colors duration-300 ease-out group-hover:text-[#ff490c] md:text-[26px] xl:text-[28.8px]">
          {post.title}
        </h2>

        <p className="mt-[10px] line-clamp-2 text-[16px] font-normal leading-[1.55] text-[#8e8e8e] md:text-[18px] xl:text-[19.44px]">
          {post.excerpt}
        </p>
      </div>
    </Link>
  );
}

export function BlogPage({ onSelectPost }: BlogPageProps) {
  const [activeTab, setActiveTab] = useState<BlogTab>('All');
  const { titleRef: heroTitleRef, isVisible: heroRevealed } =
    useSectionTitleObserver<HTMLHeadingElement>({ threshold: 0.05, rootMargin: '0px' });

  const filteredPosts = filterBlogPosts(BLOG_POSTS, activeTab);

  return (
    <section className="w-full bg-white pb-16 md:pb-24">
      <div className="mx-auto max-w-[1440px] px-5 pt-8 md:px-11 md:pt-12">
        {/* Hero Headline matching live "Your Source / For All Things Digital" skew-up reveal */}
        <h1
          ref={heroTitleRef}
          data-title-revealed={heroRevealed}
          className="text-[clamp(2.3rem,7.75vw,6.2rem)] font-normal leading-[1.2] tracking-normal text-black xl:text-[111.6px]"
        >
          <span className="block">
            {HERO_LINE_1_WORDS.map((word, idx) => (
              <span
                key={`blog-l1-${word}-${idx}`}
                className="mr-[0.24em] -mb-[0.4em] -mt-[0.2em] inline-block overflow-hidden pb-[0.3em] pt-[0.2em] align-bottom"
              >
                <span
                  style={{ transitionDelay: `${computeTitleStaggerDelay(idx, 30)}ms` }}
                  className={`inline-block transition-all duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                    heroRevealed
                      ? 'translate-y-0 skew-x-0 opacity-100'
                      : 'translate-y-full -skew-x-6 opacity-0'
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
                key={`blog-l2-${word}-${idx}`}
                className="mr-[0.24em] -mb-[0.4em] -mt-[0.2em] inline-block overflow-hidden pb-[0.3em] pt-[0.2em] align-bottom"
              >
                <span
                  style={{
                    transitionDelay: `${computeTitleStaggerDelay(
                      idx + HERO_LINE_1_WORDS.length,
                      30
                    )}ms`,
                  }}
                  className={`inline-block transition-all duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                    heroRevealed
                      ? 'translate-y-0 skew-x-0 opacity-100'
                      : 'translate-y-full -skew-x-6 opacity-0'
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
          </span>
        </h1>

        {/* Left-aligned Category Filter Pills matching live Blog layout with fill sweep */}
        <div
          role="tablist"
          aria-label="Blog categories"
          className={`mt-10 mb-9 flex flex-wrap items-center justify-start gap-[10px] transition-all duration-700 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] md:mt-14 md:mb-10 ${
            heroRevealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          {BLOG_TABS.map((tab) => {
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab)}
                className="buzz-blog-tab cursor-pointer whitespace-nowrap shrink-0 rounded-full border border-black bg-transparent px-[14.4px] py-[7.2px] text-[14.4px] font-normal leading-[1.2] text-black active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 3-Column Blog Grid */}
        <div
          key={activeTab}
          role="tabpanel"
          aria-label={activeTab}
          className="grid grid-cols-1 gap-x-[14.4px] gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-[72px]"
        >
          {filteredPosts.map((post, idx) => (
            <BlogCard
              key={`${activeTab}-${post.id}`}
              post={post}
              index={idx}
              onSelectPost={onSelectPost}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
