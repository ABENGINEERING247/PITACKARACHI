import { useEffect } from 'react';
import { Award, CheckSquare, Clock, Mail, MessageSquare, Phone, Wrench, X } from 'lucide-react';
import { CAMPUS_INFO } from '../data/campusInfo';
import { Course } from '../types/portal';
import { CourseLogo } from './CourseLogo';

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
  onSelectForRegistration: (course: Course) => void;
}

export function CourseDetailModal({
  course,
  onClose,
  onSelectForRegistration,
}: CourseDetailModalProps) {
  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  const emailSubject = encodeURIComponent(
    `Course Inquiry: [${course.code}] ${course.title} — PITAC Karachi`,
  );
  const emailBody = encodeURIComponent(
    `Respected Regional Centre Incharge (${CAMPUS_INFO.incharge}),\n\nI would like to inquire about admission, upcoming batch schedule, and fee structure for the following PITAC Regional Centre Karachi program:\n\n- Course Code: ${course.code}\n- Course Title: ${course.title}\n- Category: ${course.categoryName}\n- Duration: ${course.duration}\n\nApplicant Name:\nContact Number:\nQualification:\n\nRegards,`,
  );
  const mailtoHref = `mailto:${CAMPUS_INFO.officialEmailInfo}?subject=${emailSubject}&body=${emailBody}`;

  const whatsappText = encodeURIComponent(
    `Assalam-o-Alaikum PITAC Regional Centre Karachi (Incharge: ${CAMPUS_INFO.incharge}). I want admission & batch details for [${course.code}] ${course.title} (${course.duration}).`,
  );
  const whatsappHref = `https://wa.me/${CAMPUS_INFO.whatsappDigits}?text=${whatsappText}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A192F]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header Bar */}
        <div className="bg-[#0A192F] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <CourseLogo course={course} size="md" />
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-slate-300">
                <span className="text-[#FBBF24] font-semibold">{course.code}</span>
                <span aria-hidden="true">·</span>
                <span>{course.categoryName}</span>
                <span aria-hidden="true">·</span>
                <span>{course.duration}</span>
              </div>
              <h3
                id="course-modal-title"
                className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug"
              >
                {course.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close course details"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#01411C]">
            <Award className="w-4 h-4 shrink-0" />
            <span>{CAMPUS_INFO.certificationEndorsement}</span>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Program Scope &amp; Learning Outcomes
            </h4>
            <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
              {course.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-sm">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Wrench className="w-3.5 h-3.5 text-[#01411C]" />
                Tools &amp; Technical Stack
              </div>
              <p className="mt-1.5 font-medium text-[#0A192F]">{course.tools}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Clock className="w-3.5 h-3.5 text-[#01411C]" />
                Duration &amp; Target Audience
              </div>
              <p className="mt-1.5 font-medium text-[#0A192F]">{course.duration}</p>
              <p className="mt-0.5 text-xs text-slate-600">{course.audience}</p>
            </div>
          </div>

          {/* Official Campus Contact Panel */}
          <div className="rounded-lg bg-[#F8FAFC] border border-slate-200 p-4 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#01411C]">
              PITAC Regional Centre Karachi — Direct Admission Desk
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block">Official Email</span>
                <a
                  href={`mailto:${CAMPUS_INFO.officialEmailInfo}`}
                  className="font-mono font-semibold text-[#0A192F] hover:text-[#01411C] break-all"
                >
                  {CAMPUS_INFO.officialEmailInfo}
                </a>
              </div>
              <div>
                <span className="text-slate-500 block">WhatsApp Desk</span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono tabular-nums font-semibold text-[#0A192F] hover:text-[#01411C]"
                >
                  {CAMPUS_INFO.whatsapp}
                </a>
              </div>
              <div>
                <span className="text-slate-500 block">Campus Landline</span>
                <a
                  href={CAMPUS_INFO.landlineHref}
                  className="font-mono tabular-nums font-semibold text-[#0A192F] hover:text-[#01411C]"
                >
                  {CAMPUS_INFO.landline}
                </a>
              </div>
            </div>
            <p className="text-xs text-slate-500 pt-1 border-t border-slate-200">
              {CAMPUS_INFO.inchargeTitle}: <strong className="text-[#0A192F]">{CAMPUS_INFO.incharge}</strong> · {CAMPUS_INFO.hours}
            </p>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-300 hover:border-[#0A192F] text-[#0A192F] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-4 h-4 text-[#01411C]" />
              Email Inquiry
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-300 hover:border-[#01411C] text-[#01411C] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              WhatsApp Inquiry
            </a>
            <a
              href={CAMPUS_INFO.landlineHref}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-mono tabular-nums font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Campus
            </a>
          </div>

          <button
            type="button"
            onClick={() => onSelectForRegistration(course)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#01411C] hover:bg-[#04632D] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <CheckSquare className="w-4 h-4" />
            Select in Registration Form
          </button>
        </div>
      </div>
    </div>
  );
}
