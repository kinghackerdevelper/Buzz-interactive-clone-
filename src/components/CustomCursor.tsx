import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { resolveCursorMode, type CursorMode } from '../utils/agencyData';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="link"]';

export function CustomCursor() {
  const followerRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mode, setMode] = useState<CursorMode>('dot');

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = followerRef.current;
    if (!el) return;

    const startX = Math.round(window.innerWidth * 0.5);
    const startY = Math.round(window.innerHeight * 0.36);

    gsap.set(el, {
      x: startX,
      y: startY,
      xPercent: -50,
      yPercent: -50,
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const quickX = prefersReducedMotion
      ? (val: number) => gsap.set(el, { x: val })
      : gsap.quickTo(el, 'x', { duration: 0.16, ease: 'power3.out' });
    const quickY = prefersReducedMotion
      ? (val: number) => gsap.set(el, { y: val })
      : gsap.quickTo(el, 'y', { duration: 0.16, ease: 'power3.out' });

    const updateModeForTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setMode('dot');
        return;
      }
      const hintedEl = target.closest('[data-cursor]');
      const hint = hintedEl?.getAttribute('data-cursor') ?? null;
      const isInteractive = Boolean(target.closest(INTERACTIVE_SELECTOR));
      setMode(resolveCursorMode(hint, isInteractive));
    };

    const lastPos = { x: startX, y: startY };
    let scrollRaf = 0;

    const handleMove = (clientX: number, clientY: number, target: EventTarget | null) => {
      lastPos.x = clientX;
      lastPos.y = clientY;
      setVisible(true);
      quickX(clientX);
      quickY(clientY);
      updateModeForTarget(target);
    };

    const handleScroll = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const underCursor = document.elementFromPoint(lastPos.x, lastPos.y);
        updateModeForTarget(underCursor);
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      handleMove(e.clientX, e.clientY, e.target);
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY, e.target);
    };

    const handlePointerLeave = () => {
      setVisible(false);
    };

    const handlePointerEnter = () => {
      setVisible(true);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    document.addEventListener('mouseenter', handlePointerEnter);

    return () => {
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('mouseenter', handlePointerEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[199] overflow-hidden"
    >
      <div
        ref={followerRef}
        data-testid="custom-cursor"
        data-cursor-mode={mode}
        className={`fixed left-0 top-0 flex items-center justify-center transition-opacity duration-200 will-change-transform ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Default Orange Dot Cursor */}
        <span
          className={`block h-5 w-5 rounded-full bg-[#ff5c00] shadow-[0_0_20px_rgba(255,92,0,0.45)] transition-all duration-200 ${
            mode === 'dot' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
        />

        {/* White Dot Cursor on Orange Surfaces */}
        <span
          className={`absolute block h-5 w-5 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.55)] transition-all duration-200 ${
            mode === 'on-orange' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
        />

        {/* Grab Ring on Interactive Physics Playground */}
        <span
          className={`absolute block h-8 w-8 rounded-full border-2 border-[#ff5c00] bg-[#ff5c00]/20 transition-all duration-200 ${
            mode === 'grab' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
        />

        {/* Official Play/Link Orange Organic Cursor Badge */}
        <img
          src="/official/images/hero-play-badge.svg"
          alt=""
          className={`absolute h-7 w-7 object-contain transition-all duration-200 ${
            mode === 'link' ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
