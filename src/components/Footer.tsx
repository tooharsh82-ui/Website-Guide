import { Globe, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

export function Footer() {
  const whatsappDirectUrl = buildWhatsAppUrl('Hello, I want to know more about a website.');

  return (
    <footer className="bg-[#0B1B3F] text-white">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-24 sm:px-6 md:pb-12 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D4ED8] text-white"
              aria-hidden="true"
            >
              <Globe className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-white">
              {SITE_CONFIG.brandName}
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#DBEAFE] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-4.5 w-4.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
              <span className="tabular-nums">WhatsApp {SITE_CONFIG.whatsappDisplay}</span>
            </a>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#DBEAFE] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Mail className="h-4.5 w-4.5 shrink-0 text-[#93C5FD]" aria-hidden="true" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
