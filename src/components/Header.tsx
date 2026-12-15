import { useState } from 'react';
import { Cpu, Menu, X } from 'lucide-react';
import { CAMPUS_INFO } from '../data/campusInfo';

interface HeaderProps {
  onOpenAiTools: () => void;
}

const NAV_LINKS = [
  { label: 'Vision & Plan', href: '#vision-mission' },
  { label: 'Programs', href: '#courses' },
  { label: 'Admissions', href: '#registration-form' },
  { label: 'Campus', href: '#campus-leadership' },
  { label: 'Contact', href: '#contact-footer' },
];

export function Header({ onOpenAiTools }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Non-sticky Institutional Operational Strip (Desktop & Tablet) */}
      <div className="hidden md:block bg-[#0A192F] text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between gap-6 text-xs">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-semibold text-white truncate">
              {CAMPUS_INFO.regionalCenter}
            </span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span className="text-slate-300 truncate">
              Incharge: <strong className="font-medium text-[#FBBF24]">{CAMPUS_INFO.incharge}</strong>
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0 font-mono tabular-nums text-slate-300">
            <span>{CAMPUS_INFO.hours}</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <a href={CAMPUS_INFO.landlineHref} className="hover:text-white transition-colors">
              {CAMPUS_INFO.landline}
            </a>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <a
              href={`mailto:${CAMPUS_INFO.officialEmailInfo}`}
              className="hover:text-white transition-colors"
            >
              {CAMPUS_INFO.officialEmailInfo}
            </a>
          </div>
        </div>
      </div>

      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-[#0A192F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#01411C]"
          >
            PITAC Karachi
          </a>

          {/* Zone 2: 4 clean single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#01411C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenAiTools}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#01411C] hover:bg-[#04632D] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01411C]"
            >
              <Cpu className="w-4 h-4 shrink-0" />
              All AI Tools
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#01411C]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-200 text-xs text-slate-500 space-y-1 px-3">
              <p className="font-semibold text-[#0A192F]">Incharge: {CAMPUS_INFO.incharge}</p>
              <p>{CAMPUS_INFO.hours}</p>
              <p className="font-mono tabular-nums">{CAMPUS_INFO.landline} · {CAMPUS_INFO.whatsapp}</p>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
