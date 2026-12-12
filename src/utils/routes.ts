import {
  ALL_DETAILED_SERVICES,
  BLOG_POSTS,
  type BlogPostItem,
  type DetailedService,
} from './agencyData';

export const APP_ROUTES = {
  home: '/',
  about: '/about-us',
  work: '/case-studies',
  services: '/services',
  serviceDetail: (serviceId: string) => `/services/${encodeURIComponent(serviceId)}`,
  blog: '/blog',
  blogDetail: (blogId: string) => `/blog/${encodeURIComponent(blogId)}`,
  contact: '/contact-us',
} as const;

export type PrimaryNavKey = 'about' | 'work' | 'services' | 'blog' | 'contact';

const BASE_DOCUMENT_TITLE = 'Buzz Interactive - Digital Agency - Digital Marketing Services';

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function resolveLegacyPageToPath(pageOrPath: string): string {
  switch (pageOrPath) {
    case 'home':
    case '/':
      return APP_ROUTES.home;
    case 'about':
    case 'about-us':
    case '/about':
    case '/about-us':
      return APP_ROUTES.about;
    case 'work':
    case 'case-studies':
    case '/work':
    case '/case-studies':
      return APP_ROUTES.work;
    case 'services':
    case '/services':
      return APP_ROUTES.services;
    case 'blog':
    case '/blog':
      return APP_ROUTES.blog;
    case 'contact':
    case 'contact-us':
    case '/contact':
    case '/contact-us':
      return APP_ROUTES.contact;
    default:
      return pageOrPath.startsWith('/') ? pageOrPath : `/${pageOrPath}`;
  }
}

export function findServiceById(serviceId?: string): DetailedService | undefined {
  if (!serviceId) return undefined;
  return ALL_DETAILED_SERVICES.find((service) => service.id === serviceId);
}

export function findBlogPostById(blogId?: string): BlogPostItem | undefined {
  if (!blogId) return undefined;
  return BLOG_POSTS.find((post) => post.id === blogId);
}

export function isNavPathActive(pathname: string, navKey: PrimaryNavKey): boolean {
  const path = normalizePathname(pathname);
  switch (navKey) {
    case 'about':
      return path === APP_ROUTES.about || path === '/about';
    case 'work':
      return path === APP_ROUTES.work || path === '/work';
    case 'services':
      return path === APP_ROUTES.services || path.startsWith(`${APP_ROUTES.services}/`);
    case 'blog':
      return path === APP_ROUTES.blog || path.startsWith(`${APP_ROUTES.blog}/`);
    case 'contact':
      return path === APP_ROUTES.contact || path === '/contact';
  }
}

export function isContactRoute(pathname: string): boolean {
  const path = normalizePathname(pathname);
  return path === APP_ROUTES.contact || path === '/contact';
}

export function getDocumentTitle(pathname: string): string {
  const path = normalizePathname(pathname);

  if (path === APP_ROUTES.home) return BASE_DOCUMENT_TITLE;
  if (path === APP_ROUTES.about || path === '/about') {
    return 'About Us | Buzz Interactive';
  }
  if (path === APP_ROUTES.work || path === '/work') {
    return 'Case Studies | Buzz Interactive';
  }
  if (path === APP_ROUTES.services) {
    return 'Services | Buzz Interactive';
  }
  if (path.startsWith(`${APP_ROUTES.services}/`)) {
    const rawId = path.slice(`${APP_ROUTES.services}/`.length);
    let serviceId = rawId;
    try {
      serviceId = decodeURIComponent(rawId);
    } catch {
      serviceId = rawId;
    }
    const service = findServiceById(serviceId);
    if (service) {
      return `${service.title} | Buzz Interactive`;
    }
    return 'Service Not Found | Buzz Interactive';
  }
  if (path === APP_ROUTES.blog) {
    return 'Blog | Buzz Interactive';
  }
  if (path.startsWith(`${APP_ROUTES.blog}/`)) {
    const rawId = path.slice(`${APP_ROUTES.blog}/`.length);
    let blogId = rawId;
    try {
      blogId = decodeURIComponent(rawId);
    } catch {
      blogId = rawId;
    }
    const post = findBlogPostById(blogId);
    if (post) {
      return `${post.title} | Buzz Interactive`;
    }
    return 'Article Not Found | Buzz Interactive';
  }
  if (path === APP_ROUTES.contact || path === '/contact') {
    return 'Contact Us | Buzz Interactive';
  }

  return 'Page Not Found | Buzz Interactive';
}
