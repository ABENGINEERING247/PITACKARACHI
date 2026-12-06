import { ArrowRight, Award, BookOpen, Cpu, MapPin, Phone, UserCheck } from 'lucide-react';
import { CAMPUS_INFO } from '../data/campusInfo';
import { PitacEmblem } from './PitacEmblem';

interface HeroSectionProps {
  totalCourses: number;
  onOpenAiTools: () => void;
  onOpenWelcome: () => void;
}

export function HeroSection({
  totalCourses,
  onOpenAiTools,
  onOpenWelcome,
}: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#0A192F] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-10 lg:pt-16 lg:pb-14">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Narrative & Focal CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#FBBF24] tracking-wide">
                {CAMPUS_INFO.ministry}
              </p>
              <h1
                className="mt-3 font-bold tracking-tight text-white leading-[1.12]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Pakistan Industrial Technical Assistance Centre — Karachi
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Advancing Sindh&apos;s industrial workforce with {totalCourses}+ accredited programs in
                Artificial Intelligence, PLC Automation, Core Engineering, CAD/CAM Simulation,
                ISO Management, and Enterprise Digital Skills.
              </p>

              <div className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-200">
                <Award className="w-4 h-4 text-[#FBBF24] shrink-0" />
                <span>{CAMPUS_INFO.certificationEndorsement}</span>
              </div>

              {/* Action Row */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#courses"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#01411C] hover:bg-[#04632D] border border-emerald-700/60 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24]"
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  Explore {totalCourses} Courses
                </a>
                <button
                  type="button"
                  onClick={onOpenAiTools}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                >
                  <Cpu className="w-4 h-4 shrink-0" />
                  All AI Tools
                </button>
                <a
                  href="#registration-form"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  Apply for Admission
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Institutional Attribution Row */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#FBBF24] shrink-0" />
                <span>
                  {CAMPUS_INFO.inchargeTitle}:{' '}
                  <strong className="text-white font-semibold">{CAMPUS_INFO.incharge}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenWelcome}
                className="text-slate-300 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                View Welcome Brief
              </button>
            </div>
          </div>

          {/* Right Official PITAC Logo & Regional Campus Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-xl bg-white text-[#0A192F] border border-slate-200 p-6 flex flex-col justify-between shadow-lg">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-semibold text-[#01411C]">
                      {CAMPUS_INFO.regionalCenter}
                    </p>
                    <p className="text-xs font-mono text-slate-500 mt-0.5">www.pitac.gov.pk</p>
                  </div>
                  <span className="text-xs font-semibold text-[#0A192F]">
                    {CAMPUS_INFO.motto}
                  </span>
                </div>

                {/* Centered Official PITAC Logo Only */}
                <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 flex flex-col items-center justify-center text-center">
                  <PitacEmblem size="xl" className="border-0 p-0" />
                  <p className="mt-3 text-xs font-semibold text-[#01411C] leading-snug max-w-xs">
                    {CAMPUS_INFO.certificationEndorsement}
                  </p>
                </div>
              </div>

              {/* Campus Direct Details */}
              <div className="mt-5 space-y-2.5 text-xs text-slate-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#01411C] shrink-0 mt-0.5" />
                  <span>{CAMPUS_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2.5 font-mono tabular-nums">
                  <Phone className="w-4 h-4 text-[#01411C] shrink-0" />
                  <span>
                    {CAMPUS_INFO.landline} · WhatsApp: {CAMPUS_INFO.whatsapp}
                  </span>
                </div>
                <p className="text-xs text-slate-500 pt-1">
                  Hours: {CAMPUS_INFO.hours}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Institutional Metrics Strip */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
              {totalCourses}+
            </div>
            <div className="mt-1 text-xs sm:text-sm text-slate-300">
              Ministry-Endorsed Training Programs
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
              06
            </div>
            <div className="mt-1 text-xs sm:text-sm text-slate-300">
              Specialized Industrial Faculties (52+ Each)
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#FBBF24]">
              02d / 02w / 01m
            </div>
            <div className="mt-1 text-xs sm:text-sm text-slate-300">
              Bootcamps, Intensives &amp; Certifications
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
              Mon–Fri
            </div>
            <div className="mt-1 text-xs sm:text-sm text-slate-300">
              9:00 AM – 5:00 PM · P.E.C.H.S. Karachi
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
