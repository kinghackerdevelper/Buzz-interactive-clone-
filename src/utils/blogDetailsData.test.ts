import test from 'node:test';
import assert from 'node:assert/strict';
import { BLOG_POSTS } from './agencyData';
import {
  getBlogDetailContent,
  getRelatedBlogPosts,
  slugifySectionId,
  validateSidebarLeadEmail,
} from './blogDetailsData';

test('getBlogDetailContent resolves complete article content for every blog post', () => {
  assert.equal(BLOG_POSTS.length, 13);

  for (const post of BLOG_POSTS) {
    const detail = getBlogDetailContent(post.id, BLOG_POSTS);
    assert.equal(detail.post.id, post.id);
    assert.ok(detail.author.name.length > 0);
    assert.ok(detail.author.avatar.startsWith('/official/images/'));
    assert.ok(detail.introParagraphs.length >= 1);
    assert.ok(detail.sections.length >= 3);
    assert.ok(detail.faqs.length >= 2);
  }

  const paymentGuide = getBlogDetailContent('payment-gateways-in-pakistan', BLOG_POSTS);
  assert.equal(paymentGuide.readTime, '20 Min');
  assert.equal(paymentGuide.views, '22,700');
  assert.ok(paymentGuide.sections.some((sec) => Boolean(sec.journeyFlow)));
  assert.ok(paymentGuide.sections.some((sec) => Boolean(sec.comparisonTable)));

  const fallback = getBlogDetailContent('non-existent-post-id', BLOG_POSTS);
  assert.equal(fallback.post.id, BLOG_POSTS[0].id);
});

test('getRelatedBlogPosts excludes current post and prioritizes matching categories', () => {
  const devPostId = 'android-app-development-tools-for-developers';
  const related = getRelatedBlogPosts(devPostId, BLOG_POSTS, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((item) => item.id !== devPostId));
  assert.ok(related.slice(0, 2).every((item) => item.categories.includes('Dev')));
});

test('validateSidebarLeadEmail validates required and formatted email strings', () => {
  assert.deepEqual(validateSidebarLeadEmail(''), {
    valid: false,
    error: 'Please enter your work email address.',
  });
  assert.deepEqual(validateSidebarLeadEmail('invalid-email'), {
    valid: false,
    error: 'Please enter a valid work email address.',
  });
  assert.deepEqual(validateSidebarLeadEmail('founder@company.co'), {
    valid: true,
  });
});

test('slugifySectionId normalizes titles cleanly to hash anchors', () => {
  assert.equal(
    slugifySectionId('Quick Reference: Common Questions'),
    'quick-reference-common-questions'
  );
  assert.equal(
    slugifySectionId('Best Payment Gateways in Pakistan (2026)'),
    'best-payment-gateways-in-pakistan-2026'
  );
});
