import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, ExternalLink, RotateCw, SendHorizontal, ThumbsUp, X, Zap } from 'lucide-react';
import type { InterestOption } from '../utils/agencyData';
import {
  CHAT_AVATAR_PATH,
  CHAT_STEPS,
  buildBotMessagesForStep,
  createInitialChatSessionState,
  mapChatServicesToInterests,
  resolveNextChatStep,
  validateChatInput,
  type ChatLeadData,
  type ChatMessageItem,
  type ChatStepId,
} from '../utils/chatWidget';

interface ChatWidgetProps {
  onSelectInterests?: (interests: InterestOption[]) => void;
  onOpenCareers?: () => void;
  onNavigateContact?: () => void;
}

export function ChatWidget({
  onSelectInterests,
  onOpenCareers,
  onNavigateContact,
}: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [greetingDismissed, setGreetingDismissed] = useState(false);
  const [currentStep, setCurrentStep] = useState<ChatStepId>(
    () => createInitialChatSessionState().currentStep
  );
  const [messages, setMessages] = useState<ChatMessageItem[]>(
    () => createInitialChatSessionState().messages
  );
  const [leadData, setLeadData] = useState<ChatLeadData>(
    () => createInitialChatSessionState().leadData
  );
  const [selectedMultiServices, setSelectedMultiServices] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);
  const msgCounterRef = useRef(0);

  const nextId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  useEffect(() => {
    if (!isOpen) return;
    const container = scrollBodyRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }, [isOpen, messages, currentStep, isTyping, selectedMultiServices]);

  useEffect(() => {
    if (!isOpen || isTyping) return;
    const step = CHAT_STEPS[currentStep];
    if (step.inputType === 'text' || step.inputType === 'phone' || step.inputType === 'email') {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, currentStep, isTyping]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  const advanceToStep = (nextStep: ChatStepId) => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
    }
    setIsTyping(true);
    setInputValue('');
    setInputError(null);

    typingTimerRef.current = window.setTimeout(() => {
      const newBotMsgs = buildBotMessagesForStep(nextStep, nextId('bot'));
      if (newBotMsgs.length > 0) {
        setMessages((prev) => [...prev, ...newBotMsgs]);
      }
      setCurrentStep(nextStep);
      setIsTyping(false);
      typingTimerRef.current = null;
    }, 300);
  };

  const handleRestart = () => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    const fresh = createInitialChatSessionState();
    setIsTyping(fresh.isTyping);
    setCurrentStep(fresh.currentStep);
    setMessages(fresh.messages);
    setLeadData(fresh.leadData);
    setSelectedMultiServices(fresh.selectedMultiServices);
    setInputValue(fresh.inputValue);
    setInputError(fresh.inputError);
    scrollBodyRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  };

  const appendUserReply = (text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: nextId('user'),
        sender: 'user',
        text,
        timestamp: 'Just now',
      },
    ]);
  };

  const handleSingleOption = (option: string) => {
    if (isTyping) return;
    appendUserReply(option);

    if (currentStep === 'budget') {
      setLeadData((prev) => ({ ...prev, budget: option }));
    } else if (currentStep === 'hear-about') {
      setLeadData((prev) => ({ ...prev, source: option }));
    }

    const nextStep = resolveNextChatStep(currentStep, option);
    advanceToStep(nextStep);
  };

  const handleToggleService = (svc: string) => {
    setSelectedMultiServices((prev) =>
      prev.includes(svc) ? prev.filter((item) => item !== svc) : [...prev, svc]
    );
  };

  const handleConfirmServices = () => {
    if (isTyping || selectedMultiServices.length === 0) return;
    const summary = selectedMultiServices.join(', ');
    appendUserReply(summary);
    setLeadData((prev) => ({ ...prev, services: selectedMultiServices }));

    const mappedInterests = mapChatServicesToInterests(selectedMultiServices);
    if (mappedInterests.length > 0 && onSelectInterests) {
      onSelectInterests(mappedInterests);
    }

    advanceToStep(resolveNextChatStep('services'));
  };

  const handleSubmitText = (e?: FormEvent) => {
    e?.preventDefault();
    if (isTyping) return;

    const validation = validateChatInput(currentStep, inputValue);
    if (!validation.valid) {
      setInputError(validation.error ?? 'Please check your input.');
      return;
    }

    appendUserReply(validation.value);
    setLeadData((prev) => {
      if (currentStep === 'name') return { ...prev, name: validation.value };
      if (currentStep === 'phone') return { ...prev, phone: validation.value };
      if (currentStep === 'email') return { ...prev, email: validation.value };
      if (currentStep === 'company') return { ...prev, company: validation.value };
      if (currentStep === 'designation') return { ...prev, designation: validation.value };
      if (currentStep === 'brief') return { ...prev, brief: validation.value };
      return prev;
    });

    advanceToStep(resolveNextChatStep(currentStep));
  };

  const handleSkipBrief = () => {
    if (isTyping || currentStep !== 'brief') return;
    appendUserReply('Skipped');
    setLeadData((prev) => ({ ...prev, brief: 'Skipped' }));
    advanceToStep(resolveNextChatStep('brief'));
  };

  const stepConfig = CHAT_STEPS[currentStep];
  const needsTextBar =
    stepConfig.inputType === 'text' ||
    stepConfig.inputType === 'phone' ||
    stepConfig.inputType === 'email';

  const showPromptAvatarOnStepCard =
    currentStep === 'services' || currentStep === 'budget' || currentStep === 'job-links';

  return (
    <>
      {/* Floating greeting speech bubble above avatar */}
      {!isOpen && !greetingDismissed && (
        <div
          className="group fixed bottom-[86px] right-[14px] z-[44] sm:right-[20px]"
          aria-live="polite"
        >
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="cursor-pointer rounded-[8px] border border-black/8 bg-white px-[16px] py-[10px] text-[14px] leading-[1.3] font-normal text-[#111111] shadow-[0_4px_24px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            Hi! Lets Chat 😀
          </button>
          <button
            type="button"
            aria-label="Dismiss chat greeting"
            onClick={() => setGreetingDismissed(true)}
            className="absolute -left-[8px] -top-[8px] flex h-[20px] w-[20px] cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-black/60 opacity-0 shadow-xs transition-all hover:bg-black hover:text-white focus-visible:opacity-100 group-hover:opacity-100"
          >
            <X className="h-[11px] w-[11px]" />
          </button>
        </div>
      )}

      {/* Popup Chat Window (exact 377x610px proportions anchored above avatar) */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Buzz Interactive Live Chat"
          className="fixed bottom-[85px] right-[12px] z-[45] flex h-[610px] max-h-[calc(100vh-105px)] w-[377px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-[8px] border border-black/[0.06] bg-white text-[#111111] shadow-[0_5px_40px_0_rgba(0,0,0,0.16)] sm:right-[20px]"
        >
          {/* Clean popup header with online status, Restart Chat button, and Close button */}
          <header className="flex h-[52px] shrink-0 items-center justify-between border-b border-black/[0.06] bg-white px-[14px]">
            <div className="flex items-center gap-[7px]">
              <span className="h-[8px] w-[8px] rounded-full bg-[#2ecc71]" aria-hidden="true" />
              <span className="text-[12.5px] font-medium text-[#374151]">Buzz Chat</span>
            </div>
            <div className="flex items-center gap-[6px]">
              <button
                type="button"
                aria-label="Restart chat"
                title="Restart chat"
                onClick={handleRestart}
                className="inline-flex h-[30px] cursor-pointer items-center gap-[5px] rounded-full border border-black/10 bg-[#f4f5f7] px-[10px] text-[12px] font-medium leading-none text-[#374151] transition-colors hover:border-[#ca8a04] hover:bg-[#ca8a04] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ca8a04]"
              >
                <RotateCw className="h-[13px] w-[13px]" strokeWidth={2} />
                <span>Restart</span>
              </button>
              <button
                type="button"
                aria-label="Close chat"
                title="Close chat"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-[30px] cursor-pointer items-center gap-[4px] rounded-full border border-black/10 bg-[#f4f5f7] px-[10px] text-[12px] font-medium leading-none text-[#374151] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <X className="h-[14px] w-[14px]" strokeWidth={2} />
                <span>Close</span>
              </button>
            </div>
          </header>

          {/* Scrollable conversation thread */}
          <div
            ref={scrollBodyRef}
            className="buzz-thin-scroll flex-1 space-y-[12px] overflow-y-auto px-[16px] pb-[14px] pt-[8px]"
          >
            {messages.map((msg) => {
              if (msg.sender === 'user') {
                return (
                  <div key={msg.id} className="flex flex-col items-end">
                    <div className="max-w-[85%] rounded-[18px] bg-[#ca8a04] px-[16px] py-[10px] text-[13.5px] leading-[1.4] text-white shadow-xs">
                      {msg.text}
                    </div>
                    <span className="mt-[4px] pr-[4px] text-[11px] leading-none text-[#9ca3af]">
                      {msg.timestamp}
                    </span>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="flex flex-col items-start">
                  <div className="flex items-start gap-[8px]">
                    {msg.isFirstInGroup ? (
                      <img
                        src={CHAT_AVATAR_PATH}
                        alt="Buzz Interactive advisor"
                        className="mt-[2px] h-[26px] w-[26px] shrink-0 rounded-full object-cover shadow-xs"
                      />
                    ) : (
                      <span className="w-[26px] shrink-0" aria-hidden="true" />
                    )}

                    <div className="max-w-[275px] rounded-[14px] bg-[#f4f5f7] px-[14px] py-[10px] text-[13.5px] leading-[1.45] text-[#1f2937]">
                      {msg.text && <div>{msg.text}</div>}
                      {msg.boldLine && (
                        <div
                          className={
                            msg.text
                              ? 'mt-[2px] font-semibold text-[#111111]'
                              : 'font-semibold text-[#111111]'
                          }
                        >
                          {msg.boldLine}
                        </div>
                      )}
                      {msg.mutedSubline && (
                        <div className="mt-[2px] text-[12.5px] text-[#4b5563]">
                          {msg.mutedSubline}
                        </div>
                      )}
                    </div>
                  </div>
                  {!(currentStep === 'greeting-choice' && msg.id === 'init-0') && (
                    <span className="mt-[4px] pl-[34px] text-[11px] leading-none text-[#9ca3af]">
                      {msg.timestamp}
                    </span>
                  )}
                </div>
              );
            })}

            {/* Animated typing dots */}
            {isTyping && (
              <div className="flex items-start gap-[8px]">
                <img
                  src={CHAT_AVATAR_PATH}
                  alt=""
                  className="mt-[2px] h-[26px] w-[26px] shrink-0 rounded-full object-cover"
                />
                <div className="flex items-center gap-[6px] rounded-[14px] bg-[#f4f5f7] px-[14px] py-[12px]">
                  <span className="h-[6px] w-[6px] animate-bounce rounded-full bg-black/40 [animation-delay:-0.2s]" />
                  <span className="h-[6px] w-[6px] animate-bounce rounded-full bg-black/40 [animation-delay:-0.1s]" />
                  <span className="h-[6px] w-[6px] animate-bounce rounded-full bg-black/40" />
                </div>
              </div>
            )}

            {/* Active single-choice prompt card */}
            {!isTyping && stepConfig.inputType === 'option' && stepConfig.options && (
              <div className="flex flex-col items-start">
                <div className="flex items-start gap-[8px]">
                  {showPromptAvatarOnStepCard ? (
                    <img
                      src={CHAT_AVATAR_PATH}
                      alt="Buzz Interactive advisor"
                      className="mt-[2px] h-[26px] w-[26px] shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <span className="w-[26px] shrink-0" aria-hidden="true" />
                  )}

                  <div className="w-[272px] max-w-full rounded-[14px] bg-[#f4f5f7] px-[14px] py-[12px]">
                    <div className="mb-[10px] text-[13.5px] leading-[1.4] text-[#1f2937]">
                      {currentStep === 'greeting-choice' && 'How can we help you today ?'}
                      {currentStep === 'budget' && (
                        <strong className="font-semibold text-[#111111]">Your Budget?</strong>
                      )}
                      {currentStep === 'hear-about' && (
                        <>
                          Quick Last Question -{' '}
                          <strong className="font-semibold text-[#111111]">
                            How did you hear about us ?
                          </strong>
                        </>
                      )}
                    </div>

                    <div className="flex flex-col gap-[8px]">
                      {stepConfig.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSingleOption(opt)}
                          className="group flex w-full cursor-pointer items-center gap-[10px] rounded-full border border-[#ca8a04] bg-white px-[16px] py-[10px] text-left text-[13px] font-medium leading-[1.35] text-[#a16207] transition-colors duration-150 hover:bg-[#ca8a04] hover:text-white"
                        >
                          <span
                            className="h-[10px] w-[10px] shrink-0 rounded-full bg-[#e5e7eb] transition-colors group-hover:bg-white"
                            aria-hidden="true"
                          />
                          <span>{opt}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="mt-[4px] pl-[34px] text-[11px] leading-none text-[#9ca3af]">
                  Just now
                </span>
              </div>
            )}

            {/* Multi-select services prompt card */}
            {!isTyping && stepConfig.inputType === 'multioption' && stepConfig.options && (
              <div className="flex flex-col items-start">
                <div className="flex items-start gap-[8px]">
                  <img
                    src={CHAT_AVATAR_PATH}
                    alt="Buzz Interactive advisor"
                    className="mt-[2px] h-[26px] w-[26px] shrink-0 rounded-full object-cover"
                  />
                  <div className="w-[272px] max-w-full rounded-[14px] bg-[#f4f5f7] px-[14px] py-[12px]">
                    <div className="mb-[10px] text-[13.5px] font-semibold leading-[1.4] text-[#111111]">
                      {stepConfig.boldSubtitle}
                    </div>
                    <div className="flex flex-col gap-[6px]">
                      {stepConfig.options.map((opt) => {
                        const checked = selectedMultiServices.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleToggleService(opt)}
                            className={`flex w-full cursor-pointer items-center gap-[10px] rounded-full border px-[14px] py-[8px] text-left text-[12.5px] font-medium leading-[1.3] transition-colors duration-150 ${
                              checked
                                ? 'border-[#ca8a04] bg-[#ca8a04] text-white'
                                : 'border-[#ca8a04] bg-white text-[#a16207] hover:bg-[#ca8a04]/10'
                            }`}
                          >
                            <span
                              className={`flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full border ${
                                checked
                                  ? 'border-white bg-white text-[#ca8a04]'
                                  : 'border-[#ca8a04]/50 bg-transparent'
                              }`}
                              aria-hidden="true"
                            >
                              {checked && <Check className="h-[10px] w-[10px]" strokeWidth={3} />}
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      disabled={selectedMultiServices.length === 0}
                      onClick={handleConfirmServices}
                      className="mt-[12px] flex w-full cursor-pointer items-center justify-center rounded-full bg-[#ca8a04] px-[16px] py-[8px] text-[13px] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      Send ({selectedMultiServices.length})
                    </button>
                  </div>
                </div>
                <span className="mt-[4px] pl-[34px] text-[11px] leading-none text-[#9ca3af]">
                  Just now
                </span>
              </div>
            )}

            {/* Job openings links card */}
            {!isTyping && stepConfig.inputType === 'links' && (
              <div className="flex flex-col items-start">
                <div className="flex items-start gap-[8px]">
                  <img
                    src={CHAT_AVATAR_PATH}
                    alt="Buzz Interactive advisor"
                    className="mt-[2px] h-[26px] w-[26px] shrink-0 rounded-full object-cover"
                  />
                  <div className="w-[272px] max-w-full rounded-[14px] bg-[#f4f5f7] px-[14px] py-[12px]">
                    <div className="mb-[12px] text-[13.5px] leading-[1.4] text-[#1f2937]">
                      Visit this Link for Job Openings at Buzz.
                    </div>
                    <div className="flex flex-col gap-[8px]">
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          onOpenCareers?.();
                        }}
                        className="inline-flex w-fit cursor-pointer items-center gap-[8px] rounded-full border border-[#ca8a04] bg-white px-[20px] py-[8px] text-[13px] font-medium text-[#1f2937] transition-colors hover:bg-[#ca8a04] hover:text-white"
                      >
                        <span>Open</span>
                      </button>
                      <a
                        href="https://www.linkedin.com/company/buzz-interactive"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-[8px] rounded-full border border-[#ca8a04] bg-white px-[20px] py-[8px] text-[13px] font-medium text-[#1f2937] transition-colors hover:bg-[#ca8a04] hover:text-white"
                      >
                        <span>Connect with Us</span>
                        <ExternalLink className="h-[13px] w-[13px] opacity-70" />
                      </a>
                    </div>
                  </div>
                </div>
                <span className="mt-[4px] pl-[34px] text-[11px] leading-none text-[#9ca3af]">
                  Just now
                </span>
              </div>
            )}

            {/* Thank you confirmation card */}
            {!isTyping && stepConfig.inputType === 'thankyou' && (
              <div className="flex flex-col items-start pl-[34px]">
                <div className="w-[272px] max-w-full rounded-[14px] border border-[#ca8a04]/30 bg-[#fefce8] p-[14px] text-[#1f2937]">
                  <div className="flex items-center gap-[8px] text-[#a16207]">
                    <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[#ca8a04] text-white">
                      <ThumbsUp className="h-[14px] w-[14px]" />
                    </span>
                    <span className="text-[13px] font-semibold">Brief Captured</span>
                  </div>
                  {leadData.name && (
                    <p className="mt-[8px] text-[12.5px] leading-[1.4] text-[#4b5563]">
                      Thanks {leadData.name} — we saved your {leadData.budget || 'project'} inquiry
                      for {leadData.company || 'your team'}.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onNavigateContact?.();
                    }}
                    className="mt-[12px] w-full cursor-pointer rounded-full bg-[#ca8a04] px-[16px] py-[9px] text-center text-[13px] font-medium text-white transition-opacity hover:opacity-90"
                  >
                    Click this button for Confirmation!
                  </button>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="mt-[8px] w-full cursor-pointer rounded-full border border-[#ca8a04]/40 bg-white px-[16px] py-[8px] text-center text-[12.5px] font-medium text-[#a16207] transition-colors hover:bg-[#ca8a04]/10"
                  >
                    Start New Chat
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Muted assistant signature line */}
          <div className="flex shrink-0 items-center justify-center gap-[4px] py-[6px] text-[11.5px] leading-none text-[#9ca3af]">
            <span>Chat</span>
            <Zap className="h-[12px] w-[12px] fill-[#ca8a04] text-[#ca8a04]" aria-hidden="true" />
            <span>
              by <strong className="font-medium text-[#6b7280]">Buzz Interactive</strong>
            </span>
          </div>

          {/* Bottom answer composer for text/phone/email steps */}
          {needsTextBar && (
            <form
              onSubmit={handleSubmitText}
              className="shrink-0 border-t border-[#e5e7eb] bg-white px-[14px] py-[10px]"
              noValidate
            >
              {inputError && (
                <div role="alert" className="mb-[6px] text-[11.5px] font-medium text-red-600">
                  {inputError}
                </div>
              )}
              <div className="flex items-center gap-[8px]">
                <input
                  ref={inputRef}
                  type={
                    stepConfig.inputType === 'email'
                      ? 'email'
                      : stepConfig.inputType === 'phone'
                        ? 'tel'
                        : 'text'
                  }
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    if (inputError) setInputError(null);
                  }}
                  placeholder="Type an answer"
                  aria-label={
                    stepConfig.boldSubtitle || stepConfig.botMessages[0] || 'Type an answer'
                  }
                  className="min-w-0 flex-1 bg-transparent text-[13.5px] leading-[1.4] text-[#111111] placeholder:text-[#9ca3af] focus:outline-none"
                />
                {stepConfig.skippable && (
                  <button
                    type="button"
                    onClick={handleSkipBrief}
                    className="cursor-pointer rounded-full border border-black/15 px-[10px] py-[4px] text-[11.5px] font-medium text-[#4b5563] transition-colors hover:bg-black/5"
                  >
                    Skip
                  </button>
                )}
                <button
                  type="submit"
                  aria-label="Send message"
                  className="flex h-[32px] w-[32px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[#9ca3af] transition-colors hover:bg-[#ca8a04]/10 hover:text-[#ca8a04]"
                >
                  <SendHorizontal className="h-[16px] w-[16px]" />
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      {/* Circular Avatar Launcher with Green Online Status Indicator */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
        aria-expanded={isOpen}
        className="fixed bottom-[15px] right-[14px] z-[45] h-[60px] w-[60px] cursor-pointer rounded-full bg-white p-0 shadow-[0_0_20px_0_rgba(0,0,0,0.15)] transition-transform duration-200 hover:scale-[1.05] sm:right-[20px]"
      >
        <img
          src={CHAT_AVATAR_PATH}
          alt="Chat with Buzz Interactive"
          className="h-full w-full rounded-full object-cover"
        />
        <span
          className="absolute -right-[1px] bottom-[5px] h-[15px] w-[15px] rounded-full bg-[#2ecc71]"
          aria-hidden="true"
        />
      </button>
    </>
  );
}
