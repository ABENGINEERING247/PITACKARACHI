import { useEffect } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, X } from 'lucide-react';
import { CAMPUS_INFO } from '../data/campusInfo';
import { PitacEmblem } from './PitacEmblem';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreCourses: () => void;
  onApplyNow: () => void;
}

export function WelcomeModal({
  isOpen,
  onClose,
  onExploreCourses,
  onApplyNow,
}: WelcomeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A192F]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-[#F8FAFC] border border-slate-200 rounded-xl shadow-2xl overflow-hidden">
        {/* Top institutional green & amber accent rule */}
        <div className="h-2 w-full bg-gradient-to-r from-[#01411C] via-[#01411C] to-[#D97706]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close welcome dialog"
          className="absolute top-5 right-5 w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#0A192F] hover:border-slate-300 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01411C]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8 md:p-10">
          {/* Emblem & Ministry Line */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 border-b border-slate-200">
            <PitacEmblem size="lg" />
            <div className="pr-8">
              <p className="text-xs font-medium tracking-wide text-[#01411C]">
                {CAMPUS_INFO.ministry}
              </p>
              <p className="text-sm font-semibold text-[#0A192F] mt-0.5">
                {CAMPUS_INFO.organization}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {CAMPUS_INFO.regionalCenter}
              </p>
            </div>
          </div>

          {/* Headline & Leadership */}
          <div className="py-6">
            <h2
              id="welcome-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A192F] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              Welcome You All in PITAC Regional Center Karachi Website
            </h2>

            <div className="mt-4 p-4 rounded-lg bg-[#0A192F] text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <p className="text-xs text-slate-300">Institutional Leadership</p>
                <p className="text-base font-semibold text-white tracking-wide">
                  Regional Centre Incharge: <span className="text-[#FBBF24]">{CAMPUS_INFO.incharge}</span>
                </p>
              </div>
              <div className="text-xs font-mono tabular-nums text-slate-300 sm:text-right">
                <div>{CAMPUS_INFO.landline}</div>
                <div>{CAMPUS_INFO.officialEmailGov}</div>
              </div>
            </div>

            <div className="mt-4 px-4 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-semibold text-[#01411C]">
              {CAMPUS_INFO.certificationEndorsement}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#01411C] shrink-0 mt-0.5" />
                <span>312+ Industry Programs across 6 specialized technical faculties</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#01411C] shrink-0 mt-0.5" />
                <span>02-Day Bootcamps, 02-Week Intensives &amp; 01-Month Certifications</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#01411C] shrink-0 mt-0.5" />
                <span>P.E.C.H.S. Block-06 Campus, near Main Shahrah-e-Faisal, Karachi</span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCourses}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#01411C] hover:bg-[#04632D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01411C]"
              >
                <BookOpen className="w-4 h-4" />
                Explore Courses
              </button>
              <button
                type="button"
                onClick={onApplyNow}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              Continue to Portal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
