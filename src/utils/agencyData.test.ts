import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BLOG_POSTS,
  CASE_STUDY_ITEMS,
  calculateHorizontalSlideDistance,
  calculateSlideProgressOffset,
  computeBlogCardRevealDelay,
  computeHeroTilt,
  computeHoverChipDelay,
  computeLeadScrollProgress,
  computeProjectCardRevealDelay,
  computeScrollParallaxY,
  computeSplitWordMaskScales,
  computeTitleStaggerDelay,
  filterBlogPosts,
  filterCaseStudies,
  mapContactNeedsToInterests,
  mapInterestOptionsToContactNeeds,
  nextSlideIndex,
  prevSlideIndex,
  reduceServicesMenuState,
  resolveCursorMode,
  splitWordsForMask,
  toggleContactNeedOption,
  toggleInterestOption,
  validateContactForm,
  validateContactPageForm,
  ALL_DETAILED_SERVICES,
  SERVICE_LIFECYCLE_PHASES,
  SERVICE_CASE_STUDIES,
  SERVICE_FAQS,
  filterDetailedServices,
  computeServiceCardRevealDelay,
  type ContactFormState,
  type ContactPageFormState,
} from './agencyData';

const validBaseForm: ContactFormState = {
  fullName: 'Ayesha Tariq',
  email: 'ayesha@company.co',
  phone: '+923001234567',
  companyName: 'Vista Labs',
  designation: 'Product Lead',
  referralSource: 'Google',
  message: 'Looking for a custom brand and Webflow site redesign.',
  interests: ['Website', 'UI/UX'],
  budget: '$5,000 - $10,000',
};

test('validateContactForm passes on complete valid submission', () => {
  const result = validateContactForm(validBaseForm);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateContactForm requires at least one interest and valid email', () => {
  const result = validateContactForm({
    ...validBaseForm,
    email: 'not-an-email',
    interests: [],
    budget: '',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.email);
  assert.equal(result.errors.interests, 'Please select one of these options.');
  assert.ok(result.errors.budget);
});

test('testimonial slide cycling wraps cleanly forward and backward', () => {
  assert.equal(nextSlideIndex(0, 9), 1);
  assert.equal(nextSlideIndex(8, 9), 0);
  assert.equal(prevSlideIndex(0, 9), 8);
  assert.equal(prevSlideIndex(4, 9), 3);
});

test('toggleInterestOption adds and removes items idempotently', () => {
  const added = toggleInterestOption(['Website'], 'SEO');
  assert.deepEqual(added, ['Website', 'SEO']);
  const removed = toggleInterestOption(added, 'Website');
  assert.deepEqual(removed, ['SEO']);
});

test('calculateHorizontalSlideDistance computes non-negative travel distance', () => {
  assert.equal(calculateHorizontalSlideDistance(2100, 980), 1120);
  assert.equal(calculateHorizontalSlideDistance(2100, 980, 40), 1160);
  assert.equal(calculateHorizontalSlideDistance(800, 1000), 0);
  assert.equal(calculateHorizontalSlideDistance(0, 1000), 0);
});

test('calculateSlideProgressOffset clamps progress cleanly and translates left', () => {
  assert.equal(calculateSlideProgressOffset(0, 1000), 0);
  assert.equal(calculateSlideProgressOffset(-0.4, 1000), 0);
  assert.equal(calculateSlideProgressOffset(0.5, 1000), -500);
  assert.equal(calculateSlideProgressOffset(1, 1000), -1000);
  assert.equal(calculateSlideProgressOffset(1.8, 1000), -1000);
});

test('splitWordsForMask splits paragraph cleanly for word-mask animations', () => {
  assert.deepEqual(splitWordsForMask('We turn   bold ideas\ninto things.'), [
    'We',
    'turn',
    'bold',
    'ideas',
    'into',
    'things.',
  ]);
  assert.deepEqual(splitWordsForMask('   '), []);
});

test('resolveCursorMode maps element hints and interactive targets accurately', () => {
  assert.equal(resolveCursorMode(null, false), 'dot');
  assert.equal(resolveCursorMode(null, true), 'link');
  assert.equal(resolveCursorMode('on-orange', true), 'on-orange');
  assert.equal(resolveCursorMode('grab', false), 'grab');
  assert.equal(resolveCursorMode('link', false), 'link');
});

test('computeHeroTilt maps pointer position to clamped 3D perspective angles', () => {
  assert.deepEqual(computeHeroTilt(720, 450, 1440, 900, 8), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeHeroTilt(1440, 0, 1440, 900, 8), { rotateX: 8, rotateY: 8 });
  assert.deepEqual(computeHeroTilt(0, 900, 1440, 900, 8), { rotateX: -8, rotateY: -8 });
  assert.deepEqual(computeHeroTilt(500, 200, 0, 0, 8), { rotateX: 0, rotateY: 0 });
});

test('computeTitleStaggerDelay returns clamped stagger milliseconds', () => {
  assert.equal(computeTitleStaggerDelay(-2), 0);
  assert.equal(computeTitleStaggerDelay(0), 0);
  assert.equal(computeTitleStaggerDelay(3, 40, 420), 120);
  assert.equal(computeTitleStaggerDelay(20, 40, 420), 420);
});

test('computeProjectCardRevealDelay staggers paired cards and computeScrollParallaxY clamps bounds', () => {
  assert.equal(computeProjectCardRevealDelay(0), 0);
  assert.equal(computeProjectCardRevealDelay(1), 110);
  assert.equal(computeProjectCardRevealDelay(2), 0);
  assert.equal(computeProjectCardRevealDelay(3), 0);
  assert.equal(computeProjectCardRevealDelay(4), 110);

  assert.equal(computeScrollParallaxY(0, 6), -6);
  assert.equal(computeScrollParallaxY(0.5, 6), 0);
  assert.equal(computeScrollParallaxY(1, 6), 6);
  assert.equal(computeScrollParallaxY(2.5, 6), 6);
});

test('computeHoverChipDelay staggers chips when hovered and resets immediately on exit', () => {
  assert.equal(computeHoverChipDelay(0, true, 70), 0);
  assert.equal(computeHoverChipDelay(1, true, 70), 70);
  assert.equal(computeHoverChipDelay(2, true, 70), 140);
  assert.equal(computeHoverChipDelay(2, false, 70), 0);
  assert.equal(computeHoverChipDelay(-1, true, 70), 0);
});

test('filterCaseStudies returns exact live portfolio counts per tab', () => {
  assert.equal(filterCaseStudies(CASE_STUDY_ITEMS, 'All').length, 18);
  assert.deepEqual(
    filterCaseStudies(CASE_STUDY_ITEMS, 'Branding').map((item) => item.title),
    ['Funnel CRM', 'KFC', 'Dev Panda']
  );
  assert.deepEqual(
    filterCaseStudies(CASE_STUDY_ITEMS, 'Social Media').map((item) => item.title),
    ['Diamond Foam', 'Araam', 'Irongear', 'Samsung']
  );
  assert.equal(filterCaseStudies(CASE_STUDY_ITEMS, 'Website').length, 11);
});

test('reduceServicesMenuState handles hover, quick hover+click, toggle close, and dismiss cleanly', () => {
  assert.equal(reduceServicesMenuState('closed', 'hover-enter'), 'hover');
  assert.equal(reduceServicesMenuState('hover', 'hover-leave'), 'closed');
  assert.equal(reduceServicesMenuState('hover', 'click'), 'click');
  assert.equal(reduceServicesMenuState('click', 'hover-leave'), 'click');
  assert.equal(reduceServicesMenuState('click', 'hover-enter'), 'click');
  assert.equal(reduceServicesMenuState('click', 'click'), 'closed');
  assert.equal(reduceServicesMenuState('closed', 'click'), 'click');
  assert.equal(reduceServicesMenuState('hover', 'dismiss'), 'closed');
  assert.equal(reduceServicesMenuState('click', 'dismiss'), 'closed');
});

test('filterBlogPosts returns exact live post counts per tab', () => {
  assert.equal(filterBlogPosts(BLOG_POSTS, 'All').length, 13);
  assert.equal(filterBlogPosts(BLOG_POSTS, 'Technology').length, 7);
  assert.deepEqual(
    filterBlogPosts(BLOG_POSTS, 'Creative').map((post) => post.id),
    ['buzz-interactive-awarded-by-clutch-as-top-b2b-company-in-pakistan']
  );
  assert.deepEqual(
    filterBlogPosts(BLOG_POSTS, 'Dev').map((post) => post.id),
    [
      'android-app-development-tools-for-developers',
      'best-front-end-development-languages',
      'building-an-app-like-foodpanda',
    ]
  );
});

const validContactPageForm: ContactPageFormState = {
  needs: ['Website', 'UI/UX'],
  budget: '$5000 - $10000',
  companyName: 'Vista Labs',
  fullName: 'Ayesha Tariq',
  email: 'ayesha@company.co',
  phone: '+923001234567',
  designation: 'Product Lead',
  referralSource: 'Google',
  projectDetails: 'Building a new marketing flagship and customer portal.',
};

test('validateContactPageForm passes on valid full form and catches all missing fields', () => {
  assert.deepEqual(validateContactPageForm(validContactPageForm), {
    valid: true,
    errors: {},
  });

  const emptyRes = validateContactPageForm({
    needs: [],
    budget: '',
    companyName: '',
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    designation: '',
    referralSource: '',
    projectDetails: '',
  });
  assert.equal(emptyRes.valid, false);
  assert.equal(emptyRes.errors.needs, 'Please select one of these options.');
  assert.ok(emptyRes.errors.budget);
  assert.ok(emptyRes.errors.companyName);
  assert.ok(emptyRes.errors.fullName);
  assert.ok(emptyRes.errors.email);
  assert.ok(emptyRes.errors.phone);
  assert.ok(emptyRes.errors.designation);
  assert.ok(emptyRes.errors.referralSource);
  assert.ok(emptyRes.errors.projectDetails);
});

test('contact need and interest mapping + toggle round-trip Other/Others', () => {
  assert.deepEqual(
    mapInterestOptionsToContactNeeds(['Website', 'Other', 'Website']),
    ['Website', 'Others']
  );
  assert.deepEqual(
    mapContactNeedsToInterests(['UI/UX', 'Others']),
    ['UI/UX', 'Other']
  );
  const added = toggleContactNeedOption(['Website'], 'Others');
  assert.deepEqual(added, ['Website', 'Others']);
  assert.deepEqual(toggleContactNeedOption(added, 'Website'), ['Others']);
});

test('computeLeadScrollProgress and computeSplitWordMaskScales sweep left-to-right', () => {
  assert.equal(computeLeadScrollProgress(850, 900), 0);
  const mid = computeLeadScrollProgress(390, 900);
  assert.ok(mid > 0.4 && mid < 0.75);
  assert.equal(computeLeadScrollProgress(100, 900), 1);

  assert.deepEqual(computeSplitWordMaskScales(0, 0.5), []);
  const startMasks = computeSplitWordMaskScales(6, 0);
  assert.deepEqual(startMasks, [1, 1, 1, 1, 1, 1]);
  const midMasks = computeSplitWordMaskScales(6, 0.5);
  assert.ok(midMasks[0] === 0);
  assert.ok(midMasks[5] > 0.5);
  const endMasks = computeSplitWordMaskScales(6, 1);
  assert.deepEqual(endMasks, [0, 0, 0, 0, 0, 0]);
});

test('computeBlogCardRevealDelay computes column-staggered reveal delays cleanly', () => {
  assert.equal(computeBlogCardRevealDelay(0), 120);
  assert.equal(computeBlogCardRevealDelay(1), 195);
  assert.equal(computeBlogCardRevealDelay(2), 270);
  assert.equal(computeBlogCardRevealDelay(3), 120);
  assert.equal(computeBlogCardRevealDelay(-2, 100, 50, 3), 100);
});

test('filterDetailedServices filters by discipline tab and counts match', () => {
  assert.equal(ALL_DETAILED_SERVICES.length, 20);
  assert.equal(filterDetailedServices(ALL_DETAILED_SERVICES, 'All').length, 20);
  assert.equal(filterDetailedServices(ALL_DETAILED_SERVICES, 'Development').length, 13);
  assert.equal(filterDetailedServices(ALL_DETAILED_SERVICES, 'Design').length, 2);
  assert.equal(filterDetailedServices(ALL_DETAILED_SERVICES, 'Marketing').length, 3);
  assert.equal(filterDetailedServices(ALL_DETAILED_SERVICES, 'Enterprise').length, 2);
  assert.deepEqual(filterDetailedServices([], 'All'), []);
});

test('computeServiceCardRevealDelay staggers delays across items modulo 4', () => {
  assert.equal(computeServiceCardRevealDelay(0), 80);
  assert.equal(computeServiceCardRevealDelay(1), 140);
  assert.equal(computeServiceCardRevealDelay(2), 200);
  assert.equal(computeServiceCardRevealDelay(3), 260);
  assert.equal(computeServiceCardRevealDelay(4), 80);
  assert.equal(computeServiceCardRevealDelay(-1, 100, 50), 100);
});

import {
  getServiceDetailContent,
} from './agencyData';

test('SERVICE_LIFECYCLE_PHASES, SERVICE_CASE_STUDIES, and SERVICE_FAQS data integrity', () => {
  assert.equal(SERVICE_LIFECYCLE_PHASES.length, 4);
  SERVICE_LIFECYCLE_PHASES.forEach((p) => {
    assert.ok(p.title.length > 0);
    assert.ok(p.iconSrc.startsWith('/official/'));
    assert.ok(p.desc.length > 10);
  });

  assert.equal(SERVICE_CASE_STUDIES.length, 3);
  SERVICE_CASE_STUDIES.forEach((cs) => {
    assert.ok(cs.client.length > 0);
    assert.ok(cs.tags.length > 0);
    assert.ok(cs.imgSrc.startsWith('/official/'));
    assert.ok(cs.backdropColor);
  });

  assert.equal(SERVICE_FAQS.length, 6);
  SERVICE_FAQS.forEach((faq) => {
    assert.ok(faq.question.endsWith('?'));
    assert.ok(faq.answer.length > 20);
  });
});

test('getServiceDetailContent returns tailored live sections and safe fallback for all 20 services', () => {
  const webDev = getServiceDetailContent('web-dev-services');
  assert.equal(webDev.heroTitleLine1, 'Web Development');
  assert.equal(webDev.subServices.length, 6);
  assert.equal(webDev.industries.length, 9);
  assert.ok(webDev.ctaButtonText.includes('Web Development'));

  const uiUx = getServiceDetailContent('ui-ux-services');
  assert.equal(uiUx.heroTitleLine1, 'UI & UX');
  assert.equal(uiUx.subServices.length, 3);

  const mobile = getServiceDetailContent('mobile-app-services');
  assert.equal(mobile.heroTitleLine1, 'Mobile App');
  assert.ok(mobile.faqs.length >= 6);

  const cms = getServiceDetailContent('cms-services');
  assert.equal(cms.serviceId, 'cms-services');
  assert.ok(cms.subServices.length >= 4);

  const unknownFallback = getServiceDetailContent('non-existent-id');
  assert.equal(unknownFallback.serviceId, 'web-dev-services');
});






