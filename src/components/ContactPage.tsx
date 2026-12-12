import { type FormEvent, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ContactFooter } from './ContactFooter';
import {
  CONTACT_NEED_OPTIONS,
  CONTACT_PAGE_BUDGET_OPTIONS,
  HEAR_ABOUT_OPTIONS,
  computeLeadScrollProgress,
  computeSplitWordMaskScales,
  mapContactNeedsToInterests,
  mapInterestOptionsToContactNeeds,
  splitWordsForMask,
  toggleContactNeedOption,
  validateContactPageForm,
  type ContactNeedOption,
  type ContactPageBudgetOption,
  type ContactPageFormState,
  type ContactPageValidationResult,
  type InterestOption,
} from '../utils/agencyData';
import { useSectionTitleObserver } from '../hooks/useSectionTitleObserver';

interface ContactPageProps {
  selectedInterests: InterestOption[];
  onChangeInterests: (interests: InterestOption[]) => void;
  onOpenLegalModal: (type: 'privacy' | 'terms' | 'careers') => void;
}

const LEAD_WORDS = splitWordsForMask(
  "Give us the full scoop – we're ready to jump in as soon as possible!"
);

const EMPTY_CONTACT_PAGE_FORM: Omit<ContactPageFormState, 'needs'> = {
  budget: '',
  companyName: '',
  fullName: '',
  email: '',
  phone: '',
  designation: '',
  referralSource: '',
  projectDetails: '',
};

interface ContactFormRowProps {
  delayMs?: number;
  withTopLine?: boolean;
  children: ReactNode;
}

function ContactFormRow({ delayMs = 0, withTopLine = true, children }: ContactFormRowProps) {
  const { titleRef: rowRef, isVisible } = useSectionTitleObserver<HTMLDivElement>({
    threshold: 0.08,
    rootMargin: '0px 0px -24px 0px',
  });

  return (
    <div ref={rowRef} data-row-revealed={isVisible} className="relative">
      {withTopLine ? (
        <span
          aria-hidden="true"
          style={{ transitionDelay: `${delayMs}ms` }}
          className={`block h-px w-full origin-left bg-[#c3c3c3] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
            isVisible ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      ) : null}
      <div
        style={{ transitionDelay: `${delayMs}ms` }}
        className={`grid grid-cols-1 items-start gap-[13.3px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform md:grid-cols-[314fr_449fr_561fr] md:gap-[13.7px] ${
          withTopLine ? 'py-[26.6px] md:pt-[34.2px] md:pb-[61.5px]' : 'pt-[11.4px] md:pt-[34.2px]'
        } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
      >
        {children}
      </div>
    </div>
  );
}

export function ContactPage({
  selectedInterests,
  onChangeInterests,
  onOpenLegalModal,
}: ContactPageProps) {
  const location = useLocation();
  const routeState = location.state as { prefillEmail?: string } | null;
  const [formValues, setFormValues] = useState(() => ({
    ...EMPTY_CONTACT_PAGE_FORM,
    email: routeState?.prefillEmail ?? '',
  }));

  useEffect(() => {
    if (routeState?.prefillEmail) {
      setFormValues((prev) =>
        prev.email === '' ? { ...prev, email: routeState.prefillEmail ?? '' } : prev
      );
    }
  }, [routeState?.prefillEmail]);
  const [errors, setErrors] = useState<ContactPageValidationResult['errors']>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    fullName: string;
    companyName: string;
    needs: ContactNeedOption[];
    budget: ContactPageBudgetOption | '';
  } | null>(null);
  const [maskScales, setMaskScales] = useState<number[]>(() => LEAD_WORDS.map(() => 1));

  const leadParagraphRef = useRef<HTMLParagraphElement | null>(null);

  const selectedNeeds = useMemo(
    () => mapInterestOptionsToContactNeeds(selectedInterests),
    [selectedInterests]
  );

  const { titleRef: heroTitleRef, isVisible: heroRevealed } =
    useSectionTitleObserver<HTMLHeadingElement>({ threshold: 0.05, rootMargin: '0px' });

  useEffect(() => {
    const el = leadParagraphRef.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setMaskScales(LEAD_WORDS.map(() => 0));
      return;
    }

    let rafId = 0;

    const updateMasks = () => {
      rafId = 0;
      const target = leadParagraphRef.current;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const progress = computeLeadScrollProgress(rect.top, window.innerHeight);
      setMaskScales(computeSplitWordMaskScales(LEAD_WORDS.length, progress));
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateMasks);
    };

    updateMasks();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const handleToggleNeed = (option: ContactNeedOption) => {
    const nextNeeds = toggleContactNeedOption(selectedNeeds, option);
    onChangeInterests(mapContactNeedsToInterests(nextNeeds));
    if (errors.needs) {
      setErrors((prev) => ({ ...prev, needs: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const state: ContactPageFormState = {
      ...formValues,
      needs: selectedNeeds,
    };
    const result = validateContactPageForm(state);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmittedSummary({
      fullName: formValues.fullName.trim(),
      companyName: formValues.companyName.trim(),
      needs: [...selectedNeeds],
      budget: formValues.budget,
    });
    setFormValues(EMPTY_CONTACT_PAGE_FORM);
  };

  const renderFieldError = (message?: string) => {
    if (!message) return null;
    return (
      <div
        role="alert"
        className="mt-3 flex items-center gap-2 text-[13.3px] font-normal leading-snug text-[#ff490c]"
      >
        <img
          src="/official/images/exclamation.webp"
          alt=""
          aria-hidden="true"
          className="h-3.8 w-3.8 shrink-0 object-contain"
          referrerPolicy="no-referrer"
        />
        <span>{message}</span>
      </div>
    );
  };

  return (
    <div className="w-full bg-white text-black">
      <section className="mx-auto max-w-[1440px] px-5 pt-[44px] pb-[40px] md:px-[43.2px] md:pt-[72px] md:pb-[72px]">
        {/* Hero Headline matching live "Contact" skew-up reveal */}
        <div className="mb-[48px] md:mb-[144px]">
          <h1
            ref={heroTitleRef}
            data-title-revealed={heroRevealed}
            className="text-[48px] font-normal leading-[1.2] tracking-normal text-black md:text-[clamp(64px,7.75vw,111.6px)]"
          >
            <span className="inline-block overflow-hidden pb-[0.3em] -mb-[0.4em] -mt-[0.2em] pt-[0.2em] align-bottom">
              <span
                className={`inline-block transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                  heroRevealed
                    ? 'translate-y-0 skew-x-0 opacity-100'
                    : 'translate-y-full -skew-x-6 opacity-0'
                }`}
              >
                Contact
              </span>
            </span>
          </h1>
        </div>

        {/* Lead Paragraph with live scroll-scrubbed per-word .line-mask white/80 wipe */}
        <p
          ref={leadParagraphRef}
          className="max-w-[1218px] text-[28px] font-normal leading-[1.3] tracking-normal text-black md:text-[clamp(36px,4.75vw,68.4px)]"
        >
          {LEAD_WORDS.map((word, idx) => (
            <span
              key={`cp-lead-${word}-${idx}`}
              className="relative mr-[0.25em] inline-block align-bottom"
            >
              <span className="relative z-[1] inline-block">{word}</span>
              <span
                aria-hidden="true"
                data-word-mask={idx}
                style={{ transform: `scaleX(${maskScales[idx] ?? 0})` }}
                className="pointer-events-none absolute top-0 right-0 z-[2] h-[105%] w-[105%] origin-right bg-white/80 transition-transform duration-150 ease-out will-change-transform"
              />
            </span>
          ))}
        </p>

        {/* Contact Form / Confirmation */}
        {submittedSummary ? (
          <div
            role="status"
            className="mt-[38px] border-t border-[#c3c3c3] pt-[38px] pb-[45.6px] md:mt-[53.2px] md:pt-[53.2px]"
          >
            <span className="text-[13.3px] font-normal uppercase tracking-[0.16em] text-[#ff490c]">
              Request Submitted
            </span>
            <h2 className="mt-4 text-[28.5px] font-normal leading-[1.2] text-black md:text-[45.6px]">
              Thank you, {submittedSummary.fullName}. We’ve received your request for{' '}
              {submittedSummary.companyName}.
            </h2>
            <p className="mt-4 max-w-2xl text-[17.1px] font-normal leading-[1.5] text-black/70">
              Selected scope: <span className="text-black">{submittedSummary.needs.join(', ')}</span>
              {submittedSummary.budget ? (
                <>
                  {' '}
                  · Budget tier: <span className="text-black">{submittedSummary.budget}</span>
                </>
              ) : null}
              . Our team will follow up within one business day.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedSummary(null)}
              className="mt-8 inline-flex h-[55.1px] cursor-pointer items-center justify-center rounded-[20.5px] bg-black px-[30.4px] text-[17.1px] font-normal text-white transition-transform duration-200 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00]"
            >
              Send Another Request
            </button>
          </div>
        ) : (
          <form
            aria-label="Website Form"
            onSubmit={handleSubmit}
            noValidate
            className="mt-[34.2px] md:mt-[45.6px]"
          >
            {/* 01. What do you need: */}
            <ContactFormRow delayMs={0}>
              <div className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]">
                01.
              </div>
              <div
                id="cp-needs-label"
                className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]"
              >
                What do you need:
              </div>
              <div>
                <div
                  role="group"
                  aria-labelledby="cp-needs-label"
                  className="grid grid-cols-2 gap-[11.4px] sm:grid-cols-3 md:gap-[13.7px]"
                >
                  {CONTACT_NEED_OPTIONS.map((option) => {
                    const checked = selectedNeeds.includes(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        data-checked={checked}
                        onClick={() => handleToggleNeed(option)}
                        className="buzz-cf-pill flex h-[45.6px] cursor-pointer items-center justify-center whitespace-nowrap rounded-[58.9px] border border-black bg-transparent px-[13.7px] text-[15.2px] font-normal leading-[17.1px] text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00] md:h-[46.6px] md:text-[17.1px]"
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {renderFieldError(errors.needs)}
              </div>
            </ContactFormRow>

            {/* 02. Project Budget ($) */}
            <ContactFormRow delayMs={70}>
              <div className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]">
                02.
              </div>
              <div
                id="cp-budget-label"
                className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]"
              >
                Project Budget ($)
              </div>
              <div>
                <div
                  role="radiogroup"
                  aria-labelledby="cp-budget-label"
                  className="grid grid-cols-2 gap-[11.4px] sm:grid-cols-3 md:gap-[13.7px]"
                >
                  {CONTACT_PAGE_BUDGET_OPTIONS.map((option) => {
                    const checked = formValues.budget === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        data-checked={checked}
                        onClick={() => {
                          setFormValues((prev) => ({ ...prev, budget: option }));
                          if (errors.budget) {
                            setErrors((prev) => ({ ...prev, budget: undefined }));
                          }
                        }}
                        className="buzz-cf-pill flex h-[45.6px] cursor-pointer items-center justify-center whitespace-nowrap rounded-[58.9px] border border-black bg-transparent px-[13.7px] text-[14.25px] font-normal leading-[17.1px] text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00] md:h-[46.6px] md:text-[17.1px]"
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {renderFieldError(errors.budget)}
              </div>
            </ContactFormRow>

            {/* 03. Your Company */}
            <ContactFormRow delayMs={140}>
              <div className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]">
                03.
              </div>
              <label
                htmlFor="cp-company"
                className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]"
              >
                Your Company
              </label>
              <div>
                <input
                  id="cp-company"
                  name="Company-name"
                  type="text"
                  placeholder="Company name"
                  value={formValues.companyName}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, companyName: e.target.value }));
                    if (errors.companyName) {
                      setErrors((prev) => ({ ...prev, companyName: undefined }));
                    }
                  }}
                  className="h-[36.1px] w-full border-0 bg-transparent p-0 text-[17.1px] font-normal leading-[30.8px] text-black placeholder:text-[#c2c2c2] focus:outline-none md:text-[20.5px]"
                />
                {renderFieldError(errors.companyName)}
              </div>
            </ContactFormRow>

            {/* 04. Your Name */}
            <ContactFormRow delayMs={0}>
              <div className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]">
                04.
              </div>
              <label
                htmlFor="cp-fullname"
                className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]"
              >
                Your Name
              </label>
              <div>
                <input
                  id="cp-fullname"
                  name="Name"
                  type="text"
                  placeholder="Full name"
                  value={formValues.fullName}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, fullName: e.target.value }));
                    if (errors.fullName) {
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }
                  }}
                  className="h-[36.1px] w-full border-0 bg-transparent p-0 text-[17.1px] font-normal leading-[30.8px] text-black placeholder:text-[#c2c2c2] focus:outline-none md:text-[20.5px]"
                />
                {renderFieldError(errors.fullName)}
              </div>
            </ContactFormRow>

            {/* 05. Your E-mail */}
            <ContactFormRow delayMs={70}>
              <div className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]">
                05.
              </div>
              <label
                htmlFor="cp-email"
                className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]"
              >
                Your E-mail
              </label>
              <div>
                <input
                  id="cp-email"
                  name="Email"
                  type="email"
                  placeholder="Email address"
                  value={formValues.email}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  className="h-[36.1px] w-full border-0 bg-transparent p-0 text-[17.1px] font-normal leading-[30.8px] text-black placeholder:text-[#c2c2c2] focus:outline-none md:text-[20.5px]"
                />
                {renderFieldError(errors.email)}
              </div>
            </ContactFormRow>

            {/* 06. Your Phone */}
            <ContactFormRow delayMs={140}>
              <div className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]">
                06.
              </div>
              <label
                htmlFor="cp-phone"
                className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]"
              >
                Your Phone
              </label>
              <div>
                <input
                  id="cp-phone"
                  name="Contact-Number"
                  type="tel"
                  placeholder="Contact number"
                  value={formValues.phone}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  className="h-[36.1px] w-full border-0 bg-transparent p-0 text-[17.1px] font-normal leading-[30.8px] text-black placeholder:text-[#c2c2c2] focus:outline-none md:text-[20.5px]"
                />
                {renderFieldError(errors.phone)}
              </div>
            </ContactFormRow>

            {/* 07. Your Designation */}
            <ContactFormRow delayMs={0}>
              <div className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]">
                07.
              </div>
              <label
                htmlFor="cp-designation"
                className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]"
              >
                Your Designation
              </label>
              <div>
                <input
                  id="cp-designation"
                  name="Designation"
                  type="text"
                  placeholder="Designation"
                  value={formValues.designation}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, designation: e.target.value }));
                    if (errors.designation) {
                      setErrors((prev) => ({ ...prev, designation: undefined }));
                    }
                  }}
                  className="h-[36.1px] w-full border-0 bg-transparent p-0 text-[17.1px] font-normal leading-[30.8px] text-black placeholder:text-[#c2c2c2] focus:outline-none md:text-[20.5px]"
                />
                {renderFieldError(errors.designation)}
              </div>
            </ContactFormRow>

            {/* 08. How did you hear about us */}
            <ContactFormRow delayMs={70}>
              <div className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]">
                08.
              </div>
              <label
                htmlFor="cp-referral"
                className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]"
              >
                How did you hear about us
              </label>
              <div>
                <div className="relative">
                  <select
                    id="cp-referral"
                    name="How-did-you-hear-about-us"
                    value={formValues.referralSource}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, referralSource: e.target.value }));
                      if (errors.referralSource) {
                        setErrors((prev) => ({ ...prev, referralSource: undefined }));
                      }
                    }}
                    className={`h-[36.1px] w-full cursor-pointer appearance-none border-0 bg-transparent pr-6 text-[17.1px] font-normal leading-[30.8px] focus:outline-none md:text-[20.5px] ${
                      formValues.referralSource === '' ? 'text-[#c2c2c2]' : 'text-black'
                    }`}
                  >
                    <option value="" className="text-black">
                      How did you hear about us
                    </option>
                    {HEAR_ABOUT_OPTIONS.map((source) => (
                      <option key={source} value={source} className="text-black">
                        {source}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 8"
                    fill="none"
                    className="pointer-events-none absolute right-0 top-1/2 h-2 w-3 -translate-y-1/2 text-[#a3a3a3]"
                  >
                    <path
                      d="M1 1.5L6 6.5L11 1.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                {renderFieldError(errors.referralSource)}
              </div>
            </ContactFormRow>

            {/* 09. Project Details */}
            <ContactFormRow delayMs={140}>
              <div className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]">
                09.
              </div>
              <label
                htmlFor="cp-details"
                className="text-[20.9px] font-normal leading-[30.8px] text-black md:text-[clamp(22.8px,2.14vw,30.8px)]"
              >
                Project Details
              </label>
              <div>
                <textarea
                  id="cp-details"
                  name="Message"
                  rows={5}
                  placeholder="We're all ears! Dive deep into your project with us. Share your goals, expectations, success criteria, concerns, constraints, and any flexibility you have. The more you give us on the challenge, the better we can understand how to assist you."
                  value={formValues.projectDetails}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, projectDetails: e.target.value }));
                    if (errors.projectDetails) {
                      setErrors((prev) => ({ ...prev, projectDetails: undefined }));
                    }
                  }}
                  className="min-h-[142.5px] w-full resize-y border-0 bg-transparent p-0 text-[17.1px] font-normal leading-[1.65] text-black placeholder:text-[#c2c2c2] focus:outline-none md:h-[188px] md:text-[20.5px] md:leading-[35.9px]"
                />
                {renderFieldError(errors.projectDetails)}
              </div>
            </ContactFormRow>

            {/* Submit Request CTA with white expanding .button-bg + orange icon scale + text flip */}
            <ContactFormRow withTopLine={false} delayMs={70}>
              <div className="hidden md:block" aria-hidden="true" />
              <div className="hidden md:block" aria-hidden="true" />
              <div className="flex justify-start">
                <button
                  type="submit"
                  data-cursor="on-orange"
                  className="group relative inline-flex h-[62.7px] min-w-[256.5px] cursor-pointer items-center justify-center gap-[23.9px] overflow-hidden rounded-[20.5px] border border-black bg-black py-[15px] pr-[27.4px] pl-[34.2px] text-[18.05px] font-normal leading-[20.5px] text-white transition-transform duration-300 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5c00] md:text-[20.5px]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-12 z-[1] h-10 w-10 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[15] group-focus-visible:scale-[15]"
                  />
                  <span className="relative z-[2] flex shrink-0 items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="31"
                      viewBox="0 0 37 44"
                      fill="none"
                      aria-hidden="true"
                      className="h-[31.35px] w-[23.75px] text-[#ff490c] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-125 group-hover:rotate-[10deg] group-focus-visible:scale-125"
                    >
                      <path
                        d="M36.9011 30.2478C37.0651 28.8835 37.0241 27.5045 36.7856 26.1475C36.5284 24.706 36.029 23.4078 35.2984 22.2936L35.2686 22.2458C34.5269 21.1757 33.7219 20.2379 32.8758 19.462C32.0372 18.6934 31.1538 18.0278 30.2519 17.4799C29.3201 16.9172 28.3548 16.4723 27.382 16.1523C26.5024 15.8655 25.6526 15.6338 24.8065 15.461H24.7953C24.5121 15.4058 24.2251 15.358 23.9418 15.3212C23.4461 15.2514 23.1665 14.9866 23.0473 14.8358C22.9094 14.6593 22.764 14.3725 22.8609 13.99C23.0734 13.1516 23.2262 12.3241 23.3194 11.5298C23.4274 10.6178 23.4312 9.67639 23.3343 8.72395C23.2262 7.68324 22.9392 6.67931 22.4807 5.74157C21.9888 4.74131 21.2694 3.84035 20.3414 3.06441C19.3909 2.27009 18.1759 1.65229 16.7297 1.22571L16.6925 1.21468C15.5408 0.894742 14.4413 0.747641 13.4238 0.773383C12.4062 0.802802 11.4446 0.968284 10.5725 1.27719C9.74506 1.5677 8.98099 1.95383 8.29892 2.42454C7.67648 2.85479 7.10622 3.33654 6.57324 3.87712C5.47 5.0355 4.56431 6.44763 3.87851 8.09143C2.61873 11.1731 1.64593 14.2327 0.978774 17.2004C0.710418 18.4728 0.475609 19.8077 0.281797 21.1683C0.0805305 22.5804 -0.0163756 24.0146 0.00226023 25.4231C0.0171689 26.8573 0.16626 28.2694 0.438343 29.619C0.732788 31.0679 1.25086 32.4322 1.9702 33.6568C2.82372 35.1609 4.06114 36.5877 5.65263 37.8969C7.20313 39.1766 9.0108 40.2688 11.0197 41.1514C12.5628 41.828 14.2288 42.3502 15.9843 42.7143C16.5136 42.8246 17.054 42.9165 17.5982 42.9974C19.9836 43.3431 22.4211 43.3026 24.8512 42.8761C25.865 42.729 26.9086 42.4385 27.9522 42.0119C28.8542 41.6625 29.827 41.1477 30.8445 40.4821C31.9105 39.7834 32.9429 38.8383 33.9045 37.6762C34.7245 36.698 35.3991 35.5286 35.9172 34.1974C36.4166 32.914 36.7483 31.5864 36.9086 30.2478H36.9011Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                  <span className="relative z-[2] text-white transition-colors duration-300 group-hover:text-black group-focus-visible:text-black">
                    Submit Request
                  </span>
                </button>
              </div>
            </ContactFormRow>
          </form>
        )}
      </section>

      <ContactFooter
        selectedInterests={selectedInterests}
        onChangeInterests={onChangeInterests}
        onOpenLegalModal={onOpenLegalModal}
        showFormSection={false}
        showPlaygroundSection={false}
        compactTopPadding
      />
    </div>
  );
}

