import { useMemo, useState } from 'react';
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, Mail, MessageSquare, Search, X } from 'lucide-react';
import { CAMPUS_INFO, DURATION_FILTERS } from '../data/campusInfo';
import { ALL_COURSES, COURSE_CATEGORIES } from '../data/courses';
import { Course, CourseCategoryId, CourseDuration } from '../types/portal';
import { CourseLogo, getCategoryIcon } from './CourseLogo';

interface CourseCatalogProps {
  onSelectCourse: (course: Course) => void;
}

const PAGE_SIZE = 12;

export function CourseCatalog({ onSelectCourse }: CourseCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategoryId>('ai');
  const [durationFilter, setDurationFilter] = useState<'All' | CourseDuration>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchAllCategories, setSearchAllCategories] = useState(false);
  const [showAllInView, setShowAllInView] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const categoryCounts = useMemo(() => {
    const counts: Record<CourseCategoryId, number> = {
      ai: 0,
      automation: 0,
      management: 0,
      engineering: 0,
      cadcam: 0,
      digital: 0,
    };
    for (const c of ALL_COURSES) {
      counts[c.categoryId] += 1;
    }
    return counts;
  }, []);

  const activeCategoryMeta = useMemo(
    () => COURSE_CATEGORIES.find((c) => c.id === activeCategory) ?? COURSE_CATEGORIES[0],
    [activeCategory],
  );

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_COURSES.filter((course) => {
      if (!searchAllCategories && course.categoryId !== activeCategory) {
        return false;
      }
      if (durationFilter !== 'All' && course.duration !== durationFilter) {
        return false;
      }
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.code.toLowerCase().includes(q) ||
        course.tools.toLowerCase().includes(q) ||
        course.overview.toLowerCase().includes(q) ||
        course.categoryName.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, durationFilter, searchQuery, searchAllCategories]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const visibleCourses = useMemo(() => {
    if (showAllInView) return filteredCourses;
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredCourses.slice(start, start + PAGE_SIZE);
  }, [filteredCourses, safePage, showAllInView]);

  const handleCategoryChange = (catId: CourseCategoryId) => {
    setActiveCategory(catId);
    setSearchAllCategories(false);
    setCurrentPage(1);
    setShowAllInView(false);
  };

  const handleDurationChange = (dur: 'All' | CourseDuration) => {
    setDurationFilter(dur);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <section id="courses" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#01411C] uppercase">
              Academic &amp; Technical Curriculum · {ALL_COURSES.length} Programs
            </p>
            <h2
              className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0A192F]"
              style={{ textWrap: 'balance' }}
            >
              Course Catalog Across 6 Specialized Faculties
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Select any program below to inspect curriculum tools, direct email and WhatsApp
              inquiry channels, or pre-load it into the student admission form.
            </p>
          </div>

          <div className="text-sm text-slate-600 lg:text-right shrink-0">
            <div className="inline-flex items-center gap-1.5 font-semibold text-[#01411C]">
              <Award className="w-4 h-4 shrink-0" />
              <span>{CAMPUS_INFO.certificationEndorsement}</span>
            </div>
            <div className="font-mono tabular-nums font-semibold text-[#0A192F] mt-1">
              52 Programs Per Category
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Click any card for direct admission &amp; inquiry actions
            </div>
          </div>
        </div>

        {/* 6 Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Course Categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {COURSE_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory && !searchAllCategories;
            const CategoryIcon = getCategoryIcon(category.id);
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01411C] ${
                  isActive
                    ? 'bg-[#01411C] text-white border-[#01411C]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0A192F]'
                }`}
              >
                <CategoryIcon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FBBF24]' : 'text-[#01411C]'}`} />
                <span>{category.shortLabel}</span>
                <span
                  className={`font-mono tabular-nums text-xs ${
                    isActive ? 'text-emerald-200' : 'text-slate-400'
                  }`}
                >
                  {categoryCounts[category.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Brief + Search & Duration Filter Bar */}
        <div className="mt-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <h3 className="text-lg font-bold text-[#0A192F]">
                {searchAllCategories
                  ? `All Website Courses (${ALL_COURSES.length} Programs)`
                  : `${activeCategoryMeta.label} (${categoryCounts[activeCategoryMeta.id]} Programs)`}
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {searchAllCategories
                  ? 'Searching simultaneously across all 6 technical faculties and 312 programs.'
                  : activeCategoryMeta.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSearchAllCategories((prev) => !prev);
                setCurrentPage(1);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                searchAllCategories
                  ? 'bg-[#0A192F] text-white border-[#0A192F]'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {searchAllCategories ? 'Showing All 6 Categories' : 'Search Across All 312 Courses'}
            </button>
          </div>

          {/* Search Input & Duration Filter Buttons */}
          <div className="mt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search by course title, code (e.g. AI-105, AUT-201), or tool..."
                aria-label="Search courses by keyword or code"
                className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-slate-300 bg-[#F8FAFC] text-sm text-[#0A192F] placeholder:text-slate-400 focus:outline-none focus:border-[#01411C] focus:ring-2 focus:ring-[#01411C]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Clear course search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by course duration">
              {DURATION_FILTERS.map((dur) => {
                const active = durationFilter === dur;
                return (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => handleDurationChange(dur)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0A192F] text-white border-[#0A192F]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-[#0A192F]'
                    }`}
                  >
                    {dur}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Count & View Toggle */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span className="font-mono tabular-nums">
              Showing {visibleCourses.length} of {filteredCourses.length} matching courses
            </span>
            {filteredCourses.length > PAGE_SIZE && (
              <button
                type="button"
                onClick={() => setShowAllInView((prev) => !prev)}
                className="font-semibold text-[#01411C] hover:underline underline-offset-4"
              >
                {showAllInView
                  ? `Paginate (${PAGE_SIZE} per page)`
                  : `View All ${filteredCourses.length} Programs`}
              </button>
            )}
          </div>
        </div>

        {/* Courses Grid */}
        {visibleCourses.length === 0 ? (
          <div className="mt-8 bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="text-base font-semibold text-[#0A192F]">
              No courses matched your current filter.
            </p>
            <p className="text-sm text-slate-600 mt-1">
              Try clearing the search term, switching duration to All, or searching across all 312 courses.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setDurationFilter('All');
                  setSearchAllCategories(true);
                  setCurrentPage(1);
                }}
                className="px-4 py-2 rounded-lg bg-[#01411C] text-white text-sm font-semibold hover:bg-[#04632D] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCourses.map((course) => (
              <article
                key={course.id}
                onClick={() => onSelectCourse(course)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCourse(course);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${course.code} ${course.title}`}
                className="group bg-white border border-slate-200 hover:border-[#01411C] rounded-xl p-5 flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01411C]"
              >
                <div>
                  {/* Top Row: Course Logo + Code + Duration */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <CourseLogo course={course} size="sm" />
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#01411C]">
                        {course.code}
                      </span>
                    </div>
                    <span
                      className={`font-mono tabular-nums text-xs px-2 py-0.5 rounded-sm font-medium shrink-0 ${
                        course.shortDuration === '02 Days'
                          ? 'bg-amber-50 text-[#B45309] border border-amber-200'
                          : course.shortDuration === '02 Weeks'
                            ? 'bg-slate-100 text-[#0A192F] border border-slate-200'
                            : 'bg-emerald-50 text-[#01411C] border border-emerald-200'
                      }`}
                    >
                      {course.shortDuration}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="mt-3.5 text-base font-bold text-[#0A192F] group-hover:text-[#01411C] transition-colors leading-snug">
                    {course.title}
                  </h4>

                  {/* Category (when viewing all) + Overview */}
                  {searchAllCategories && (
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {course.categoryName}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {course.overview}
                  </p>

                  {/* Tools line */}
                  <p className="mt-3 text-xs text-slate-500 truncate">
                    <span className="font-semibold text-slate-700">Tools:</span> {course.tools}
                  </p>
                </div>

                {/* Direct Inquiry Footer */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2.5 text-slate-500 min-w-0">
                    <span className="inline-flex items-center gap-1 truncate">
                      <Mail className="w-3.5 h-3.5 text-[#01411C] shrink-0" />
                      <span className="truncate">{CAMPUS_INFO.officialEmailInfo}</span>
                    </span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="inline-flex items-center gap-1 shrink-0 font-mono tabular-nums">
                      <MessageSquare className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                      <span>0333-2288307</span>
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#01411C] shrink-0 group-hover:translate-x-0.5 transition-transform">
                    Inquire
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {!showAllInView && totalPages > 1 && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
            <div className="text-xs font-mono tabular-nums text-slate-600">
              Page {safePage} of {totalPages}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((page) => Math.abs(page - safePage) <= 2 || page === 1 || page === totalPages)
                .map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 rounded-lg text-xs font-mono tabular-nums font-semibold border transition-colors ${
                      page === safePage
                        ? 'bg-[#01411C] text-white border-[#01411C]'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
