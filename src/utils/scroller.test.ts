import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canElementConsumeWheel,
  computeScrollMetrics,
  computeThumbGeometry,
  mapTrackPointerToScrollY,
  normalizeWheelDelta,
  stepSmoothScroll,
} from './scroller';

test('computeScrollMetrics calculates progress, percent, and viewport ratio cleanly', () => {
  const atStart = computeScrollMetrics(0, 4500, 900);
  assert.equal(atStart.maxScroll, 3600);
  assert.equal(atStart.progress, 0);
  assert.equal(atStart.percent, 0);
  assert.equal(atStart.isScrollable, true);
  assert.equal(atStart.viewportRatio, 0.2);

  const atMid = computeScrollMetrics(1800, 4500, 900);
  assert.equal(atMid.progress, 0.5);
  assert.equal(atMid.percent, 50);

  const pastEnd = computeScrollMetrics(9999, 4500, 900);
  assert.equal(pastEnd.progress, 1);
  assert.equal(pastEnd.percent, 100);

  const shortPage = computeScrollMetrics(0, 900, 900);
  assert.equal(shortPage.isScrollable, false);
  assert.equal(shortPage.maxScroll, 0);
});

test('computeThumbGeometry enforces minimum thumb height and bounds offset within track', () => {
  const g0 = computeThumbGeometry(0, 160, 0.1, 28);
  assert.equal(g0.thumbHeight, 28);
  assert.equal(g0.thumbOffset, 0);

  const g1 = computeThumbGeometry(1, 160, 0.1, 28);
  assert.equal(g1.thumbHeight, 28);
  assert.equal(g1.thumbOffset, 132);

  const gMid = computeThumbGeometry(0.5, 160, 0.25, 28);
  assert.equal(gMid.thumbHeight, 40);
  assert.equal(gMid.thumbOffset, 60);
});

test('mapTrackPointerToScrollY maps track clicks cleanly with clamping', () => {
  assert.equal(mapTrackPointerToScrollY(100, 100, 160, 3000, 28), 0);
  assert.equal(mapTrackPointerToScrollY(300, 100, 160, 3000, 28), 3000);
  assert.equal(mapTrackPointerToScrollY(180, 100, 160, 3000, 28), 1500);
});

test('stepSmoothScroll eases toward target and snaps cleanly within threshold', () => {
  const first = stepSmoothScroll(0, 100, 0.2, 0.5);
  assert.equal(first.nextY, 20);
  assert.equal(first.settled, false);

  const snap = stepSmoothScroll(99.7, 100, 0.2, 0.5);
  assert.equal(snap.nextY, 100);
  assert.equal(snap.settled, true);
});

test('normalizeWheelDelta scales pixel, line, and page modes properly', () => {
  assert.equal(normalizeWheelDelta(120, 0), 120);
  assert.equal(normalizeWheelDelta(3, 1, 20), 60);
  assert.equal(normalizeWheelDelta(1, 2, 20, 900), 900);
});

test('canElementConsumeWheel respects scrollable ancestors like modals or chat threads', () => {
  assert.equal(
    canElementConsumeWheel({
      scrollTop: 50,
      scrollHeight: 500,
      clientHeight: 200,
      overflowY: 'auto',
      deltaY: 40,
    }),
    true
  );

  // At bottom scrolling down -> bubble to document
  assert.equal(
    canElementConsumeWheel({
      scrollTop: 300,
      scrollHeight: 500,
      clientHeight: 200,
      overflowY: 'auto',
      deltaY: 40,
    }),
    false
  );

  // Non-scrollable overflow -> bubble
  assert.equal(
    canElementConsumeWheel({
      scrollTop: 0,
      scrollHeight: 500,
      clientHeight: 200,
      overflowY: 'visible',
      deltaY: 40,
    }),
    false
  );
});
