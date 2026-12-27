import { ArrowDownRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function Hero() {
  const { hero, packages } = SITE_CONFIG;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#1D4ED8] via-[#1B46C2] to-[#112E8A] text-white"
    >
      {/* Subtle radial glow and faint concentric rings inspired by reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_28%,rgba(147,197,253,0.22),transparent_52%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        className="pointer-events-none absolute -top-24 -right-32 h-[420px] w-[420px] text-white/15 sm:-top-20 sm:-right-20 sm:h-[520px] sm:w-[520px] lg:-right-12 lg:h-[620px] lg:w-[620px]"
      >
        <circle cx="320" cy="280" r="115" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="320" cy="280" r="175" stroke="currentColor" strokeWidth="1.2" />
        <circle
          cx="320"
          cy="280"
          r="240"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="10 10"
        />
        <circle
          cx="320"
          cy="280"
          r="292"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary message */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-[2.25rem] leading-[1.1] font-extrabold tracking-tight text-balance text-white sm:text-[3.1rem] lg:text-[3.65rem]">
              Your Business,{' '}
              <span className="relative inline-block">
                <span>Online in 2 Days</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 14"
                  preserveAspectRatio="none"
                  fill="none"
                  className="mt-1 h-[9px] w-full text-white/85 sm:h-[11px]"
                >
                  <path
                    d="M2 8.5C14 2.5 26 2.5 38 8.5C50 14.5 62 14.5 74 8.5C86 2.5 98 2.5 110 8.5C122 14.5 134 14.5 146 8.5C158 2.5 170 2.5 182 8.5C194 14.5 206 14.5 218 8.5C230 2.5 242 2.5 254 8.5C264 13.5 272 12 278 7"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E6EEFF] sm:text-lg">
              {hero.subtext}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-white px-6 py-3 text-[15px] font-semibold text-[#1D4ED8] shadow-sm transition-all duration-150 hover:bg-[#EFF5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98] whitespace-nowrap"
              >
                {hero.primaryCta}
              </a>
              <a
                href="#packages"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-[15px] font-semibold text-white transition-all duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98] whitespace-nowrap"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Crisp summary panel matching reference visual weight — zero fake stats */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm sm:p-7">
              <p className="font-display text-sm font-semibold tracking-tight text-white">
                Two simple website plans
              </p>

              <div className="mt-4 divide-y divide-white/15">
                {packages.map((plan) => (
                  <a
                    key={plan.id}
                    href="#packages"
                    className="group flex items-center justify-between gap-4 py-3.5 transition-opacity first:pt-1 last:pb-1 hover:opacity-90"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-white">
                        {plan.name}{' '}
                        <span className="font-medium text-white/75">· {plan.shortLabel}</span>
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5 font-display text-lg font-bold tabular-nums text-white">
                      <span>{plan.priceDisplay}</span>
                      <ArrowDownRight
                        className="h-4 w-4 text-white/75 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-5 sm:grid-cols-2">
                {hero.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm text-[#E6EEFF]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-white"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
