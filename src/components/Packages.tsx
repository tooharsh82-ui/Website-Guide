import { Check, Info, X } from 'lucide-react';
import { SITE_CONFIG, type PackagePlan } from '../data/siteConfig';
import { ScrollReveal } from './ScrollReveal';

interface PackagesProps {
  selectedPlan: PackagePlan['id'] | '';
  onSelectPlan: (planId: PackagePlan['id']) => void;
}

export function Packages({ selectedPlan, onSelectPlan }: PackagesProps) {
  const { packages, packageComparisonBox } = SITE_CONFIG;

  return (
    <section id="packages" className="bg-[#EFF5FF] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-[1.75rem] leading-tight font-bold tracking-tight text-[#0B1B3F] sm:text-[2.25rem]">
              Packages
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
              Simple, clear pricing. Choose the plan that fits your business today.
            </p>
          </div>
        </ScrollReveal>

        {/* Two stacked cards on mobile, side-by-side on desktop */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch lg:gap-8">
          {packages.map((plan, index) => {
            const isFeatured = plan.id === 'standard';
            const isSelected = selectedPlan === plan.id;

            return (
              <ScrollReveal key={plan.id} delayMs={index * 70} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-2xl p-6 sm:p-8 ${
                    isFeatured
                      ? 'card-shadow-blue bg-gradient-to-br from-[#1D4ED8] to-[#1A43BC] text-white'
                      : 'card-shadow border border-[#DCE6F7] bg-white text-[#0B1B3F]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3
                        className={`font-display text-2xl font-bold tracking-tight ${
                          isFeatured ? 'text-white' : 'text-[#0B1B3F]'
                        }`}
                      >
                        {plan.name}
                      </h3>
                      <p
                        className={`mt-1 text-sm font-medium ${
                          isFeatured ? 'text-[#DCEAFE]' : 'text-[#1D4ED8]'
                        }`}
                      >
                        {plan.shortLabel}
                      </p>
                    </div>

                    {plan.badge && (
                      <span className="shrink-0 rounded-lg bg-white/20 px-3 py-1.5 text-xs font-semibold text-white">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span
                      className={`font-display text-[2.4rem] leading-none font-extrabold tracking-tight tabular-nums sm:text-[2.75rem] ${
                        isFeatured ? 'text-white' : 'text-[#0B1B3F]'
                      }`}
                    >
                      {plan.priceDisplay}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isFeatured ? 'text-[#DCEAFE]' : 'text-[#64748B]'
                      }`}
                    >
                      one-time setup
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isFeatured ? 'text-[#E6EEFF]' : 'text-[#475569]'
                    }`}
                  >
                    {plan.summary}
                  </p>

                  <ul
                    className={`mt-6 flex-1 space-y-3 border-t pt-6 ${
                      isFeatured ? 'border-white/20' : 'border-[#E6EEF9]'
                    }`}
                  >
                    {plan.features.map((feature) => (
                      <li
                        key={feature.label}
                        className={`flex items-start gap-3 text-[15px] leading-snug ${
                          feature.included
                            ? isFeatured
                              ? 'text-white'
                              : 'text-[#0B1B3F]'
                            : isFeatured
                              ? 'text-white/70'
                              : 'text-[#64748B]'
                        }`}
                      >
                        {feature.included ? (
                          <Check
                            className={`mt-0.5 h-5 w-5 shrink-0 ${
                              isFeatured ? 'text-white' : 'text-[#1D4ED8]'
                            }`}
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                        ) : (
                          <X
                            className={`mt-0.5 h-5 w-5 shrink-0 ${
                              isFeatured ? 'text-white/60' : 'text-[#94A3B8]'
                            }`}
                            strokeWidth={2.2}
                            aria-hidden="true"
                          />
                        )}
                        <span>{feature.label}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.renewalNote && (
                    <div className="mt-6 rounded-xl bg-white/12 px-4 py-3 text-sm text-[#EEF4FF]">
                      {plan.renewalNote}
                    </div>
                  )}

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.id)}
                      className={`inline-flex min-h-[48px] w-full items-center justify-center rounded-xl px-5 py-3 text-[15px] font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] cursor-pointer ${
                        isFeatured
                          ? 'bg-white text-[#1D4ED8] hover:bg-[#EFF5FF] focus-visible:outline-white'
                          : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] focus-visible:outline-[#1D4ED8]'
                      }`}
                    >
                      {isSelected ? `${plan.name} Selected — Continue` : `Choose ${plan.name}`}
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Highlighted comparison box directly below */}
        <ScrollReveal delayMs={100}>
          <div className="card-shadow mt-8 rounded-2xl border border-[#C7DAFA] bg-white p-6 sm:p-8">
            <div className="space-y-4">
              {packageComparisonBox.lines.map((line) => (
                <p
                  key={line.price}
                  className="font-display text-lg leading-snug font-semibold text-[#0B1B3F] sm:text-xl"
                >
                  <span className="tabular-nums text-[#1D4ED8]">{line.price}</span>
                  {' – '}
                  <span>{line.title}:</span>{' '}
                  <span className="font-body text-base font-normal text-[#334155] sm:text-lg">
                    {line.description}
                  </span>
                </p>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2.5 border-t border-[#E6EEF9] pt-4 text-sm leading-relaxed text-[#475569]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <p>{packageComparisonBox.note}</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
