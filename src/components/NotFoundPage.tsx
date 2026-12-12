import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_ROUTES } from '../utils/routes';

interface NotFoundPageProps {
  title?: string;
  description?: string;
  backTo?: string;
  backLabel?: string;
}

export function NotFoundPage({
  title = 'We couldn’t find that page.',
  description = 'The route you requested may have moved or doesn’t exist. Explore our services, case studies, or head back to the homepage.',
  backTo = APP_ROUTES.home,
  backLabel = 'Back to Home',
}: NotFoundPageProps) {
  return (
    <section className="w-full bg-white py-20 text-black md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-11">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#ff5c00]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5c00]" aria-hidden="true" />
            <span>404 — Route Not Found</span>
          </div>

          <h1 className="mt-5 text-[clamp(2.5rem,6vw,5.25rem)] font-normal leading-[1.08] tracking-[-0.025em] text-black">
            {title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-black/65 md:text-lg">
            {description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to={backTo}
              className="inline-flex items-center gap-2.5 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#ff5c00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{backLabel}</span>
            </Link>

            <Link
              to={APP_ROUTES.services}
              className="inline-flex items-center gap-2 rounded-full border border-black/20 px-6 py-3.5 text-sm font-normal text-black transition-colors duration-200 hover:border-black hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
            >
              <span>All Services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to={APP_ROUTES.work}
              className="inline-flex items-center gap-2 rounded-full border border-black/20 px-6 py-3.5 text-sm font-normal text-black transition-colors duration-200 hover:border-black hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
            >
              <span>Case Studies</span>
            </Link>

            <Link
              to={APP_ROUTES.blog}
              className="inline-flex items-center gap-2 rounded-full border border-black/20 px-6 py-3.5 text-sm font-normal text-black transition-colors duration-200 hover:border-black hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
            >
              <span>Blog</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
