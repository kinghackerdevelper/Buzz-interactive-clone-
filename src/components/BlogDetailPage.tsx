import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  RefreshCw,
  Star,
} from 'lucide-react';
import { BLOG_POSTS } from '../utils/agencyData';
import { APP_ROUTES } from '../utils/routes';
import {
  getBlogDetailContent,
  getRelatedBlogPosts,
  validateSidebarLeadEmail,
} from '../utils/blogDetailsData';

interface BlogDetailPageProps {
  blogId: string;
  onNavigateHome: () => void;
  onBackToBlog: () => void;
  onSelectPost: (postId: string) => void;
  onStartProject: (prefillEmail?: string) => void;
}

export function BlogDetailPage({
  blogId,
  onNavigateHome,
  onBackToBlog,
  onSelectPost,
  onStartProject,
}: BlogDetailPageProps) {
  const detail = useMemo(() => getBlogDetailContent(blogId, BLOG_POSTS), [blogId]);
  const relatedPosts = useMemo(
    () => getRelatedBlogPosts(detail.post.id, BLOG_POSTS, 3),
    [detail.post.id]
  );

  const [heroRevealed, setHeroRevealed] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>(
    detail.sections[0]?.id ?? ''
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [leadEmail, setLeadEmail] = useState('');
  const [leadError, setLeadError] = useState<string | null>(null);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    setHeroRevealed(false);
    setActiveSectionId(detail.sections[0]?.id ?? '');
    setOpenFaqIndex(0);
    setLeadError(null);
    setLeadSubmitted(false);
    const timer = window.setTimeout(() => setHeroRevealed(true), 40);
    return () => window.clearTimeout(timer);
  }, [detail]);

  useEffect(() => {
    if (detail.sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -58% 0px',
        threshold: 0.05,
      }
    );

    for (const sec of detail.sections) {
      const el = sectionRefs.current[sec.id];
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [detail.sections]);

  const handleScrollToSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const target = sectionRefs.current[sectionId];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSidebarLeadSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateSidebarLeadEmail(leadEmail);
    if (!validation.valid) {
      setLeadError(validation.error ?? 'Please enter a valid email address.');
      return;
    }
    setLeadError(null);
    setLeadSubmitted(true);
  };

  return (
    <article className="w-full bg-white text-black">
      {/* Soft Gray Hero Band matching buzzinteractive.co blog details */}
      <header className="w-full bg-[#f4f4f4] py-10 md:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-11">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
            {/* Left Info Column */}
            <div
              className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                heroRevealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] leading-[1.45] text-black/55"
              >
                <Link
                  to={APP_ROUTES.home}
                  className="cursor-pointer transition-colors hover:text-[#ff5c00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
                >
                  Home
                </Link>
                <span aria-hidden="true">&gt;</span>
                <Link
                  to={APP_ROUTES.blog}
                  className="cursor-pointer transition-colors hover:text-[#ff5c00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
                >
                  Blog
                </Link>
                <span aria-hidden="true">&gt;</span>
                <span className="text-black/65">{detail.post.title}</span>
              </nav>

              {/* Title */}
              <h1
                className="mt-5 text-[27px] font-normal leading-[1.28] tracking-[-0.015em] text-black md:text-[31px] xl:text-[34px]"
                style={{ textWrap: 'balance' }}
              >
                {detail.post.title}
              </h1>

              {/* Metadata Row */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-normal text-black/55">
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw className="h-3.5 w-3.5 text-black/45" aria-hidden="true" />
                  <span>{detail.updatedDate}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-black/45" aria-hidden="true" />
                  <span>{detail.readTime}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Eye className="h-3.5 w-3.5 text-black/45" aria-hidden="true" />
                  <span>{detail.views}</span>
                </span>
              </div>

              {/* Author Card */}
              <div className="mt-6 flex items-center gap-3.5">
                <img
                  src={detail.author.avatar}
                  alt={detail.author.name}
                  className="h-11 w-11 shrink-0 rounded-[10px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="text-[14px] font-normal leading-[1.3] text-black">
                    {detail.author.name}
                  </div>
                  <div className="mt-0.5 text-[12px] font-normal leading-[1.35] text-black/55">
                    {detail.author.role}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Featured Visual */}
            <div
              className={`transition-all delay-150 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                heroRevealed ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-[0.98] opacity-0'
              }`}
            >
              <div className="overflow-hidden rounded-[18px] bg-white shadow-[0_18px_50px_rgba(0,0,0,0.06)] md:rounded-[24px]">
                <img
                  src={detail.post.image}
                  alt={detail.post.title}
                  className="aspect-[16/11] w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Split: Sticky TOC + Clutch CTA (Left) | Editorial Rich Body (Right) */}
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-11 md:py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-14 xl:gap-20">
          {/* Left Sticky Sidebar */}
          <aside className="w-full shrink-0 space-y-6 lg:sticky lg:top-[28px] lg:w-[330px] lg:self-start xl:w-[380px]">
            {/* In this article */}
            <nav aria-label="In this article">
              <div className="border-b border-black/10 pb-3 text-[14px] font-medium text-black">
                In this article
              </div>
              <ul className="mt-3.5 flex flex-col gap-2.5">
                {detail.sections.map((section) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => handleScrollToSection(section.id)}
                        className={`cursor-pointer text-left text-[12.5px] leading-[1.45] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00] ${
                          isActive
                            ? 'font-medium text-black'
                            : 'font-normal text-black/45 hover:text-[#ff5c00]'
                        }`}
                      >
                        {section.tocLabel}
                      </button>
                    </li>
                  );
                })}
                <li>
                  <button
                    type="button"
                    onClick={() => handleScrollToSection('blog-faqs')}
                    className={`cursor-pointer text-left text-[12.5px] leading-[1.45] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00] ${
                      activeSectionId === 'blog-faqs'
                        ? 'font-medium text-black'
                        : 'font-normal text-black/45 hover:text-[#ff5c00]'
                    }`}
                  >
                    Frequently Asked Questions
                  </button>
                </li>
              </ul>
            </nav>

            {/* Clutch 4.9 Conversion Lead Card matching live site */}
            <div className="rounded-[22.5px] border border-[#cdcdcd] bg-[#fafafa] p-6 shadow-[0_23px_100px_rgba(0,0,0,0.05)]">
              <div className="inline-flex items-center gap-2 rounded-[8px] border border-black/10 bg-white px-3 py-1.5">
                <img
                  src="/official/images/clutch-badge.svg"
                  alt="Clutch"
                  className="h-[15px] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
                <div className="flex items-center gap-0.5 text-[#f5a623]" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="text-[12px] font-medium text-black/75 tabular-nums">| 4.9</span>
              </div>

              <h2 className="mt-5 text-[19px] font-normal leading-[1.32] text-black">
                Your website should be your 24/7 sales machine.
              </h2>
              <p className="mt-2 text-[13px] leading-[1.45] text-black/70">
                We develop websites designed to convert.
              </p>

              {leadSubmitted ? (
                <div className="mt-5 rounded-[12px] border border-black/15 bg-white p-4">
                  <div className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-black">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#ff5c00]"
                      aria-hidden="true"
                    />
                    <span>
                      Thanks! We’ve noted <strong className="font-medium">{leadEmail}</strong>. Ready to share your project goals?
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartProject(leadEmail)}
                    className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[7.2px] bg-[#d6f70b] px-4 py-2.5 text-[14px] font-medium text-black transition-colors hover:bg-[#c8e906]"
                  >
                    <span>Complete Project Brief</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSidebarLeadSubmit} className="mt-5 space-y-3" noValidate>
                  <div>
                    <label htmlFor="blog-sidebar-work-email" className="sr-only">
                      Enter your work email
                    </label>
                    <input
                      id="blog-sidebar-work-email"
                      type="email"
                      value={leadEmail}
                      onChange={(e) => {
                        setLeadEmail(e.target.value);
                        if (leadError) setLeadError(null);
                      }}
                      placeholder="Enter your work email"
                      className="w-full rounded-[7.2px] border border-black/15 bg-[#f2f2f2] px-3.5 py-2.5 text-[13.5px] text-black placeholder:text-black/40 focus:border-black focus:bg-white focus:outline-none"
                    />
                    {leadError && (
                      <p role="alert" className="mt-1.5 text-[12px] text-[#d93800]">
                        {leadError}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-[7.2px] bg-[#d6f70b] px-4 py-3 text-[15px] font-medium text-black transition-colors duration-200 hover:bg-[#c8e906] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    Start your Project
                  </button>
                </form>
              )}

              <p className="mt-3.5 text-center text-[11.5px] text-black/65">
                Built for companies ready to scale
              </p>
            </div>
          </aside>

          {/* Right Article Body */}
          <div className="min-w-0 flex-1 max-w-[740px] space-y-12">
            {/* Opening Editorial Copy */}
            <div className="space-y-4 text-[16.2px] leading-[1.6] text-black/70">
              {detail.introParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Structured Article Sections */}
            {detail.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                ref={(el) => {
                  sectionRefs.current[section.id] = el;
                }}
                className="scroll-mt-8 space-y-5"
              >
                <h2 className="text-[22px] font-normal leading-[1.3] tracking-[-0.01em] text-black md:text-[26px]">
                  {section.heading}
                </h2>

                {section.lead && (
                  <p className="text-[16.2px] leading-[1.6] text-black/75">{section.lead}</p>
                )}

                {section.paragraphs?.map((p, idx) => (
                  <p key={idx} className="text-[16.2px] leading-[1.6] text-black/70">
                    {p}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-3 pl-5 text-[16px] leading-[1.6] text-black/70 list-disc marker:text-[#ff5c00]">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>
                        {bullet.lead && (
                          <strong className="font-medium text-black">{bullet.lead}: </strong>
                        )}
                        <span>{bullet.text}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Sky-tinted Quick Reference Cards matching live site */}
                {section.calloutCards && section.calloutCards.length > 0 && (
                  <div className="space-y-4 pt-1">
                    {section.calloutCards.map((card, idx) => (
                      <div
                        key={idx}
                        className="rounded-[14px] border border-[#d6e4f2] bg-[#edf4fb] p-5 md:p-6"
                      >
                        <h3 className="text-[18px] font-normal leading-[1.35] text-black">
                          {card.title}
                        </h3>
                        <div className="mt-2.5 space-y-2 text-[14.5px] leading-[1.58] text-black/70">
                          {card.paragraphs.map((line, lineIdx) => (
                            <p key={lineIdx}>{line}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Visual Payment Journey Pipeline matching live guide */}
                {section.journeyFlow && (
                  <div className="rounded-[16px] border border-black/10 bg-[#f8f9fb] p-5 md:p-6">
                    <div className="text-[16px] font-medium text-black">
                      {section.journeyFlow.title}
                    </div>
                    <p className="mt-1 text-[14px] text-black/65">
                      {section.journeyFlow.subtitle}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-5">
                      {section.journeyFlow.steps.map((step, sIdx) => (
                        <div
                          key={step.label}
                          className="relative rounded-[12px] border border-black/10 bg-white p-3.5"
                        >
                          <div className="text-[11px] font-medium text-[#ff5c00] tabular-nums">
                            0{sIdx + 1}
                          </div>
                          <div className="mt-1 text-[13.5px] font-medium text-black">
                            {step.label}
                          </div>
                          <div className="mt-1 text-[12px] leading-[1.4] text-black/60">
                            {step.detail}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {section.journeyFlow.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-[12px] border border-black/10 bg-white p-4"
                        >
                          <div className="text-[12px] text-black/55">{m.label}</div>
                          <div className="mt-1 text-[20px] font-medium text-black tabular-nums">
                            {m.value}
                          </div>
                          <div className="mt-1 text-[12.5px] text-black/65">{m.note}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Definition Glossary Grid */}
                {section.termCards && section.termCards.length > 0 && (
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {section.termCards.map((item) => (
                      <div
                        key={item.term}
                        className="rounded-[12px] border border-black/10 bg-[#fafafa] p-4"
                      >
                        <div className="text-[15px] font-medium text-black">{item.term}</div>
                        <p className="mt-1.5 text-[14px] leading-[1.55] text-black/68">
                          {item.definition}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Ranked Gateway / Tool Cards */}
                {section.rankedItems && section.rankedItems.length > 0 && (
                  <div className="space-y-5">
                    {section.rankedItems.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-[16px] border border-black/12 bg-white p-5 md:p-6"
                      >
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="text-[19px] font-medium text-[#ff5c00] tabular-nums">
                            {item.rank}.
                          </span>
                          <h3 className="text-[20px] font-medium text-black">{item.name}</h3>
                        </div>
                        <p className="mt-1 text-[14.5px] text-black/65">{item.tagline}</p>

                        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {item.specs.map((spec) => (
                            <div
                              key={spec.label}
                              className="rounded-[10px] bg-[#f7f7f7] px-3.5 py-2.5"
                            >
                              <div className="text-[11.5px] text-black/50">{spec.label}</div>
                              <div className="mt-0.5 text-[13.5px] font-normal text-black">
                                {spec.value}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 rounded-[12px] bg-[#edf4fb] p-4 text-[14px] leading-[1.55] text-black/75">
                          <div className="font-medium text-black">
                            Buzz Interactive Integration Insight
                          </div>
                          <p className="mt-1">{item.insight}</p>
                          <div className="mt-2 text-[13px] font-medium text-black">
                            Best For: <span className="font-normal">{item.bestFor}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Documentation / Spec Table */}
                {section.comparisonTable && (
                  <div className="space-y-2.5">
                    <div className="overflow-x-auto rounded-[14px] border border-black/12">
                      <table className="w-full min-w-[540px] border-collapse text-left text-[14px]">
                        <thead>
                          <tr className="border-b border-black/10 bg-[#f6f6f6]">
                            {section.comparisonTable.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 py-3 font-medium text-black"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/8">
                          {section.comparisonTable.rows.map((row, rowIdx) => (
                            <tr key={rowIdx} className="bg-white">
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={cellIdx}
                                  className={`px-4 py-3 tabular-nums ${
                                    cellIdx === 0
                                      ? 'font-medium text-black'
                                      : 'text-black/70'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {section.comparisonTable.note && (
                      <p className="text-[13px] text-black/55">
                        {section.comparisonTable.note}
                      </p>
                    )}
                  </div>
                )}

                {/* Highlight Mistakes / Note Callout */}
                {section.infoBanner && (
                  <div className="rounded-[14px] border border-[#ff5c00]/25 bg-[#fff7f3] p-5">
                    <div className="text-[15.5px] font-medium text-black">
                      {section.infoBanner.title}
                    </div>
                    <ul className="mt-2.5 space-y-1.5 pl-4 text-[14px] leading-[1.55] text-black/75 list-disc marker:text-[#ff5c00]">
                      {section.infoBanner.items.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            ))}

            {/* Frequently Asked Questions Accordion */}
            <section
              id="blog-faqs"
              ref={(el) => {
                sectionRefs.current['blog-faqs'] = el;
              }}
              className="scroll-mt-8 space-y-4 pt-2"
            >
              <h2 className="text-[22px] font-normal leading-[1.3] tracking-[-0.01em] text-black md:text-[26px]">
                Frequently Asked Questions
              </h2>

              <div className="divide-y divide-black/10 rounded-[16px] border border-black/10 bg-white">
                {detail.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question} className="px-5 py-4 md:px-6">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-[16px] font-normal text-black transition-colors hover:text-[#ff5c00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-black/55 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-[#ff5c00]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-[15px] leading-[1.6] text-black/68">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Bottom Line & Important Note */}
            <section className="space-y-4 border-t border-black/10 pt-8">
              <h2 className="text-[22px] font-normal leading-[1.3] text-black md:text-[26px]">
                {detail.bottomLine.heading}
              </h2>
              {detail.bottomLine.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[16.2px] leading-[1.6] text-black/70">
                  {p}
                </p>
              ))}
              {detail.bottomLine.importantNote && (
                <div className="mt-4 rounded-[14px] border border-black/10 bg-[#f6f6f6] p-5 text-[14px] leading-[1.55] text-black/70">
                  <strong className="font-medium text-black">Important Note: </strong>
                  {detail.bottomLine.importantNote}
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Related Reading Strip */}
        <section
          aria-label="Related articles"
          className="mt-16 border-t border-black/10 pt-12 md:mt-20 md:pt-14"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-[24px] font-normal text-black md:text-[30px]">
              Related Reading
            </h2>
            <Link
              to={APP_ROUTES.blog}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/20 px-4 py-2 text-[14px] font-normal text-black transition-colors duration-200 hover:border-black hover:bg-black hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Articles</span>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <Link
                key={item.id}
                to={APP_ROUTES.blogDetail(item.id)}
                data-related-card={item.id}
                className="group flex cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5c00]"
              >
                <div className="aspect-[442/252] w-full overflow-hidden rounded-[20px] bg-[#f7f7f7]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="buzz-blog-thumb h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="pt-3.5">
                  <div className="text-[13px] text-black/45">{item.date}</div>
                  <h3 className="mt-1.5 line-clamp-2 text-[18px] font-normal leading-[1.35] text-black transition-colors duration-200 group-hover:text-[#ff5c00]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
