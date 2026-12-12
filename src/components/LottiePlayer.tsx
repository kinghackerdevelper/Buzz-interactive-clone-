import { useEffect, useRef } from 'react';
import lottie, { type AnimationItem } from 'lottie-web';

interface LottiePlayerProps {
  src: string;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  ariaLabel?: string;
}

export function LottiePlayer({
  src,
  className = '',
  loop = true,
  autoplay = true,
  ariaLabel,
}: LottiePlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animation: AnimationItem | null = null;
    let cancelled = false;

    fetch(src)
      .then((res) => (res.ok ? res.json() : null))
      .then((animationData) => {
        if (cancelled || !animationData || !containerRef.current) return;
        animation = lottie.loadAnimation({
          container: containerRef.current,
          renderer: 'svg',
          loop: prefersReducedMotion ? false : loop,
          autoplay: prefersReducedMotion ? false : autoplay,
          animationData,
        });
      })
      .catch(() => {
        // Ignore transient network errors for decorative Lottie files
      });

    return () => {
      cancelled = true;
      if (animation) {
        animation.destroy();
      }
    };
  }, [src, loop, autoplay]);

  return (
    <div
      ref={containerRef}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
      className={className}
    />
  );
}
