import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6EEF9] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[56px] max-w-6xl items-center justify-between gap-6 px-4 sm:h-[68px] sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#top"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D4ED8] text-white sm:h-9 sm:w-9 sm:rounded-xl"
            aria-hidden="true"
          >
            <Globe className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-[#0B1B3F] whitespace-nowrap">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Desktop anchor links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#334155] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action (desktop) / Hamburger menu toggle (mobile) */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#start"
            className="hidden min-h-[42px] items-center justify-center rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] whitespace-nowrap shrink-0 md:inline-flex"
          >
            Start Your Website
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#0B1B3F] transition-colors hover:bg-[#EFF5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] md:hidden cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#E6EEF9] bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-[#0B1B3F] transition-colors hover:bg-[#EFF5FF] hover:text-[#1D4ED8]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#start"
              onClick={closeMenu}
              className="mt-2 flex min-h-[46px] items-center justify-center rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
            >
              Start Your Website
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
