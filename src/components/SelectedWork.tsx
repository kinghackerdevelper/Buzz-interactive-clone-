import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X } from 'lucide-react';
import {
  WORK_PROJECTS,
  computeHoverChipDelay,
  computeProjectCardRevealDelay,
  computeTitleStaggerDelay,
  splitWordsForMask,
  type WorkProject,
} from '../utils/agencyData';
import { useSectionTitleObserver } from '../hooks/useSectionTitleObserver';

gsap.registerPlugin(ScrollTrigger);

const SELECTED_WORK_WORDS = splitWordsForMask('Selected Work');

interface WorkCardProps {
  project: WorkProject;
  cardIndex: number;
  onSelect: (project: WorkProject) => void;
  className?: string;
}

function WorkCard({ project, cardIndex, onSelect, className = '' }: WorkCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const { titleRef: revealRef, isVisible: cardRevealed } =
    useSectionTitleObserver<HTMLButtonElement>({
      threshold: 0.14,
      rootMargin: '0px 0px -36px 0px',
    });

  // Mobile/tablet (<= 1024px) auto-plays work videos smoothly on scroll via IntersectionObserver
  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    const isMobileOrTablet = () => window.innerWidth <= 1024;
    if (!isMobileOrTablet()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!isMobileOrTablet()) return;
          if (entry.isIntersecting) {
            setPlaying(true);
            video.play().catch(() => {});
          } else {
            setPlaying(false);
            video.pause();
            window.setTimeout(() => {
              if (videoRef.current && videoRef.current.paused) {
                videoRef.current.currentTime = 0;
              }
            }, 300);
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = () => {
    if (window.innerWidth <= 1024) return;
    setPlaying(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth <= 1024) return;
    setPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      window.setTimeout(() => {
        if (videoRef.current && videoRef.current.paused) {
          videoRef.current.currentTime = 0;
        }
      }, 250);
    }
  };

  const handleFocus = () => {
    setPlaying(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleBlur = () => {
    setPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const revealDelayMs = computeProjectCardRevealDelay(cardIndex);

  return (
    <button
      ref={(node) => {
        cardRef.current = node;
        revealRef.current = node;
      }}
      type="button"
      data-work-card
      data-card-revealed={cardRevealed}
      data-hover-active={playing}
      data-cursor="link"
      onClick={() => onSelect(project)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      aria-label={`Open case study for ${project.title}`}
      style={{ transitionDelay: `${revealDelayMs}ms` }}
      className={`work-card-reveal group relative block w-full cursor-pointer overflow-hidden rounded-[32px] bg-black text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5c00] md:rounded-[48px] ${className}`}
    >
      {/* Scroll-Scrubbed Parallax Media Container */}
      <div
        data-work-parallax
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        {/* Official Hover / Scroll MP4 Video */}
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full scale-[1.03] object-cover transition-transform duration-700 ease-out group-hover:scale-100"
        >
          <source src={project.video} type="video/mp4" />
        </video>

        {/* Official Poster with Circular Clip-Path Peel */}
        <img
          src={project.poster}
          alt={project.title}
          data-revealed={playing}
          className="work-poster-clip relative z-[1] h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Hover Contrast Overlay */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[2] transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          playing ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
        } ${
          project.lightTitle
            ? 'bg-gradient-to-t from-white/80 via-white/10 to-black/25'
            : 'bg-gradient-to-t from-black/75 via-black/15 to-black/30'
        }`}
      />

      {/* Hover-Revealed Top Chips & Bottom Project Name */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-5 md:p-8">
        <div
          data-work-tags
          className="flex flex-wrap items-center gap-2"
        >
          {project.tags.map((tag, chipIdx) => (
            <span
              key={tag}
              style={{
                transitionDelay: `${computeHoverChipDelay(chipIdx, playing, 70)}ms`,
              }}
              className={`rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-normal text-black shadow-sm ring-1 ring-black/5 backdrop-blur-xs transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:text-sm ${
                playing
                  ? 'translate-y-0 scale-100 opacity-100'
                  : '-translate-y-3 scale-95 opacity-0 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-end justify-between gap-4">
          <span className="block overflow-hidden py-0.5">
            <span
              data-work-title
              style={{
                transitionDelay: playing ? '110ms' : '0ms',
              }}
              className={`inline-block text-xl font-normal tracking-tight transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:text-[1.625rem] ${
                playing
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'
              } ${project.lightTitle ? 'text-black' : 'text-white'}`}
            >
              {project.title}
            </span>
          </span>
          <span
            style={{
              transitionDelay: playing ? '150ms' : '0ms',
            }}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/95 shadow-md transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
              playing
                ? 'scale-100 opacity-100'
                : 'scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100'
            }`}
          >
            <img
              src="/official/images/hero-play-badge.svg"
              alt=""
              aria-hidden="true"
              className="h-6 w-6 object-contain"
              referrerPolicy="no-referrer"
            />
          </span>
        </div>
      </div>
    </button>
  );
}

interface SelectedWorkProps {
  hideHeading?: boolean;
}

export function SelectedWork({ hideHeading = false }: SelectedWorkProps) {
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { titleRef: headingRef, isVisible: isTitleVisible } =
    useSectionTitleObserver<HTMLHeadingElement>();

  // Continuous Scroll-Scrubbed Parallax & Scale Depth on every Project Card media frame
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll<HTMLElement>('[data-work-card]');
      cards.forEach((card) => {
        const media = card.querySelector<HTMLElement>('[data-work-parallax]');
        if (!media) return;

        gsap.fromTo(
          media,
          { scale: 1.09, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const [closeKnit, samad, dynamite, aams, vista] = WORK_PROJECTS;

  return (
    <section id="work" ref={sectionRef} className="w-full bg-white py-12 md:py-20">
      <div className="mx-auto max-w-[1440px] px-5 md:px-11">
        {!hideHeading && (
          <div className="mb-10 md:mb-14">
            <h2
              ref={headingRef}
              data-title-revealed={isTitleVisible}
              className="text-[clamp(2.4rem,5vw,4.5rem)] font-normal leading-[1.15] tracking-[-0.02em] text-black"
            >
              {SELECTED_WORK_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className="mr-[0.24em] -mb-[0.16em] -mt-[0.04em] inline-block overflow-hidden pb-[0.16em] pt-[0.04em] align-bottom"
                >
                  <span
                    data-skew-word
                    style={{ transitionDelay: `${computeTitleStaggerDelay(idx, 60)}ms` }}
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
        )}

        <div className="flex flex-col gap-5 md:gap-6">
          {/* Row 1: 65% / 35% split */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            <WorkCard
              project={closeKnit}
              cardIndex={0}
              onSelect={setSelectedProject}
              className="aspect-[16/11] lg:col-span-8 lg:aspect-auto lg:h-[520px]"
            />
            <WorkCard
              project={samad}
              cardIndex={1}
              onSelect={setSelectedProject}
              className="aspect-[4/3] lg:col-span-4 lg:aspect-auto lg:h-[520px]"
            />
          </div>

          {/* Row 2: 100% full width */}
          <WorkCard
            project={dynamite}
            cardIndex={2}
            onSelect={setSelectedProject}
            className="aspect-[16/9] lg:h-[560px]"
          />

          {/* Row 3: 50% / 50% split */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            <WorkCard
              project={aams}
              cardIndex={3}
              onSelect={setSelectedProject}
              className="aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:h-[500px]"
            />
            <WorkCard
              project={vista}
              cardIndex={4}
              onSelect={setSelectedProject}
              className="aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:h-[500px]"
            />
          </div>
        </div>
      </div>

      {/* Case Study Spotlight Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-[28px] bg-white text-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4 md:px-8">
              <div>
                <h3 id="case-study-modal-title" className="text-xl font-medium md:text-2xl">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-xs text-black/60 md:text-sm">
                  {selectedProject.tags.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close case study preview"
                onClick={() => setSelectedProject(null)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/15 text-black transition-colors hover:bg-black hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <video
                key={selectedProject.id}
                src={selectedProject.video}
                poster={selectedProject.poster}
                controls
                autoPlay
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div className="max-w-xl space-y-3">
                <p className="text-sm leading-relaxed text-black/80 md:text-base">
                  {selectedProject.summary}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-black/60">
                  {selectedProject.deliverables.map((del) => (
                    <span key={del}>· {del}</span>
                  ))}
                </div>
              </div>

              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#ff5c00] px-6 py-3.5 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.02]"
              >
                <span>Open Live Showcase</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
