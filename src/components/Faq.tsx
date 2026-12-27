import { useState, type MouseEvent } from 'react';
import { Check, ChevronDown, Copy, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { ScrollReveal } from './ScrollReveal';

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(SITE_CONFIG.faqs[0]?.id ?? null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [customQuestion, setCustomQuestion] = useState('');
  const [questionError, setQuestionError] = useState('');

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleCopy = async (id: string, answer: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(answer);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = answer;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      // Clipboard blocked in restricted browser contexts — silently ignore
    }
  };

  const trimmedQuestion = customQuestion.trim();
  const askWhatsappUrl = buildWhatsAppUrl(`QUESTION:\n${trimmedQuestion}`);

  const handleAskClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!trimmedQuestion) {
      event.preventDefault();
      setQuestionError('Please type your question first.');
    } else {
      setQuestionError('');
    }
  };

  return (
    <section id="faq" className="bg-[#EFF5FF] py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-[1.75rem] leading-tight font-bold tracking-tight text-[#0B1B3F] sm:text-[2.25rem]">
              Common Questions
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
              Quick, clear answers you can copy and share anytime.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-8 space-y-3">
          {SITE_CONFIG.faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            const isCopied = copiedId === faq.id;
            const panelId = `faq-panel-${faq.id}`;

            return (
              <ScrollReveal key={faq.id} delayMs={index * 40}>
                <div className="card-shadow overflow-hidden rounded-2xl border border-[#DCE6F7] bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(faq.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F8FAFF] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#1D4ED8] sm:px-6 cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-[#0B1B3F] sm:text-[17px]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#1D4ED8] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="flex flex-col gap-3 border-t border-[#EBF1FB] px-5 pt-4 pb-5 sm:flex-row sm:items-start sm:justify-between sm:px-6"
                    >
                      <p className="text-[15px] leading-relaxed text-[#334155]">{faq.answer}</p>
                      <button
                        type="button"
                        onClick={() => handleCopy(faq.id, faq.answer)}
                        className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 self-start rounded-lg bg-[#EFF5FF] px-3.5 py-2 text-xs font-semibold text-[#1D4ED8] transition-colors duration-150 hover:bg-[#DBEAFE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Different question box */}
        <ScrollReveal delayMs={120}>
          <div className="card-shadow mt-8 rounded-2xl border border-[#C7DAFA] bg-white p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold tracking-tight text-[#0B1B3F]">
              Have a different question?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              Type it below and send it on WhatsApp for a direct reply.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start">
              <div className="min-w-0 flex-1">
                <label htmlFor="custom-question" className="sr-only">
                  Your question
                </label>
                <input
                  id="custom-question"
                  type="text"
                  value={customQuestion}
                  onChange={(e) => {
                    setCustomQuestion(e.target.value);
                    if (questionError) setQuestionError('');
                  }}
                  placeholder="Write your question here..."
                  className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-[15px] text-[#0B1B3F] placeholder:text-[#94A3B8] transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none"
                />
                {questionError && (
                  <p className="mt-2 text-sm font-medium text-[#B91C1C]" role="alert">
                    {questionError}
                  </p>
                )}
              </div>

              <a
                href={askWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleAskClick}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] whitespace-nowrap"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
