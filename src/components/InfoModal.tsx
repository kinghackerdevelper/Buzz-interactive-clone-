import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BLOG_ARTICLES } from '../utils/agencyData';

export type ActiveInfoModal = 'blog' | 'privacy' | 'terms' | 'careers' | null;

interface InfoModalProps {
  modalType: ActiveInfoModal;
  onClose: () => void;
  onStartProject: () => void;
}

export function InfoModal({ modalType, onClose, onStartProject }: InfoModalProps) {
  useEffect(() => {
    if (!modalType) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalType, onClose]);

  if (!modalType) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-[28px] bg-white p-6 text-black shadow-2xl md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-5">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#ff5c00]">
              {modalType === 'blog' && 'Editorial & Insights'}
              {modalType === 'privacy' && 'Legal Notice'}
              {modalType === 'terms' && 'Agency Terms'}
              {modalType === 'careers' && 'Join The Crew'}
            </span>
            <h2 id="info-modal-title" className="mt-2 text-2xl font-normal md:text-3xl">
              {modalType === 'blog' && 'Buzz Interactive Journal'}
              {modalType === 'privacy' && 'Privacy Policy'}
              {modalType === 'terms' && 'Terms Of Use'}
              {modalType === 'careers' && 'Careers at Buzz Interactive'}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/15 text-black transition-colors hover:bg-black hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {modalType === 'blog' && (
            <div className="space-y-6">
              {BLOG_ARTICLES.map((article) => (
                <article
                  key={article.id}
                  className="rounded-2xl border border-black/10 bg-[#f7f7f7] p-6"
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#ff5c00]">
                    <span>{article.category}</span>
                    <span className="text-black/40">&bull;</span>
                    <span className="text-black/60">{article.readTime}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-normal text-black">{article.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-black/75">{article.excerpt}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-black/70">
                    {article.highlights.map((pt) => (
                      <li key={pt}>&bull; {pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {modalType === 'privacy' && (
            <div className="space-y-4 text-sm leading-relaxed text-black/80">
              <p>
                Buzz Interactive respects your privacy. Information submitted through our project brief form (name, business email, phone number, company, and scope details) is used solely to evaluate and respond to your agency inquiry.
              </p>
              <p>
                We never sell client contact lists or share confidential product concepts with third parties. Inquiries may be routed to our Lahore, Kuala Lumpur, or United States teams depending on time zone alignment.
              </p>
              <p>
                To request deletion of inquiry records, email us directly at{' '}
                <a href="mailto:us@buzzinteractive.co" className="text-[#ff5c00] underline">
                  us@buzzinteractive.co
                </a>
                .
              </p>
            </div>
          )}

          {modalType === 'terms' && (
            <div className="space-y-4 text-sm leading-relaxed text-black/80">
              <p>
                All brand identities, 3D motion reels, case study previews, and interactive experiences showcased on Buzz Interactive remain the intellectual property of Buzz Interactive or our respective client partners.
              </p>
              <p>
                Project timelines, milestone billing, and deliverables are governed by each statement of work signed prior to sprint kickoff.
              </p>
            </div>
          )}

          {modalType === 'careers' && (
            <div className="space-y-5 text-sm leading-relaxed text-black/80">
              <p>
                We hire builders, motion designers, Webflow specialists, React / React Native engineers, and performance marketers who refuse to ship generic work.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-black/10 bg-[#f7f7f7] p-5">
                  <div className="text-base font-medium text-black">Senior Motion &amp; 3D Designer</div>
                  <div className="mt-1 text-xs text-black/60">Lahore / Hybrid &bull; Full-Time</div>
                </div>
                <div className="rounded-2xl border border-black/10 bg-[#f7f7f7] p-5">
                  <div className="text-base font-medium text-black">Full-Stack MERN &amp; Webflow Engineer</div>
                  <div className="mt-1 text-xs text-black/60">Kuala Lumpur / Remote &bull; Full-Time</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartProject();
                }}
                className="cursor-pointer rounded-full bg-[#ff5c00] px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
              >
                Introduce Yourself via Contact Form
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
