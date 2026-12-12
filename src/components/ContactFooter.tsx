import { type FormEvent, useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import {
  BUDGET_OPTIONS,
  HEAR_ABOUT_OPTIONS,
  INTEREST_OPTIONS,
  OFFICES,
  computeTitleStaggerDelay,
  splitWordsForMask,
  type BudgetOption,
  type ContactFormState,
  type ContactValidationResult,
  type InterestOption,
  toggleInterestOption,
  validateContactForm,
} from '../utils/agencyData';
import { useSectionTitleObserver } from '../hooks/useSectionTitleObserver';
import { LottiePlayer } from './LottiePlayer';

interface ContactFooterProps {
  selectedInterests: InterestOption[];
  onChangeInterests: (next: InterestOption[]) => void;
  onOpenLegalModal: (type: 'privacy' | 'terms' | 'careers') => void;
  showFormSection?: boolean;
  showPlaygroundSection?: boolean;
  compactTopPadding?: boolean;
}

const EMPTY_FORM: Omit<ContactFormState, 'interests'> = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  designation: '',
  referralSource: '',
  message: '',
  budget: '',
};

const MATTER_SPRITES = [
  { src: '/official/images/matter-0.png', width: 366, height: 405, label: 'B' },
  { src: '/official/images/matter-1.png', width: 366, height: 405, label: 'U' },
  { src: '/official/images/matter-2.png', width: 366, height: 405, label: 'Z' },
  { src: '/official/images/matter-3.png', width: 410, height: 420, label: 'Z' },
];

export function ContactFooter({
  selectedInterests,
  onChangeInterests,
  onOpenLegalModal,
  showFormSection = true,
  showPlaygroundSection = true,
  compactTopPadding = false,
}: ContactFooterProps) {
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactValidationResult['errors']>({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<{
    name: string;
    interests: InterestOption[];
    budget: BudgetOption | '';
  } | null>(null);

  const physicsHostRef = useRef<HTMLDivElement | null>(null);
  const [dropCount, setDropCount] = useState(0);
  const { titleRef: contactTitleRef, isVisible: isTitleVisible } =
    useSectionTitleObserver<HTMLHeadingElement>();
  const { titleRef: inputsRef, isVisible: isInputsVisible } = useSectionTitleObserver<HTMLDivElement>({ threshold: 0.1 });
  const { titleRef: messageRef, isVisible: isMessageVisible } = useSectionTitleObserver<HTMLDivElement>({ threshold: 0.1 });
  const { titleRef: interestsRef, isVisible: isInterestsVisible } = useSectionTitleObserver<HTMLFieldSetElement>({ threshold: 0.1 });
  const { titleRef: budgetRef, isVisible: isBudgetVisible } = useSectionTitleObserver<HTMLFieldSetElement>({ threshold: 0.1 });
  const { titleRef: submitRef, isVisible: isSubmitVisible } = useSectionTitleObserver<HTMLDivElement>({ threshold: 0.1 });
  const { titleRef: officesRef, isVisible: isOfficesVisible } = useSectionTitleObserver<HTMLDivElement>({ threshold: 0.1 });
  const { titleRef: playgroundRef, isVisible: isPlaygroundVisible } = useSectionTitleObserver<HTMLDivElement>({ threshold: 0.1 });
  const { titleRef: legalRef, isVisible: isLegalVisible } = useSectionTitleObserver<HTMLDivElement>({ threshold: 0.1 });

  // Interactive Matter.js physics playground spawning official b-u-z-z PNG letters
  useEffect(() => {
    if (!showPlaygroundSection) return;
    const container = physicsHostRef.current;
    if (!container) return;

    let isDisposed = false;
    let animationFrameId = 0;

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 300);

    const engine = Matter.Engine.create();
    engine.gravity.y = 0.85;

    const render = Matter.Render.create({
      element: container,
      engine,
      options: {
        width,
        height,
        wireframes: false,
        background: 'transparent',
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      },
    });

    const wallThickness = 60;
    const floor = Matter.Bodies.rectangle(
      width / 2,
      height + wallThickness / 2 - 12,
      width + 120,
      wallThickness,
      { isStatic: true, render: { visible: false } }
    );
    const leftWall = Matter.Bodies.rectangle(
      -wallThickness / 2,
      height / 2,
      wallThickness,
      height * 2,
      { isStatic: true, render: { visible: false } }
    );
    const rightWall = Matter.Bodies.rectangle(
      width + wallThickness / 2,
      height / 2,
      wallThickness,
      height * 2,
      { isStatic: true, render: { visible: false } }
    );
    const ceiling = Matter.Bodies.rectangle(
      width / 2,
      -wallThickness * 2,
      width + 120,
      wallThickness,
      { isStatic: true, render: { visible: false } }
    );

    const baseScale = width < 640 ? 0.31 : width < 1024 ? 0.44 : 0.54;
    const startX = width * 0.23;
    const stepX = width * 0.18;

    const letterBodies = MATTER_SPRITES.map((sprite, idx) => {
      const bw = sprite.width * baseScale;
      const bh = sprite.height * baseScale;
      const x = Math.min(Math.max(startX + idx * stepX, bw * 0.55), width - bw * 0.55);
      const y = 60 + (idx % 2) * 35;

      return Matter.Bodies.rectangle(x, y, bw * 0.94, bh * 0.94, {
        restitution: 0.55,
        friction: 0.18,
        frictionAir: 0.012,
        angle: (idx % 2 === 0 ? -1 : 1) * 0.1,
        chamfer: { radius: 28 },
        render: {
          sprite: {
            texture: sprite.src,
            xScale: baseScale,
            yScale: baseScale,
          },
        },
      });
    });

    const mouse = Matter.Mouse.create(render.canvas);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.22,
        render: { visible: false },
      },
    });

    // Keep mouse wheel scrolling working smoothly over the physics canvas
    const canvasEl = render.canvas;
    const mouseWheelHandler = (mouse as unknown as { mousewheel?: EventListener }).mousewheel;
    if (mouseWheelHandler) {
      canvasEl.removeEventListener('wheel', mouseWheelHandler);
      canvasEl.removeEventListener('mousewheel', mouseWheelHandler);
    }

    Matter.Composite.add(engine.world, [
      floor,
      leftWall,
      rightWall,
      ceiling,
      ...letterBodies,
      mouseConstraint,
    ]);

    render.mouse = mouse;
    Matter.Render.run(render);

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    const handleResize = () => {
      if (isDisposed || !container) return;
      const nextWidth = Math.max(container.clientWidth, 320);
      render.bounds.max.x = nextWidth;
      render.options.width = nextWidth;
      render.canvas.width = nextWidth * (render.options.pixelRatio || 1);
      render.canvas.style.width = `${nextWidth}px`;
      Matter.Body.setPosition(floor, { x: nextWidth / 2, y: height + wallThickness / 2 - 12 });
      Matter.Body.setPosition(rightWall, { x: nextWidth + wallThickness / 2, y: height / 2 });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      isDisposed = true;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      Matter.Render.stop(render);
      Matter.Runner.stop(runner);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
      if (render.canvas && render.canvas.parentNode) {
        render.canvas.parentNode.removeChild(render.canvas);
      }
    };
  }, [dropCount, showPlaygroundSection]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const state: ContactFormState = {
      ...formValues,
      interests: selectedInterests,
    };
    const result = validateContactForm(state);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmittedBrief({
      name: formValues.fullName.trim(),
      interests: [...selectedInterests],
      budget: formValues.budget,
    });
    setSubmitted(true);
    setFormValues(EMPTY_FORM);
  };

  const renderFieldError = (message?: string) => {
    if (!message) return null;
    return (
      <div className="mt-2 flex items-center gap-2 text-xs text-[#ff8a4c]">
        <img
          src="/official/images/exclamation.webp"
          alt=""
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 object-contain"
          referrerPolicy="no-referrer"
        />
        <span>{message}</span>
      </div>
    );
  };

  return (
    <footer
      id="contact"
      className={`relative w-full overflow-hidden bg-black text-white ${
        compactTopPadding
          ? 'mt-4 rounded-t-[36px] pt-16 md:mt-[72px] md:rounded-t-[86.4px] md:pt-[144px]'
          : 'mt-10 rounded-t-[36px] pt-16 md:rounded-t-[56px] md:pt-24'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-[43.2px]">
        {showFormSection && (
          <>
            {/* Contact Intro */}
            <div
              className={`mb-12 flex flex-col justify-between gap-6 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex-row md:items-end ${
                isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <div>
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#ff5c00]">
                  Start A Project
                </span>
                <h2
                  ref={contactTitleRef}
                  data-title-revealed={isTitleVisible}
                  className="mt-3 text-[clamp(2.4rem,5vw,4.5rem)] font-normal leading-[1.1] tracking-[-0.025em] text-white"
                >
                  {splitWordsForMask('Let’s build something people remember.').map((word, idx) => (
                    <span
                      key={`cf-h-${word}-${idx}`}
                      className="mr-[0.24em] -mb-[0.16em] -mt-[0.04em] inline-block overflow-hidden pb-[0.16em] pt-[0.04em] align-bottom"
                    >
                      <span
                        style={{ transitionDelay: `${computeTitleStaggerDelay(idx, 25)}ms` }}
                        className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                          isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                        }`}
                      >
                        {word}
                      </span>
                    </span>
                  ))}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-white/65 md:text-base">
                Share your scope, timeline, and ambitions. Our strategists and engineers respond within one business day.
              </p>
            </div>

            {/* Contact Form */}
            {submitted && submittedBrief ? (
          <div
            role="status"
            className="rounded-[28px] border border-[#ff5c00]/50 bg-white/5 p-8 md:p-12"
          >
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-[#ff5c00]">
              Brief Received
            </div>
            <h3 className="mt-3 text-2xl font-normal text-white md:text-4xl">
              Thank you, {submittedBrief.name}. Your inquiry is in our queue.
            </h3>
            <p className="mt-4 max-w-2xl text-base text-white/75">
              Selected focus:{' '}
              <span className="text-white">{submittedBrief.interests.join(', ')}</span> · Target
              budget: <span className="text-white">{submittedBrief.budget}</span>.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-7 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#ff5c00] px-7 py-3.5 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
            >
              Send Another Project Brief
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-[30.4px]">
            <div
              ref={inputsRef}
              className={`grid grid-cols-1 gap-x-[38px] gap-y-[26.6px] md:grid-cols-2 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isInputsVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <div>
                <label htmlFor="contact-fullname" className="sr-only">
                  Full name
                </label>
                <input
                  id="contact-fullname"
                  type="text"
                  placeholder="Full name"
                  value={formValues.fullName}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, fullName: e.target.value }));
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  className="w-full border-b border-white/50 bg-transparent py-[17.1px] text-[19px] font-light text-white placeholder:text-white/70 focus:border-[#ff5c00] focus:outline-none md:text-[22.8px]"
                />
                {renderFieldError(errors.fullName)}
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="Email"
                  value={formValues.email}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  className="w-full border-b border-white/50 bg-transparent py-[17.1px] text-[19px] font-light text-white placeholder:text-white/70 focus:border-[#ff5c00] focus:outline-none md:text-[22.8px]"
                />
                {renderFieldError(errors.email)}
              </div>

              <div>
                <label htmlFor="contact-phone" className="sr-only">
                  Phone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="Phone"
                  value={formValues.phone}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  className="w-full border-b border-white/50 bg-transparent py-[17.1px] text-[19px] font-light text-white placeholder:text-white/70 focus:border-[#ff5c00] focus:outline-none md:text-[22.8px]"
                />
                {renderFieldError(errors.phone)}
              </div>

              <div>
                <label htmlFor="contact-company" className="sr-only">
                  Company name
                </label>
                <input
                  id="contact-company"
                  type="text"
                  placeholder="Company name"
                  value={formValues.companyName}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, companyName: e.target.value }));
                    if (errors.companyName) setErrors((prev) => ({ ...prev, companyName: undefined }));
                  }}
                  className="w-full border-b border-white/50 bg-transparent py-[17.1px] text-[19px] font-light text-white placeholder:text-white/70 focus:border-[#ff5c00] focus:outline-none md:text-[22.8px]"
                />
                {renderFieldError(errors.companyName)}
              </div>

              <div>
                <label htmlFor="contact-designation" className="sr-only">
                  Your designation
                </label>
                <input
                  id="contact-designation"
                  type="text"
                  placeholder="Your designation"
                  value={formValues.designation}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, designation: e.target.value }));
                    if (errors.designation) setErrors((prev) => ({ ...prev, designation: undefined }));
                  }}
                  className="w-full border-b border-white/50 bg-transparent py-[17.1px] text-[19px] font-light text-white placeholder:text-white/70 focus:border-[#ff5c00] focus:outline-none md:text-[22.8px]"
                />
                {renderFieldError(errors.designation)}
              </div>

              <div>
                <label htmlFor="contact-referral" className="sr-only">
                  How did you hear about us
                </label>
                <select
                  id="contact-referral"
                  value={formValues.referralSource}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, referralSource: e.target.value }));
                    if (errors.referralSource)
                      setErrors((prev) => ({ ...prev, referralSource: undefined }));
                  }}
                  className="w-full cursor-pointer border-b border-white/50 bg-black py-[17.1px] text-[19px] font-light text-white focus:border-[#ff5c00] focus:outline-none md:text-[22.8px]"
                >
                  <option value="" className="bg-black text-white/70">
                    How did you hear about us
                  </option>
                  {HEAR_ABOUT_OPTIONS.map((source) => (
                    <option key={source} value={source} className="bg-black text-white">
                      {source}
                    </option>
                  ))}
                </select>
                {renderFieldError(errors.referralSource)}
              </div>
            </div>

            <div
              ref={messageRef}
              className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isMessageVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <label htmlFor="contact-message" className="sr-only">
                Write your message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                placeholder="Write your message"
                value={formValues.message}
                onChange={(e) => {
                  setFormValues((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                className="w-full resize-y border-b border-white/50 bg-transparent py-[17.1px] text-[19px] font-light text-white placeholder:text-white/70 focus:border-[#ff5c00] focus:outline-none md:text-[22.8px]"
              />
              {renderFieldError(errors.message)}
            </div>

            {/* Interests Multi-Select Pills */}
            <fieldset
              ref={interestsRef}
              className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isInterestsVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <legend className="text-[19px] font-normal text-white md:text-[22.8px]">
                I am interested in
              </legend>
              <div className="mt-4 flex flex-wrap gap-3">
                {INTEREST_OPTIONS.map((option) => {
                  const checked = selectedInterests.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      data-checked={checked}
                      data-cursor={checked ? 'on-orange' : undefined}
                      aria-pressed={checked}
                      onClick={() => {
                        onChangeInterests(toggleInterestOption(selectedInterests, option));
                        if (errors.interests) setErrors((prev) => ({ ...prev, interests: undefined }));
                      }}
                      className="buzz-pill-option cursor-pointer rounded-full border border-[#ff5c00]/85 px-[26.6px] py-[13.3px] text-[15.2px] font-normal text-white md:text-[19px]"
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {renderFieldError(errors.interests)}
            </fieldset>

            {/* Budget Single-Select Radio Pills */}
            <fieldset
              ref={budgetRef}
              className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isBudgetVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <legend className="text-[19px] font-normal text-white md:text-[22.8px]">My budget is</legend>
              <div className="mt-4 flex flex-wrap gap-3">
                {BUDGET_OPTIONS.map((option) => {
                  const checked = formValues.budget === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      data-checked={checked}
                      data-cursor={checked ? 'on-orange' : undefined}
                      aria-pressed={checked}
                      onClick={() => {
                        setFormValues((prev) => ({ ...prev, budget: option }));
                        if (errors.budget) setErrors((prev) => ({ ...prev, budget: undefined }));
                      }}
                      className="buzz-pill-option cursor-pointer rounded-full border border-[#ff5c00]/85 px-[26.6px] py-[13.3px] text-[15.2px] font-normal text-white md:text-[19px]"
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {renderFieldError(errors.budget)}
            </fieldset>

            <div
              ref={submitRef}
              className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isSubmitVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <button
                type="submit"
                aria-label="Submit"
                data-cursor="on-orange"
                className="group relative flex h-[79.8px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[24.7px] bg-[#ff5c00] text-[22.8px] font-normal text-white transition-transform duration-200 hover:scale-[1.005] active:scale-[0.995] md:h-[91.2px] md:text-[28.5px]"
              >
                {/* Left side: two large white playground images (matter-0, matter-1) in horizontal line, sliding up once on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-6 top-0 h-full overflow-hidden flex items-center"
                >
                  <span className="flex items-center gap-3 translate-y-full opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <img src="/official/images/matter-0.png" alt="" className="h-[53.2px] w-[53.2px] object-contain brightness-0 invert md:h-[60.8px] md:w-[60.8px]" />
                    <img src="/official/images/matter-1.png" alt="" className="h-[53.2px] w-[53.2px] object-contain brightness-0 invert md:h-[60.8px] md:w-[60.8px]" />
                  </span>
                </span>

                {/* Center Submit text (always visible) */}
                <span className="relative z-10 font-normal text-white">
                  Submit
                </span>

                {/* Right side: two large white playground images (matter-2, matter-3) in horizontal line, sliding up once on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 top-0 h-full overflow-hidden flex items-center"
                >
                  <span className="flex items-center gap-3 translate-y-full opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <img src="/official/images/matter-2.png" alt="" className="h-[53.2px] w-[53.2px] object-contain brightness-0 invert md:h-[60.8px] md:w-[60.8px]" />
                    <img src="/official/images/matter-3.png" alt="" className="h-[53.2px] w-[53.2px] object-contain brightness-0 invert md:h-[60.8px] md:w-[60.8px]" />
                  </span>
                </span>
              </button>
            </div>
          </form>
        )}
          </>
        )}

        {/* Global Offices + Socials + Back to Top */}
        <div
          ref={officesRef}
          className={`grid grid-cols-1 gap-10 md:grid-cols-12 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            showFormSection ? 'mt-20 border-t border-white/15 pt-14' : 'mt-0 border-t-0 pt-0'
          } ${isOfficesVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
        >
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 md:col-span-9">
            {OFFICES.map((office) => (
              <div key={office.city} className="space-y-4">
                <h3 className="text-[24px] font-normal leading-[1.3] text-white md:text-[32.4px]">
                  {office.city}
                </h3>
                {office.mapUrl ? (
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block font-normal leading-relaxed text-white transition-colors hover:text-[#ff5c00] ${
                      compactTopPadding ? 'text-[15px] md:text-[18px] md:leading-[2]' : 'text-sm font-light text-white/80'
                    }`}
                  >
                    {office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </a>
                ) : (
                  <p
                    className={`leading-relaxed text-white ${
                      compactTopPadding ? 'text-[15px] font-normal md:text-[18px] md:leading-[2]' : 'text-sm font-light text-white/80'
                    }`}
                  >
                    {office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                )}
                <div
                  className={`space-y-1.5 ${
                    compactTopPadding ? 'text-[15px] font-normal md:text-[18px]' : 'text-sm font-light'
                  }`}
                >
                  <a
                    href={office.phoneHref}
                    className="block text-white/60 transition-colors hover:text-white"
                  >
                    {office.phone}
                  </a>
                  <a
                    href={`mailto:${office.email}`}
                    className="block text-white/60 transition-colors hover:text-white"
                  >
                    {office.email}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-6 md:col-span-3 md:items-end">
            <div className="flex flex-wrap gap-2.5 md:flex-col md:items-end">
              <a
                href="https://www.behance.net/buzzglobal"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-[108px] items-center justify-center rounded-full border border-white/50 px-[25.2px] py-[10px] text-[12.24px] leading-none text-white transition-colors hover:border-[#ff5c00] hover:bg-[#ff5c00]"
              >
                Behance
              </a>
              <a
                href="https://www.linkedin.com/company/buzz-interactive/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-[108px] items-center justify-center rounded-full border border-white/50 px-[25.2px] py-[10px] text-[12.24px] leading-none text-white transition-colors hover:border-[#ff5c00] hover:bg-[#ff5c00]"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/buzzinteractive"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-[108px] items-center justify-center rounded-full border border-white/50 px-[25.2px] py-[10px] text-[12.24px] leading-none text-white transition-colors hover:border-[#ff5c00] hover:bg-[#ff5c00]"
              >
                Instagram
              </a>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex cursor-pointer items-center gap-3 text-sm text-white/85 transition-colors hover:text-[#ff5c00]"
            >
              <span className="relative pb-1">
                <span>Let’s go up</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#ff5c00] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-transform duration-200 group-hover:-translate-y-0.5">
                <img
                  src="/official/images/up-arrow.webp"
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 object-contain"
                  referrerPolicy="no-referrer"
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Matter.js B-U-Z-Z Physics Canvas (Desktop/Tablet) + Mobile Wordmark */}
      {showPlaygroundSection && (
        <div
          ref={playgroundRef}
          className={`relative mx-auto mt-10 max-w-[1440px] px-5 md:px-[43.2px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isPlaygroundVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="hidden sm:block">
            <div className="flex items-center justify-between text-xs text-white/40">
              <span>Interactive playground — drag &amp; toss the letters</span>
              <button
                type="button"
                onClick={() => setDropCount((c) => c + 1)}
                className="cursor-pointer rounded-full border border-white/20 px-3 py-1 text-white/70 transition-colors hover:border-[#ff5c00] hover:text-white"
              >
                Drop letters
              </button>
            </div>
            <div
              ref={physicsHostRef}
              data-testid="buzz-physics-canvas"
              data-cursor="grab"
              className="relative mt-2 h-[300px] w-full cursor-grab overflow-hidden active:cursor-grabbing md:h-[360px]"
            />
          </div>
          <div className="py-6 sm:hidden">
            <img
              src="/official/images/buzz-footer-mark.svg"
              alt="buzz"
              className="mx-auto h-auto w-full max-w-[320px] object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}

      {/* Official Powered-By Lottie & Legal Strip */}
      <div
        ref={legalRef}
        className={`mx-auto max-w-[1440px] px-5 md:px-[43.2px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          showPlaygroundSection
            ? 'border-t border-white/10 py-8'
            : 'mt-[44px] pt-[43.2px] pb-[36px]'
        } ${isLegalVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
      >
        <div
          className={`flex flex-col items-center gap-6 ${
            showPlaygroundSection ? 'justify-between md:flex-row' : 'justify-center gap-[21.6px]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            {showPlaygroundSection && (
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff5c00]" />
            )}
            <span className="text-[14px] text-white/85">Powered by:</span>
            <div className="relative h-[34px] w-[250px]">
              <LottiePlayer
                src="/official/lottie/powered-by.json"
                className="h-full w-full"
              />
              <a
                href="https://www.buzzinteractive.co/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Buzz Interactive"
                className="absolute inset-y-0 left-0 w-1/2"
              />
              <a
                href="https://www.itsdesignade.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Designade"
                className="absolute inset-y-0 right-0 w-1/2"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[14px] text-white/85">
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="cursor-pointer transition-colors hover:text-[#ff5c00]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="cursor-pointer transition-colors hover:text-[#ff5c00]"
            >
              Terms Of Use
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('careers')}
              className="cursor-pointer transition-colors hover:text-[#ff5c00]"
            >
              Careers
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
