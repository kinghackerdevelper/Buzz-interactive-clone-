import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  canElementConsumeWheel,
  clamp,
  computeScrollMetrics,
  computeThumbGeometry,
  mapTrackPointerToScrollY,
  normalizeWheelDelta,
  stepSmoothScroll,
  type ScrollMetrics,
} from '../utils/scroller';

const TRACK_HEIGHT = 164;
const MIN_THUMB_HEIGHT = 30;

export function CustomScroller() {
  const [metrics, setMetrics] = useState<ScrollMetrics>(() =>
    computeScrollMetrics(0, 1000, 900)
  );
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const targetYRef = useRef(0);
  const currentYRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const metricsRafRef = useRef<number | null>(null);
  const isAnimatingWheelRef = useRef(false);

  const syncMetricsNow = useCallback(() => {
    const doc = document.documentElement;
    const scrollHeight = Math.max(doc.scrollHeight, document.body.scrollHeight);
    const clientHeight = window.innerHeight || doc.clientHeight;
    const scrollY = window.scrollY || doc.scrollTop || 0;
    const next = computeScrollMetrics(scrollY, scrollHeight, clientHeight);
    setMetrics(next);

    if (!isAnimatingWheelRef.current && !draggingRef.current) {
      currentYRef.current = scrollY;
      targetYRef.current = scrollY;
    }
  }, []);

  const stopWheelAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    isAnimatingWheelRef.current = false;
  }, []);

  const startWheelAnimation = useCallback(() => {
    if (rafRef.current !== null) return;
    isAnimatingWheelRef.current = true;

    const tick = () => {
      const { nextY, settled } = stepSmoothScroll(currentYRef.current, targetYRef.current, 0.16, 0.5);
      currentYRef.current = nextY;
      window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });

      if (settled) {
        rafRef.current = null;
        isAnimatingWheelRef.current = false;
        syncMetricsNow();
        return;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [syncMetricsNow]);

  useEffect(() => {
    syncMetricsNow();

    const handleScroll = () => {
      if (metricsRafRef.current !== null) return;
      metricsRafRef.current = window.requestAnimationFrame(() => {
        metricsRafRef.current = null;
        syncMetricsNow();
      });
    };

    const handleResize = () => {
      syncMetricsNow();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => syncMetricsNow())
        : null;
    observer?.observe(document.body);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    const handleWheel = (e: WheelEvent) => {
      if (prefersReducedMotion || !finePointer || e.ctrlKey || e.defaultPrevented) {
        return;
      }

      if (document.querySelector('[aria-modal="true"]')) {
        return;
      }

      const deltaPx = normalizeWheelDelta(e.deltaY, e.deltaMode);
      if (Math.abs(deltaPx) < 0.5) return;

      // Let nested scrollable containers (ChatWidget thread, horizontal carousels, textareas) scroll independently
      let node = e.target as HTMLElement | null;
      while (node && node !== document.documentElement && node !== document.body) {
        const style = window.getComputedStyle(node);
        if (
          canElementConsumeWheel({
            scrollTop: node.scrollTop,
            scrollHeight: node.scrollHeight,
            clientHeight: node.clientHeight,
            overflowY: style.overflowY,
            deltaY: deltaPx,
          })
        ) {
          return;
        }
        node = node.parentElement;
      }

      const doc = document.documentElement;
      const maxScroll = Math.max(0, Math.max(doc.scrollHeight, document.body.scrollHeight) - window.innerHeight);
      if (maxScroll <= 8) return;

      e.preventDefault();

      if (!isAnimatingWheelRef.current) {
        const liveY = window.scrollY || doc.scrollTop || 0;
        currentYRef.current = liveY;
        targetYRef.current = liveY;
      }

      targetYRef.current = clamp(targetYRef.current + deltaPx, 0, maxScroll);
      startWheelAnimation();
    };

    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('wheel', handleWheel);
      observer?.disconnect();
      stopWheelAnimation();
      if (metricsRafRef.current !== null) {
        window.cancelAnimationFrame(metricsRafRef.current);
      }
    };
  }, [startWheelAnimation, stopWheelAnimation, syncMetricsNow]);

  const { thumbHeight, thumbOffset } = computeThumbGeometry(
    metrics.progress,
    TRACK_HEIGHT,
    metrics.viewportRatio,
    MIN_THUMB_HEIGHT
  );

  const scrubToClientY = useCallback(
    (clientY: number) => {
      const trackEl = trackRef.current;
      if (!trackEl) return;
      const rect = trackEl.getBoundingClientRect();
      const doc = document.documentElement;
      const maxScroll = Math.max(
        0,
        Math.max(doc.scrollHeight, document.body.scrollHeight) - window.innerHeight
      );
      const nextY = mapTrackPointerToScrollY(
        clientY,
        rect.top,
        rect.height,
        maxScroll,
        thumbHeight
      );
      stopWheelAnimation();
      currentYRef.current = nextY;
      targetYRef.current = nextY;
      window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });
      syncMetricsNow();
    },
    [stopWheelAnimation, syncMetricsNow, thumbHeight]
  );

  const handleTrackPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    draggingRef.current = true;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientY(e.clientY);
  };

  const handleTrackPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    scrubToClientY(e.clientY);
  };

  const handleTrackPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleSliderKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = Math.round(window.innerHeight * 0.25);
    const largeStep = Math.round(window.innerHeight * 0.85);
    let nextY: number | null = null;

    if (e.key === 'ArrowDown') nextY = clamp(window.scrollY + step, 0, metrics.maxScroll);
    else if (e.key === 'ArrowUp') nextY = clamp(window.scrollY - step, 0, metrics.maxScroll);
    else if (e.key === 'PageDown') nextY = clamp(window.scrollY + largeStep, 0, metrics.maxScroll);
    else if (e.key === 'PageUp') nextY = clamp(window.scrollY - largeStep, 0, metrics.maxScroll);
    else if (e.key === 'Home') nextY = 0;
    else if (e.key === 'End') nextY = metrics.maxScroll;

    if (nextY !== null) {
      e.preventDefault();
      stopWheelAnimation();
      currentYRef.current = nextY;
      targetYRef.current = nextY;
      window.scrollTo({ top: nextY, behavior: 'smooth' });
    }
  };

  const handleScrollToTop = () => {
    stopWheelAnimation();
    currentYRef.current = window.scrollY;
    targetYRef.current = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!metrics.isScrollable) {
    return null;
  }

  const showPercentBadge = isHovered || isDragging;

  return (
    <>
      {/* Mobile top hairline scroll progress indicator */}
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[48] h-[3px] bg-black/5 md:hidden"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-[#ff5c00] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${metrics.progress})` }}
        />
      </div>

      {/* Desktop interactive vertical custom scroller rail */}
      <aside
        aria-label="Custom page scroller"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="fixed right-[14px] top-1/2 z-[38] hidden -translate-y-1/2 flex-col items-center gap-[8px] md:flex"
      >
        <div
          className={`relative flex items-center justify-center rounded-full border px-[6px] py-[10px] transition-all duration-200 ${
            showPercentBadge
              ? 'border-black/15 bg-white/95 shadow-[0_8px_28px_rgba(0,0,0,0.12)] backdrop-blur-sm'
              : 'border-black/[0.07] bg-white/75 shadow-[0_4px_16px_rgba(0,0,0,0.06)] backdrop-blur-xs'
          }`}
        >
          {/* Floating percentage readout on hover/drag */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute right-[28px] rounded-full bg-[#111111] px-[8px] py-[3px] text-[11px] font-medium tabular-nums text-white shadow-sm transition-all duration-150 ${
              showPercentBadge ? 'translate-x-0 opacity-100' : 'translate-x-1 opacity-0'
            }`}
            style={{ top: `${Math.max(6, Math.min(TRACK_HEIGHT - 16, thumbOffset + thumbHeight / 2))}px` }}
          >
            {metrics.percent}%
          </div>

          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Page scroll position"
            aria-orientation="vertical"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={metrics.percent}
            onPointerDown={handleTrackPointerDown}
            onPointerMove={handleTrackPointerMove}
            onPointerUp={handleTrackPointerUp}
            onPointerCancel={handleTrackPointerUp}
            onKeyDown={handleSliderKeyDown}
            className="relative w-[6px] cursor-pointer touch-none rounded-full bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
            style={{ height: `${TRACK_HEIGHT}px` }}
          >
            {/* Orange progress trail */}
            <div
              className="pointer-events-none absolute left-0 right-0 top-0 rounded-full bg-[#ff5c00]/35"
              style={{ height: `${thumbOffset + Math.round(thumbHeight / 2)}px` }}
            />

            {/* Interactive draggable thumb */}
            <div
              data-testid="custom-scroller-thumb"
              className={`pointer-events-none absolute left-0 right-0 rounded-full transition-colors duration-150 ${
                isDragging || isHovered ? 'bg-[#ff5c00]' : 'bg-[#111111]'
              }`}
              style={{
                height: `${thumbHeight}px`,
                transform: `translateY(${thumbOffset}px)`,
              }}
            />
          </div>
        </div>

        {/* Quick smooth scroll-to-top button when scrolled down */}
        <button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Scroll back to top"
          title="Back to top"
          className={`flex h-[28px] w-[28px] cursor-pointer items-center justify-center rounded-full border border-black/12 bg-white/90 text-[#111111] shadow-sm transition-all duration-200 hover:border-[#ff5c00] hover:bg-[#ff5c00] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00] ${
            metrics.percent >= 12
              ? 'pointer-events-auto scale-100 opacity-100'
              : 'pointer-events-none scale-75 opacity-0'
          }`}
        >
          <ArrowUp className="h-[13px] w-[13px]" strokeWidth={2.2} />
        </button>
      </aside>
    </>
  );
}
