import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { ScrollReveal } from './ScrollReveal';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-[1.75rem] leading-tight font-bold tracking-tight text-[#0B1B3F] sm:text-[2.25rem]">
              How It Works
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
              Five simple steps from choosing your plan to sharing your finished website.
            </p>
          </div>
        </ScrollReveal>

        <ol className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-5 lg:gap-4">
          {SITE_CONFIG.processSteps.map((step, index) => {
            const isLast = index === SITE_CONFIG.processSteps.length - 1;
            return (
              <li key={step.number} className="relative flex flex-col">
                <ScrollReveal delayMs={index * 60} className="h-full">
                  <div className="card-shadow flex h-full items-start gap-4 rounded-2xl border border-[#DCE6F7] bg-white p-5 lg:flex-col lg:gap-3 lg:p-5">
                    <div className="flex shrink-0 items-center gap-3 lg:w-full lg:justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D4ED8] font-display text-base font-bold tabular-nums text-white">
                        {step.number}
                      </span>
                      {!isLast && (
                        <ArrowRight
                          className="hidden h-4 w-4 text-[#93C5FD] lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-display text-base leading-snug font-bold text-[#0B1B3F]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
