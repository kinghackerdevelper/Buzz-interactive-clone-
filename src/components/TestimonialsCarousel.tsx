import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIALS, nextSlideIndex, prevSlideIndex, type TestimonialItem } from '../utils/agencyData';

interface TestimonialsCarouselProps {
  items?: TestimonialItem[];
}

export function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  const slides = items && items.length > 0 ? items : TESTIMONIALS;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;
  const safeIndex = activeIndex % total;
  const activeSlide = slides[safeIndex];

  useEffect(() => {
    setActiveIndex(0);
  }, [slides]);

  useEffect(() => {
    if (paused) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => nextSlideIndex(prev, total));
    }, 5500);

    return () => window.clearInterval(timer);
  }, [paused, total]);

  return (
    <section
      aria-label="Client Testimonials"
      className="w-full bg-white py-16 md:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-11">
        <div className="relative flex flex-col items-center">
          {/* Quote Container */}
          <div className="mx-auto min-h-[210px] max-w-4xl text-center md:min-h-[230px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeSlide.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-[clamp(1.5rem,3.4vw,2.85rem)] font-normal leading-[1.3] tracking-[-0.015em] text-black"
              >
                {activeSlide.quote}
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Controls + Author Row */}
          <div className="mt-8 flex w-full items-center justify-between gap-4">
            <button
              type="button"
              data-cursor="on-orange"
              aria-label="Previous testimonial"
              onClick={() => {
                setPaused(true);
                setActiveIndex((prev) => prevSlideIndex(prev, total));
              }}
              className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#ff5c00] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <img
                src="/official/images/arrow-left.svg"
                alt=""
                aria-hidden="true"
                className="h-5 w-5 object-contain"
                referrerPolicy="no-referrer"
              />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="flex items-center justify-center gap-4 text-left"
              >
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-black/5">
                  <img
                    src={activeSlide.avatar}
                    alt={activeSlide.author}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-lg font-normal text-black md:text-xl">
                    {activeSlide.author}
                  </div>
                  <div className="mt-0.5 text-xs uppercase tracking-wider text-black/55 md:text-sm">
                    {activeSlide.role}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              data-cursor="on-orange"
              aria-label="Next testimonial"
              onClick={() => {
                setPaused(true);
                setActiveIndex((prev) => nextSlideIndex(prev, total));
              }}
              className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#ff5c00] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <img
                src="/official/images/arrow-right.svg"
                alt=""
                aria-hidden="true"
                className="h-5 w-5 object-contain"
                referrerPolicy="no-referrer"
              />
            </button>
          </div>

          {/* Pill Pagination Dots */}
          <div className="mt-10 flex items-center justify-center gap-2" role="tablist" aria-label="Testimonial slides">
            {slides.map((item, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View testimonial ${idx + 1} by ${item.author}`}
                  onClick={() => {
                    setPaused(true);
                    setActiveIndex(idx);
                  }}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    isActive ? 'w-7 bg-[#ff5c00]' : 'w-3.5 bg-black hover:bg-black/60'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
