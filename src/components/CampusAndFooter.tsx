import { Building2, Clock, Mail, MapPin, MessageSquare, Phone, UserCheck } from 'lucide-react';
import { CAMPUS_INFO } from '../data/campusInfo';
import { PitacEmblem } from './PitacEmblem';

interface CampusAndFooterProps {
  onOpenAiTools: () => void;
}

export function CampusAndFooter({ onOpenAiTools }: CampusAndFooterProps) {
  return (
    <>
      {/* Official Campus Leadership & Contact Section */}
      <section id="campus-leadership" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl pb-8 border-b border-slate-200">
            <p className="text-xs font-semibold tracking-wider text-[#01411C] uppercase">
              Regional Campus &amp; Institutional Directory
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F]"
              style={{ textWrap: 'balance' }}
            >
              PITAC Regional Centre Karachi, Sindh
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Operating under the {CAMPUS_INFO.ministry} to strengthen industrial productivity,
              applied automation, and technical skill certification across Sindh.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#01411C]">
                <UserCheck className="w-4 h-4" />
                Leadership
              </div>
              <div className="text-base font-bold text-[#0A192F]">{CAMPUS_INFO.incharge}</div>
              <div className="text-xs text-slate-600">{CAMPUS_INFO.inchargeTitle}</div>
              <div className="text-xs text-slate-500 pt-1">{CAMPUS_INFO.organization}</div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#01411C]">
                <MapPin className="w-4 h-4" />
                Campus Address
              </div>
              <div className="text-sm font-semibold text-[#0A192F] leading-snug">
                {CAMPUS_INFO.address}
              </div>
              <div className="text-xs text-slate-500 pt-1">Karachi, Sindh, Pakistan</div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#01411C]">
                <Clock className="w-4 h-4" />
                Operating Hours
              </div>
              <div className="text-sm font-semibold text-[#0A192F]">{CAMPUS_INFO.hours}</div>
              <div className="text-xs text-slate-500 pt-1">
                Walk-in counseling and laboratory tours available on weekdays.
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#01411C]">
                <Phone className="w-4 h-4" />
                Direct Channels
              </div>
              <div className="space-y-1.5 text-xs font-mono tabular-nums">
                <div className="flex items-center gap-2 text-[#0A192F]">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <a href={CAMPUS_INFO.landlineHref} className="hover:text-[#01411C]">
                    {CAMPUS_INFO.landline}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-[#0A192F]">
                  <MessageSquare className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                  <a
                    href={`https://wa.me/${CAMPUS_INFO.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#01411C]"
                  >
                    {CAMPUS_INFO.whatsapp}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-[#0A192F]">
                  <Mail className="w-3.5 h-3.5 text-[#01411C] shrink-0" />
                  <a href={`mailto:${CAMPUS_INFO.officialEmailGov}`} className="hover:text-[#01411C]">
                    {CAMPUS_INFO.officialEmailGov}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-[#0A192F]">
                  <Mail className="w-3.5 h-3.5 text-[#01411C] shrink-0" />
                  <a href={`mailto:${CAMPUS_INFO.officialEmailInfo}`} className="hover:text-[#01411C]">
                    {CAMPUS_INFO.officialEmailInfo}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Institutional Footer */}
      <footer id="contact-footer" className="bg-[#0A192F] text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <PitacEmblem size="sm" />
                <div>
                  <div className="text-base font-bold text-white">{CAMPUS_INFO.regionalCenter}</div>
                  <div className="text-xs text-slate-400">{CAMPUS_INFO.ministry}</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
                {CAMPUS_INFO.organization} — {CAMPUS_INFO.motto}. Led by{' '}
                <span className="text-white font-medium">
                  {CAMPUS_INFO.inchargeTitle}: {CAMPUS_INFO.incharge}
                </span>
                .
              </p>
              <p className="text-xs font-medium text-[#FBBF24]">
                {CAMPUS_INFO.certificationEndorsement}
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-xs sm:text-sm">
              <div className="font-semibold text-white">Portal Navigation</div>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a href="#vision-mission" className="hover:text-white transition-colors">
                    Vision, Mission &amp; Strategic Plan
                  </a>
                </li>
                <li>
                  <a href="#courses" className="hover:text-white transition-colors">
                    Course Catalog (312 Programs)
                  </a>
                </li>
                <li>
                  <a href="#registration-form" className="hover:text-white transition-colors">
                    Student Admission Form
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenAiTools}
                    className="hover:text-white transition-colors text-left"
                  >
                    All AI Tools Directory
                  </button>
                </li>
                <li>
                  <a href="#campus-leadership" className="hover:text-white transition-colors">
                    Campus &amp; Leadership
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-xs sm:text-sm">
              <div className="font-semibold text-white">Official Karachi Office</div>
              <div className="space-y-1.5 text-slate-400">
                <p className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                  <span>{CAMPUS_INFO.address}</span>
                </p>
                <p className="font-mono tabular-nums">
                  Landline: {CAMPUS_INFO.landline} · WhatsApp: {CAMPUS_INFO.whatsapp}
                </p>
                <p className="font-mono">
                  {CAMPUS_INFO.officialEmailGov} · {CAMPUS_INFO.officialEmailInfo}
                </p>
                <p>{CAMPUS_INFO.hours}</p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              &copy; {new Date().getFullYear()} {CAMPUS_INFO.organization} ({CAMPUS_INFO.regionalCenter}).
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1">
              <span>
                {CAMPUS_INFO.inchargeTitle}: <strong className="text-slate-200">{CAMPUS_INFO.incharge}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>
                WebDesigner: <strong className="text-[#FBBF24]">{CAMPUS_INFO.webDesigner}</strong>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
