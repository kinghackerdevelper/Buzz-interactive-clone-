import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_ROUTES,
  findBlogPostById,
  findServiceById,
  getDocumentTitle,
  isContactRoute,
  isNavPathActive,
  normalizePathname,
  resolveLegacyPageToPath,
} from './routes';

test('normalizePathname strips trailing slashes safely', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/about-us/'), '/about-us');
  assert.equal(normalizePathname('/services/web-dev-services///'), '/services/web-dev-services');
});

test('resolveLegacyPageToPath maps page keys and aliases cleanly', () => {
  assert.equal(resolveLegacyPageToPath('home'), '/');
  assert.equal(resolveLegacyPageToPath('about'), '/about-us');
  assert.equal(resolveLegacyPageToPath('work'), '/case-studies');
  assert.equal(resolveLegacyPageToPath('services'), '/services');
  assert.equal(resolveLegacyPageToPath('blog'), '/blog');
  assert.equal(resolveLegacyPageToPath('contact'), '/contact-us');
});

test('service and blog lookup helpers validate known and unknown slugs', () => {
  assert.equal(findServiceById('web-dev-services')?.id, 'web-dev-services');
  assert.equal(findServiceById('unknown-service'), undefined);
  assert.equal(findBlogPostById('payment-gateways-in-pakistan')?.id, 'payment-gateways-in-pakistan');
  assert.equal(findBlogPostById('not-a-real-post'), undefined);
});

test('isNavPathActive highlights parent nav tabs on nested detail routes', () => {
  assert.equal(isNavPathActive('/services', 'services'), true);
  assert.equal(isNavPathActive(APP_ROUTES.serviceDetail('ui-ux-services'), 'services'), true);
  assert.equal(isNavPathActive('/blog', 'blog'), true);
  assert.equal(isNavPathActive(APP_ROUTES.blogDetail('payment-gateways-in-pakistan'), 'blog'), true);
  assert.equal(isNavPathActive('/about-us', 'blog'), false);
  assert.equal(isContactRoute('/contact-us'), true);
  assert.equal(isContactRoute('/about-us'), false);
});

test('getDocumentTitle resolves unique titles per route and handles missing slugs', () => {
  assert.match(getDocumentTitle('/'), /Buzz Interactive/);
  assert.equal(getDocumentTitle('/about-us'), 'About Us | Buzz Interactive');
  assert.equal(getDocumentTitle('/case-studies'), 'Case Studies | Buzz Interactive');
  assert.equal(getDocumentTitle('/services/web-dev-services'), 'Web Development Services | Buzz Interactive');
  assert.equal(getDocumentTitle('/services/does-not-exist'), 'Service Not Found | Buzz Interactive');
  assert.match(getDocumentTitle('/blog/payment-gateways-in-pakistan'), /Payment Gateways in Pakistan/);
  assert.equal(getDocumentTitle('/blog/missing-post'), 'Article Not Found | Buzz Interactive');
  assert.equal(getDocumentTitle('/some-unknown-route'), 'Page Not Found | Buzz Interactive');
});
