import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import {
  NAV_SERVICE_GROUPS,
  reduceServicesMenuState,
  type InterestOption,
  type ServicesMenuTrigger,
} from '../utils/agencyData';
import { APP_ROUTES, isNavPathActive } from '../utils/routes';

interface NavbarProps {
  onSelectInterest?: (interest: InterestOption) => void;
  onNavigate?: (page: string) => void;
  onSelectService?: (serviceId: string) => void;
}

const labelToServiceId = (label: string): string => {
  const l = label.toLowerCase();
  if (l.includes('website')) return 'web-dev-services';
  if (l.includes('ui/ux')) return 'ui-ux-services';
  if (l.includes('mobile')) return 'mobile-app-services';
  if (l.includes('ecommerce')) return 'ecommerce-services';
  if (l.includes('software')) return 'software-dev-services';
  if (l.includes('product')) return 'software-dev-services';
  if (l.includes('graphic')) return 'design-services';
  if (l.includes('quality') || l.includes('testing')) return 'testing-services';
  if (l.includes('sem')) return 'sem-services';
  if (l.includes('seo')) return 'seo-services';
  if (l.includes('social')) return 'social-media-services';
  if (l.includes('enterprise')) return 'enterprise-services';
  return 'web-dev-services';
};

export function Navbar(_props: NavbarProps) {
  const location = useLocation();
  const [servicesTrigger, setServicesTrigger] = useState<ServicesMenuTrigger>('closed');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const servicesOpen = servicesTrigger !== 'closed';
  const servicesRouteActive = isNavPathActive(location.pathname, 'services');
  const blogRouteActive = isNavPathActive(location.pathname, 'blog');

  const closeAllMenus = () => {
    setServicesTrigger('closed');
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  useEffect(() => {
    closeAllMenus();
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesTrigger((prev) => reduceServicesMenuState(prev, 'dismiss'));
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setServicesTrigger((prev) => reduceServicesMenuState(prev, 'dismiss'));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  const closeHoverServices = () => {
    setServicesTrigger((prev) => reduceServicesMenuState(prev, 'hover-leave'));
  };

  const desktopNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `cursor-pointer whitespace-nowrap shrink-0 rounded-full border px-[0.675rem] py-[0.45rem] text-[0.855rem] font-normal text-black transition-colors duration-200 xl:px-[0.785rem] ${
      isActive ? 'border-black' : 'border-transparent hover:border-black'
    }`;

  return (
    <header
      ref={headerRef}
      id="navbar"
      className="relative z-50 w-full bg-white"
      onMouseLeave={closeHoverServices}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-7 px-5 py-3.5 md:px-11 md:py-[1.125rem]">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to={APP_ROUTES.home}
          onMouseEnter={closeHoverServices}
          onClick={closeAllMenus}
          aria-label="Buzz Interactive home"
          className="cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5c00]"
        >
          <img
            src="/assets/aistudio/image_7e4ba1ce.png"
            alt="Buzz Interactive"
            className="h-[2.05rem] w-auto object-contain md:h-[2.25rem]"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Zone 2: Concise single-line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1.5 lg:flex xl:gap-[1.125rem]"
        >
          <NavLink
            to={APP_ROUTES.about}
            onMouseEnter={closeHoverServices}
            onClick={closeAllMenus}
            className={desktopNavLinkClass}
          >
            About Us
          </NavLink>
          <NavLink
            to={APP_ROUTES.work}
            onMouseEnter={closeHoverServices}
            onClick={closeAllMenus}
            className={desktopNavLinkClass}
          >
            Case Studies
          </NavLink>

          <button
            type="button"
            aria-expanded={servicesOpen}
            aria-controls="services-mega-menu"
            aria-haspopup="true"
            onMouseEnter={() =>
              setServicesTrigger((prev) => reduceServicesMenuState(prev, 'hover-enter'))
            }
            onClick={() =>
              setServicesTrigger((prev) => reduceServicesMenuState(prev, 'click'))
            }
            className={`cursor-pointer flex items-center gap-[0.45rem] whitespace-nowrap shrink-0 rounded-full border px-[0.675rem] py-[0.45rem] text-[0.855rem] font-normal text-black transition-colors duration-200 xl:px-[0.785rem] ${
              servicesOpen || servicesRouteActive
                ? 'border-black'
                : 'border-transparent hover:border-black'
            }`}
          >
            <span>Services</span>
            <img
              src="/official/images/down.webp"
              alt=""
              aria-hidden="true"
              className={`h-[0.675rem] w-[0.675rem] object-contain transition-transform duration-200 ${
                servicesOpen ? 'rotate-180' : ''
              }`}
              referrerPolicy="no-referrer"
            />
          </button>

          <NavLink
            to={APP_ROUTES.blog}
            onMouseEnter={closeHoverServices}
            onClick={closeAllMenus}
            className={() => desktopNavLinkClass({ isActive: blogRouteActive })}
          >
            Blog
          </NavLink>

          <NavLink
            to={APP_ROUTES.contact}
            onMouseEnter={closeHoverServices}
            onClick={closeAllMenus}
            className={desktopNavLinkClass}
          >
            Contact Us
          </NavLink>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            to={APP_ROUTES.contact}
            onMouseEnter={closeHoverServices}
            onClick={closeAllMenus}
            className="cursor-pointer group hidden items-center gap-[0.56rem] whitespace-nowrap shrink-0 rounded-full border border-black/15 px-[0.9rem] py-[0.45rem] text-[0.855rem] font-medium text-black transition-all duration-200 hover:border-[#ff5c00] hover:text-[#ff5c00] lg:inline-flex"
          >
            <span className="relative flex h-[1.35rem] w-[1.35rem] items-center justify-center">
              <img
                src="/official/images/nav-letswork-icon.svg"
                alt=""
                aria-hidden="true"
                className="h-[1.125rem] w-[1.125rem] rotate-[20deg] scale-0 object-contain opacity-0 transition-all duration-300 ease-out group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <span
                aria-hidden="true"
                className="absolute h-[0.5625rem] w-[0.5625rem] rounded-full bg-[#ff5c00] transition-all duration-300 ease-out group-hover:scale-0 group-hover:opacity-0"
              />
            </span>
            <span>Lets Work</span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-black lg:hidden"
          >
            {mobileOpen ? <X className="h-[1.125rem] w-[1.125rem]" /> : <Menu className="h-[1.125rem] w-[1.125rem]" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Popup Mega Menu */}
      {servicesOpen && (
        <div
          id="services-mega-menu"
          role="region"
          aria-label="Services menu"
          className="absolute left-0 right-0 top-full z-50 hidden px-6 pt-2 lg:block"
        >
          <div className="mx-auto w-full max-w-[780px] rounded-[24px] bg-black px-[34px] pt-[30px] pb-[28px] text-white shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
            <div className="grid grid-cols-[1.28fr_0.82fr_1fr] gap-[28px]">
              {NAV_SERVICE_GROUPS.map((group) => (
                <div key={group.category} className="space-y-[18px]">
                  <div className="text-[26px] leading-[1.15] font-normal tracking-[-0.02em] text-white">
                    {group.category}
                  </div>
                  <div className="flex flex-col gap-[12px]">
                    {group.items.map((item) => {
                      const sId = labelToServiceId(item.label);
                      return (
                        <Link
                          key={item.label}
                          to={APP_ROUTES.serviceDetail(sId)}
                          onClick={closeAllMenus}
                          className="buzz-dropdown-link group flex cursor-pointer items-center gap-[10px] text-left text-[15px] leading-[1.35] font-normal text-white hover:text-white"
                        >
                          <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center">
                            <img
                              src={item.icon}
                              alt=""
                              aria-hidden="true"
                              className="h-[16px] w-[16px] object-contain"
                              referrerPolicy="no-referrer"
                            />
                          </span>
                          <span className="text-track">
                            <span className="text-original">{item.label}</span>
                            <span className="text-clone" aria-hidden="true">
                              {item.label}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-[2px] flex justify-end">
              <Link
                to={APP_ROUTES.services}
                onClick={closeAllMenus}
                className="cursor-pointer border-b border-white pb-[1px] text-[25px] leading-[1.15] font-normal tracking-[-0.015em] text-white transition-colors duration-200 hover:border-[#ff5c00] hover:text-[#ff5c00]"
              >
                Explore All Services
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-74px)] overflow-y-auto border-t border-black/10 bg-white px-5 py-6 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            <NavLink
              to={APP_ROUTES.about}
              onClick={closeAllMenus}
              className={({ isActive }) =>
                `cursor-pointer py-2 text-left text-lg font-normal ${isActive ? 'text-[#ff5c00]' : 'text-black'}`
              }
            >
              About Us
            </NavLink>
            <NavLink
              to={APP_ROUTES.work}
              onClick={closeAllMenus}
              className={({ isActive }) =>
                `cursor-pointer py-2 text-left text-lg font-normal ${isActive ? 'text-[#ff5c00]' : 'text-black'}`
              }
            >
              Case Studies
            </NavLink>
            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`cursor-pointer flex w-full items-center justify-between py-2 text-left text-lg font-normal ${
                  servicesRouteActive ? 'text-[#ff5c00]' : 'text-black'
                }`}
              >
                <span>Services</span>
                <img
                  src="/official/images/down.webp"
                  alt=""
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 object-contain transition-transform duration-200 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  referrerPolicy="no-referrer"
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-2 space-y-5 rounded-[20px] bg-black p-5 text-white">
                  {NAV_SERVICE_GROUPS.map((group) => (
                    <div key={group.category} className="space-y-2.5">
                      <div className="text-[18px] font-normal text-white">{group.category}</div>
                      <div className="flex flex-col gap-2.5">
                        {group.items.map((item) => {
                          const sId = labelToServiceId(item.label);
                          return (
                            <Link
                              key={item.label}
                              to={APP_ROUTES.serviceDetail(sId)}
                              onClick={closeAllMenus}
                              className="flex cursor-pointer items-center gap-2.5 text-left text-[14px] font-normal text-white hover:text-[#ff5c00]"
                            >
                              <img
                                src={item.icon}
                                alt=""
                                aria-hidden="true"
                                className="h-4 w-4 shrink-0 object-contain"
                                referrerPolicy="no-referrer"
                              />
                              <span>{item.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  <div className="pt-1">
                    <Link
                      to={APP_ROUTES.services}
                      onClick={closeAllMenus}
                      className="cursor-pointer border-b border-white pb-[1px] text-[18px] font-normal text-white hover:border-[#ff5c00] hover:text-[#ff5c00]"
                    >
                      Explore All Services
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <NavLink
              to={APP_ROUTES.blog}
              onClick={closeAllMenus}
              className={() =>
                `cursor-pointer py-2 text-left text-lg font-normal ${blogRouteActive ? 'text-[#ff5c00]' : 'text-black'}`
              }
            >
              Blog
            </NavLink>
            <NavLink
              to={APP_ROUTES.contact}
              onClick={closeAllMenus}
              className={({ isActive }) =>
                `cursor-pointer py-2 text-left text-lg font-normal ${isActive ? 'text-[#ff5c00]' : 'text-black'}`
              }
            >
              Contact Us
            </NavLink>
            <Link
              to={APP_ROUTES.contact}
              onClick={closeAllMenus}
              className="cursor-pointer mt-2 inline-flex items-center justify-center rounded-full bg-[#ff5c00] px-6 py-3.5 text-base font-medium text-white"
            >
              Lets Work
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
