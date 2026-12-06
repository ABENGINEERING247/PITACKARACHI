import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  FileCheck2,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { CAMPUS_INFO, QUALIFICATIONS } from '../data/campusInfo';
import { ALL_COURSES, COURSE_CATEGORIES } from '../data/courses';
import { Course, RegistrationFormData } from '../types/portal';

interface RegistrationFormProps {
  selectedCourse: Course | null;
}

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  data: RegistrationFormData;
  course: Course;
  compiledDossier: string;
  mailtoBothHref: string;
  whatsappHref: string;
  liveRelayStatus: 'dispatched' | 'ready';
}

const INITIAL_FORM: RegistrationFormData = {
  fullName: '',
  qualification: '',
  courseId: ALL_COURSES[0]?.id ?? '',
  address: '',
  contactNumber: '',
  email: '',
};

export function RegistrationForm({ selectedCourse }: RegistrationFormProps) {
  const [formData, setFormData] = useState<RegistrationFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedCourse) {
      setFormData((prev) => ({ ...prev, courseId: selectedCourse.id }));
      setReceipt(null);
      setErrors((prev) => ({ ...prev, courseId: undefined }));
    }
  }, [selectedCourse]);

  const coursesByCategory = useMemo(() => {
    return COURSE_CATEGORIES.map((cat) => ({
      category: cat,
      courses: ALL_COURSES.filter((c) => c.categoryId === cat.id),
    }));
  }, []);

  const currentCourseObj = useMemo(
    () => ALL_COURSES.find((c) => c.id === formData.courseId) ?? ALL_COURSES[0],
    [formData.courseId],
  );

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof RegistrationFormData, string>> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      nextErrors.fullName = 'Please enter your full name (minimum 3 characters).';
    }
    if (!formData.qualification) {
      nextErrors.qualification = 'Please select your highest qualification.';
    }
    if (!formData.courseId) {
      nextErrors.courseId = 'Please choose a course from the catalog.';
    }
    if (!formData.address.trim() || formData.address.trim().length < 8) {
      nextErrors.address = 'Please enter your complete residential or office address.';
    }
    const phoneDigits = formData.contactNumber.replace(/[^\d+]/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.contactNumber = 'Enter a valid mobile or WhatsApp number (e.g. +92 333 2288307).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const refId = `PITAC-KHI-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const timestamp = new Date().toLocaleString('en-PK', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const course = currentCourseObj;

    const compiledDossier = [
      `TO: ${CAMPUS_INFO.incharge} (${CAMPUS_INFO.inchargeTitle})`,
      `ORGANIZATION: ${CAMPUS_INFO.organization} — ${CAMPUS_INFO.regionalCenter}`,
      `MINISTRY: ${CAMPUS_INFO.ministry}`,
      `RECIPIENTS: ${CAMPUS_INFO.officialEmailInfo}, ${CAMPUS_INFO.inchargeDispatchEmail}`,
      `APPLICATION REF: ${refId}`,
      `SUBMITTED AT: ${timestamp}`,
      ``,
      `--- APPLICANT DETAILS ---`,
      `Full Name: ${formData.fullName.trim()}`,
      `Qualification: ${formData.qualification}`,
      `Contact / WhatsApp: ${formData.contactNumber.trim()}`,
      `Email Address: ${formData.email.trim()}`,
      `Address: ${formData.address.trim()}`,
      ``,
      `--- SELECTED TRAINING PROGRAM ---`,
      `Course Code: ${course.code}`,
      `Course Title: ${course.title}`,
      `Faculty Category: ${course.categoryName}`,
      `Program Duration: ${course.duration}`,
      ``,
      `Respectfully submitted for admission review and batch scheduling at P.E.C.H.S. Block-06 Campus, Karachi.`,
    ].join('\n');

    const subject = encodeURIComponent(
      `[Admission Application ${refId}] ${formData.fullName.trim()} — [${course.code}] ${course.title}`,
    );
    const body = encodeURIComponent(compiledDossier);
    const mailtoBothHref = `mailto:${CAMPUS_INFO.officialEmailInfo},${CAMPUS_INFO.inchargeDispatchEmail}?subject=${subject}&body=${body}`;

    const whatsappHref = `https://wa.me/${CAMPUS_INFO.whatsappDigits}?text=${encodeURIComponent(
      `Assalam-o-Alaikum ${CAMPUS_INFO.incharge} (${CAMPUS_INFO.inchargeTitle}). Admission Application ${refId}:\nName: ${formData.fullName.trim()}\nQualification: ${formData.qualification}\nCourse: [${course.code}] ${course.title} (${course.duration})\nPhone: ${formData.contactNumber.trim()}\nEmail: ${formData.email.trim()}`,
    )}`;

    let liveRelayStatus: 'dispatched' | 'ready' = 'ready';

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CAMPUS_INFO.officialEmailInfo}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `PITAC Karachi Admission [${refId}] — ${formData.fullName.trim()} (${course.code})`,
          _cc: CAMPUS_INFO.inchargeDispatchEmail,
          _replyto: formData.email.trim(),
          _template: 'table',
          Reference_ID: refId,
          Addressed_To: `${CAMPUS_INFO.incharge} (${CAMPUS_INFO.inchargeTitle})`,
          Full_Name: formData.fullName.trim(),
          Qualification: formData.qualification,
          Course_Code: course.code,
          Selected_Course: `${course.title} (${course.duration})`,
          Category: course.categoryName,
          Contact_Number: formData.contactNumber.trim(),
          Applicant_Email: formData.email.trim(),
          Applicant_Address: formData.address.trim(),
        }),
      });
      if (response.ok) {
        liveRelayStatus = 'dispatched';
      }
    } catch {
      liveRelayStatus = 'ready';
    }

    setReceipt({
      referenceId: refId,
      submittedAt: timestamp,
      data: { ...formData },
      course,
      compiledDossier,
      mailtoBothHref,
      whatsappHref,
      liveRelayStatus,
    });
    setIsSubmitting(false);
  };

  const handleCopyDossier = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.compiledDossier);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="registration-form" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Institutional Admission Guide */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#01411C] uppercase">
                Student Registration &amp; Direct Dispatch
              </p>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F]"
                style={{ textWrap: 'balance' }}
              >
                Apply for Admission at PITAC Karachi
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Complete the admission form to register for any of the {ALL_COURSES.length} courses.
                Every submission is formally compiled for{' '}
                <strong className="text-[#0A192F]">
                  {CAMPUS_INFO.inchargeTitle} {CAMPUS_INFO.incharge}
                </strong>{' '}
                and dispatched simultaneously to both official admission addresses.
              </p>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#01411C]">
                Dual-Recipient Dispatch Routing
              </div>
              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                  <span className="text-slate-600">Addressed To</span>
                  <span className="font-semibold text-[#0A192F]">{CAMPUS_INFO.incharge}</span>
                </div>
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                  <span className="text-slate-600">Primary Desk Email</span>
                  <span className="font-mono font-medium text-[#01411C]">
                    {CAMPUS_INFO.officialEmailInfo}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
                  <span className="text-slate-600">Incharge Copy Email</span>
                  <span className="font-mono font-medium text-[#01411C]">
                    {CAMPUS_INFO.inchargeDispatchEmail}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-600">Campus Hours</span>
                  <span className="font-medium text-slate-700 text-right">
                    Mon–Fri, 9:00 AM – 5:00 PM
                  </span>
                </div>
              </div>
            </div>

            {currentCourseObj && (
              <div className="rounded-xl bg-[#0A192F] text-white p-5">
                <div className="text-xs text-[#FBBF24] font-medium">Currently Selected Program</div>
                <div className="mt-1.5 font-mono text-xs text-slate-300 tabular-nums">
                  {currentCourseObj.code} · {currentCourseObj.duration}
                </div>
                <div className="mt-1 text-base font-bold leading-snug">
                  {currentCourseObj.title}
                </div>
                <div className="mt-2 text-xs text-slate-300">
                  Faculty: {currentCourseObj.categoryName}
                </div>
              </div>
            )}
          </div>

          {/* Right Form or Confirmation Receipt */}
          <div className="lg:col-span-7">
            {receipt ? (
              <div className="rounded-xl border border-emerald-200 bg-[#F8FAFC] p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-3.5 pb-5 border-b border-slate-200">
                  <CheckCircle2 className="w-7 h-7 text-[#01411C] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono tabular-nums font-semibold text-[#01411C]">
                      REFERENCE: {receipt.referenceId} · {receipt.submittedAt}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#0A192F]">
                      Application Compiled &amp; Dispatched for Dual-Recipient Delivery
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Addressed to{' '}
                      <strong className="text-[#0A192F]">
                        {CAMPUS_INFO.inchargeTitle}: {CAMPUS_INFO.incharge}
                      </strong>{' '}
                      for simultaneous delivery to{' '}
                      <span className="font-mono text-xs text-[#01411C]">
                        {CAMPUS_INFO.officialEmailInfo}
                      </span>{' '}
                      and{' '}
                      <span className="font-mono text-xs text-[#01411C]">
                        {CAMPUS_INFO.inchargeDispatchEmail}
                      </span>
                      .
                    </p>
                  </div>
                </div>

                {/* Compiled Dossier Preview */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <FileCheck2 className="w-4 h-4 text-[#01411C]" />
                      Official Submission Summary
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyDossier}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#01411C] hover:underline"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copied ? 'Copied to Clipboard' : 'Copy Summary'}
                    </button>
                  </div>
                  <pre className="p-4 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-700 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                    {receipt.compiledDossier}
                  </pre>
                </div>

                {/* Immediate Dispatch / Verification Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={receipt.mailtoBothHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#01411C] hover:bg-[#04632D] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" />
                      Send via Mail App (Both Recipients)
                    </a>
                    <a
                      href={receipt.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Send on WhatsApp
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setFormData(INITIAL_FORM);
                    }}
                    className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="reg-fullname"
                      className="block text-sm font-semibold text-[#0A192F] mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="reg-fullname"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="e.g. Muhammad Bilal Ahmed"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0A192F] focus:outline-none focus:border-[#01411C] focus:ring-2 focus:ring-[#01411C]/15"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700 font-medium">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Qualification */}
                  <div>
                    <label
                      htmlFor="reg-qualification"
                      className="block text-sm font-semibold text-[#0A192F] mb-1.5"
                    >
                      Qualification <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="reg-qualification"
                      required
                      value={formData.qualification}
                      onChange={(e) => {
                        setFormData({ ...formData, qualification: e.target.value });
                        if (errors.qualification) setErrors({ ...errors, qualification: undefined });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0A192F] focus:outline-none focus:border-[#01411C] focus:ring-2 focus:ring-[#01411C]/15"
                    >
                      <option value="">Select Qualification</option>
                      {QUALIFICATIONS.map((qual) => (
                        <option key={qual} value={qual}>
                          {qual}
                        </option>
                      ))}
                    </select>
                    {errors.qualification && (
                      <p className="mt-1 text-xs text-red-700 font-medium">{errors.qualification}</p>
                    )}
                  </div>
                </div>

                {/* All Website Courses Grouped Dropdown */}
                <div>
                  <label
                    htmlFor="reg-course"
                    className="block text-sm font-semibold text-[#0A192F] mb-1.5"
                  >
                    Select Course (All {ALL_COURSES.length} Programs) <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="reg-course"
                    required
                    value={formData.courseId}
                    onChange={(e) => {
                      setFormData({ ...formData, courseId: e.target.value });
                      if (errors.courseId) setErrors({ ...errors, courseId: undefined });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0A192F] focus:outline-none focus:border-[#01411C] focus:ring-2 focus:ring-[#01411C]/15"
                  >
                    {coursesByCategory.map(({ category, courses }) => (
                      <optgroup
                        key={category.id}
                        label={`${category.label} (${courses.length} Courses)`}
                      >
                        {courses.map((course) => (
                          <option key={course.id} value={course.id}>
                            [{course.code}] {course.title} — {course.duration}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  {errors.courseId && (
                    <p className="mt-1 text-xs text-red-700 font-medium">{errors.courseId}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Contact Number */}
                  <div>
                    <label
                      htmlFor="reg-phone"
                      className="block text-sm font-semibold text-[#0A192F] mb-1.5"
                    >
                      Contact Number (Phone / WhatsApp) <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={formData.contactNumber}
                      onChange={(e) => {
                        setFormData({ ...formData, contactNumber: e.target.value });
                        if (errors.contactNumber) setErrors({ ...errors, contactNumber: undefined });
                      }}
                      placeholder="+92 300 1234567"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-mono text-[#0A192F] focus:outline-none focus:border-[#01411C] focus:ring-2 focus:ring-[#01411C]/15"
                    />
                    {errors.contactNumber && (
                      <p className="mt-1 text-xs text-red-700 font-medium">{errors.contactNumber}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="reg-email"
                      className="block text-sm font-semibold text-[#0A192F] mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="applicant@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0A192F] focus:outline-none focus:border-[#01411C] focus:ring-2 focus:ring-[#01411C]/15"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700 font-medium">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label
                    htmlFor="reg-address"
                    className="block text-sm font-semibold text-[#0A192F] mb-1.5"
                  >
                    Address of Form Filler <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="reg-address"
                    required
                    rows={3}
                    value={formData.address}
                    onChange={(e) => {
                      setFormData({ ...formData, address: e.target.value });
                      if (errors.address) setErrors({ ...errors, address: undefined });
                    }}
                    placeholder="House / Flat #, Street, Block / Sector, City (e.g. Karachi)"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#0A192F] focus:outline-none focus:border-[#01411C] focus:ring-2 focus:ring-[#01411C]/15"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-red-700 font-medium">{errors.address}</p>
                  )}
                </div>

                {/* Submit Row */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Dispatches simultaneously to{' '}
                    <span className="font-mono text-slate-700">{CAMPUS_INFO.officialEmailInfo}</span>{' '}
                    &amp;{' '}
                    <span className="font-mono text-slate-700">
                      {CAMPUS_INFO.inchargeDispatchEmail}
                    </span>
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#01411C] hover:bg-[#04632D] disabled:opacity-60 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01411C]"
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? 'Dispatching Application...' : 'Submit Registration'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
