import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HERO_SPECIALTIES,
  computeHeroTilt,
  computeTitleStaggerDelay,
  splitWordsForMask,
} from '../utils/agencyData';
import { useSectionTitleObserver } from '../hooks/useSectionTitleObserver';
import { LottiePlayer } from './LottiePlayer';

gsap.registerPlugin(ScrollTrigger);

const HERO_LEAD_WORDS = splitWordsForMask('Leading Full-Service');
const TICKER_STEP_EM = 1.42;

export function HeroSection() {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [skipTransition, setSkipTransition] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stickyTrackRef = useRef<HTMLDivElement | null>(null);
  const videoWrapperRef = useRef<HTMLDivElement | null>(null);
  const { titleRef: headingRef, isVisible: isTitleVisible } =
    useSectionTitleObserver<HTMLHeadingElement>({ threshold: 0.05 });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % (HERO_SPECIALTIES.length + 1));
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  // Seamless loop reset when reaching duplicate last item
  useEffect(() => {
    if (tickerIndex === HERO_SPECIALTIES.length) {
      const timeout = window.setTimeout(() => {
        setSkipTransition(true);
        setTickerIndex(0);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            setSkipTransition(false);
          });
        });
      }, 780);
      return () => window.clearTimeout(timeout);
    }
  }, [tickerIndex]);

  // Harden showreel MP4 playback against React muted-attribute hydration quirks & strict autoplay policies
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute('muted', '');
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const attemptPlay = () => {
      if (!video) return;
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise
            .then(() => {
              setIsPlaying(true);
            })
            .catch(() => {
              setIsPlaying(false);
            });
        }
      }
    };

    attemptPlay();

    const handleFirstGesture = () => {
      if (video.paused) {
        attemptPlay();
      }
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  useEffect(() => {
    const track = stickyTrackRef.current;
    const wrapper = videoWrapperRef.current;
    if (!track || !wrapper) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      gsap.set(wrapper, {
        width: '100vw',
        height: '100vh',
        xPercent: -50,
        yPercent: -50,
        borderRadius: '0px',
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapper,
        {
          width: window.innerWidth >= 768 ? '62%' : '88%',
          height: window.innerWidth >= 768 ? '88vh' : '68vh',
          xPercent: -50,
          yPercent: -50,
          borderRadius: '24px',
          clipPath: 'polygon(20% 1%, 88% 40%, 99% 99%, 0% 74%)',
        },
        {
          width: '100vw',
          height: '100vh',
          xPercent: -50,
          yPercent: -50,
          borderRadius: '0px',
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top 65%',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );

      // Official hero-video-rotate mouse-driven 3D perspective tilt on fine-pointer desktop
      if (window.matchMedia('(pointer: fine)').matches) {
        const quickRotateX = gsap.quickTo(wrapper, 'rotationX', {
          duration: 0.6,
          ease: 'power2.out',
        });
        const quickRotateY = gsap.quickTo(wrapper, 'rotationY', {
          duration: 0.6,
          ease: 'power2.out',
        });

        const handleMouseMove = (e: MouseEvent) => {
          const rect = track.getBoundingClientRect();
          // Dampen tilt once fully expanded to fullscreen
          const expandedRatio = Math.min(
            1,
            Math.max(0, -rect.top / Math.max(rect.height * 0.4, 1))
          );
          const maxAngle = 8 * (1 - expandedRatio * 0.75);
          const { rotateX, rotateY } = computeHeroTilt(
            e.clientX,
            e.clientY,
            window.innerWidth,
            window.innerHeight,
            maxAngle
          );
          quickRotateX(rotateX);
          quickRotateY(rotateY);
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMouseMove);
      }
    }, stickyTrackRef);

    return () => ctx.revert();
  }, []);

  const handleToggleAudio = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (videoRef.current.paused || !nextMuted) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const tickerItems = [...HERO_SPECIALTIES, HERO_SPECIALTIES[0]];

  return (
    <section id="top" className="relative bg-white pt-6 md:pt-12">
      <div className="mx-auto max-w-[1440px] px-5 md:px-11">
        <h1
          ref={headingRef}
          data-title-revealed={isTitleVisible}
          className="max-w-6xl text-balance text-[clamp(2.85rem,8.6vw,7.4rem)] font-normal leading-[1.08] tracking-[-0.03em] text-black"
        >
          <span className="block">
            {HERO_LEAD_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="mr-[0.22em] -mb-[0.2em] -mt-[0.06em] inline-block overflow-hidden pb-[0.2em] pt-[0.06em] align-bottom"
              >
                <span
                  data-skew-word
                  style={{ transitionDelay: `${computeTitleStaggerDelay(idx, 55)}ms` }}
                  className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                    isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-7 opacity-0'
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
          </span>
          <span className="sr-only">Digital Agency</span>
        </h1>

        {/* Animated Specialty Ticker with lightweight IntersectionObserver reveal */}
        <div
          aria-hidden="true"
          style={{ transitionDelay: '120ms' }}
          className={`relative -mt-[0.08em] h-[1.42em] overflow-hidden text-[clamp(2.85rem,8.6vw,7.4rem)] font-normal leading-[1.42] tracking-[-0.03em] text-black transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div
            className="flex flex-col will-change-transform"
            style={{
              transform: `translate3d(0, -${tickerIndex * TICKER_STEP_EM}em, 0)`,
              transition: skipTransition
                ? 'none'
                : 'transform 750ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {tickerItems.map((label, idx) => (
              <div
                key={`${label}-${idx}`}
                className="flex h-[1.42em] shrink-0 items-center overflow-hidden whitespace-nowrap leading-[1.42]"
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll-Expanding Polygonal Showreel Video */}
      <div id="showreel" ref={stickyTrackRef} className="relative mt-6 h-[135vh] md:mt-8 md:h-[165vh]">
        <div
          className="sticky top-0 flex h-screen w-full items-center justify-center overflow-visible px-0"
          style={{ perspective: '1200px' }}
        >
          <div
            ref={videoWrapperRef}
            onClick={() => {
              if (videoRef.current?.paused) {
                videoRef.current.play().catch(() => {});
              }
            }}
            className="absolute left-1/2 top-1/2 h-[68vh] w-[62%] overflow-hidden bg-black will-change-transform md:h-[88vh] rounded-[24px]"
            style={{
              clipPath: 'polygon(20% 1%, 88% 40%, 99% 99%, 0% 74%)',
            }}
          >
            <video
              ref={videoRef}
              id="heroVideo"
              autoPlay
              muted={isMuted}
              loop
              playsInline
              preload="auto"
              poster="/official/images/hero-poster.avif"
              onLoadedMetadata={(e) => {
                const el = e.currentTarget;
                el.defaultMuted = true;
                el.muted = isMuted;
                if (el.paused) {
                  el.play().catch(() => {});
                }
              }}
              onCanPlay={(e) => {
                const el = e.currentTarget;
                if (el.paused) {
                  el.play().catch(() => {});
                }
              }}
              onPlaying={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="h-full w-full object-cover"
            >
              <source src="/official/videos/hero-showreel.mp4" type="video/mp4" />
            </video>

            {/* Fallback Play Trigger when Browser Autoplay Policy Holds Playback */}
            {!isPlaying && (
              <button
                type="button"
                aria-label="Play hero showreel video"
                onClick={(e) => {
                  e.stopPropagation();
                  videoRef.current?.play().catch(() => {});
                }}
                className="absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#ff5c00] text-white shadow-xl transition-transform duration-200 hover:scale-105"
              >
                <img
                  src="/official/images/hero-play-badge.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-7 brightness-0 invert"
                  referrerPolicy="no-referrer"
                />
              </button>
            )}

            {/* Official Lottie Audio Bars + Mute Overlay Toggle */}
            <button
              id="audioToggleBtn"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleToggleAudio();
              }}
              aria-label={isMuted ? 'Unmute showreel video' : 'Mute showreel video'}
              aria-pressed={!isMuted}
              className="absolute bottom-6 right-6 z-20 flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white text-black shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
            >
              <LottiePlayer
                src="/official/lottie/audio-bars.json"
                className={`h-8 w-8 transition-all duration-300 ${
                  isMuted ? 'scale-50 opacity-0' : 'scale-100 opacity-100'
                }`}
              />
              <img
                src="/official/images/mute.webp"
                alt="Muted"
                className={`absolute h-5 w-5 object-contain transition-all duration-300 ${
                  isMuted ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}
                referrerPolicy="no-referrer"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
