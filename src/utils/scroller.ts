export interface ScrollMetrics {
  maxScroll: number;
  progress: number;
  percent: number;
  isScrollable: boolean;
  viewportRatio: number;
}

export interface ThumbGeometry {
  thumbHeight: number;
  thumbOffset: number;
}

export interface ScrollStepResult {
  nextY: number;
  settled: boolean;
}

export function clamp(value: number, min: number, max: number): number {
  if (min > max) return min;
  return Math.min(max, Math.max(min, value));
}

export function computeScrollMetrics(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number
): ScrollMetrics {
  const safeClientHeight = Math.max(1, clientHeight);
  const maxScroll = Math.max(0, scrollHeight - safeClientHeight);
  const isScrollable = maxScroll > 8;
  const clampedScrollY = clamp(scrollY, 0, maxScroll);
  const progress = maxScroll > 0 ? clamp(clampedScrollY / maxScroll, 0, 1) : 0;
  const percent = Math.round(progress * 100);
  const viewportRatio =
    scrollHeight > 0 ? clamp(safeClientHeight / scrollHeight, 0.08, 1) : 1;

  return {
    maxScroll,
    progress,
    percent,
    isScrollable,
    viewportRatio,
  };
}

export function computeThumbGeometry(
  progress: number,
  trackHeight: number,
  viewportRatio: number,
  minThumbHeight = 28
): ThumbGeometry {
  const safeTrackHeight = Math.max(minThumbHeight, trackHeight);
  const safeProgress = clamp(progress, 0, 1);
  const thumbHeight = clamp(
    Math.round(safeTrackHeight * viewportRatio),
    minThumbHeight,
    safeTrackHeight
  );
  const availableTravel = Math.max(0, safeTrackHeight - thumbHeight);
  const thumbOffset = Math.round(availableTravel * safeProgress);

  return {
    thumbHeight,
    thumbOffset,
  };
}

export function mapTrackPointerToScrollY(
  pointerClientY: number,
  trackTop: number,
  trackHeight: number,
  maxScroll: number,
  thumbHeight = 0
): number {
  if (maxScroll <= 0 || trackHeight <= 0) return 0;
  const halfThumb = Math.max(0, thumbHeight / 2);
  const effectiveHeight = Math.max(1, trackHeight - halfThumb * 2);
  const ratio = clamp((pointerClientY - trackTop - halfThumb) / effectiveHeight, 0, 1);
  return Math.round(ratio * maxScroll);
}

export function stepSmoothScroll(
  currentY: number,
  targetY: number,
  ease = 0.14,
  snapThreshold = 0.5
): ScrollStepResult {
  const diff = targetY - currentY;
  if (Math.abs(diff) <= snapThreshold) {
    return { nextY: targetY, settled: true };
  }
  return {
    nextY: currentY + diff * clamp(ease, 0.02, 0.9),
    settled: false,
  };
}

export function normalizeWheelDelta(deltaY: number, deltaMode: number, lineHeight = 20, pageHeight = 800): number {
  if (deltaMode === 1) return deltaY * lineHeight;
  if (deltaMode === 2) return deltaY * pageHeight;
  return deltaY;
}

export function canElementConsumeWheel(params: {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  overflowY: string;
  deltaY: number;
}): boolean {
  const { scrollTop, scrollHeight, clientHeight, overflowY, deltaY } = params;
  if (overflowY !== 'auto' && overflowY !== 'scroll' && overflowY !== 'overlay') {
    return false;
  }
  if (scrollHeight <= clientHeight + 1) {
    return false;
  }
  if (deltaY > 0) {
    return scrollTop + clientHeight < scrollHeight - 1;
  }
  if (deltaY < 0) {
    return scrollTop > 1;
  }
  return false;
}
