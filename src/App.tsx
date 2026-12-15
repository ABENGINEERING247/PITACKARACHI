import { useState } from 'react';
import { AiToolsModal } from './components/AiToolsModal';
import { CampusAndFooter } from './components/CampusAndFooter';
import { CourseCatalog } from './components/CourseCatalog';
import { CourseDetailModal } from './components/CourseDetailModal';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RegistrationForm } from './components/RegistrationForm';
import { VisionMissionSection } from './components/VisionMissionSection';
import { WelcomeModal } from './components/WelcomeModal';
import { ALL_COURSES } from './data/courses';
import { Course } from './types/portal';

export default function App() {
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [aiToolsOpen, setAiToolsOpen] = useState(false);
  const [activeCourseModal, setActiveCourseModal] = useState<Course | null>(null);
  const [registrationCourse, setRegistrationCourse] = useState<Course | null>(null);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreFromWelcome = () => {
    setWelcomeOpen(false);
    setTimeout(() => scrollToSection('courses'), 60);
  };

  const handleApplyFromWelcome = () => {
    setWelcomeOpen(false);
    setTimeout(() => scrollToSection('registration-form'), 60);
  };

  const handleSelectCourseForRegistration = (course: Course) => {
    setRegistrationCourse(course);
    setActiveCourseModal(null);
    setTimeout(() => scrollToSection('registration-form'), 80);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0A192F]">
      <Header onOpenAiTools={() => setAiToolsOpen(true)} />

      <main className="flex-1">
        <HeroSection
          totalCourses={ALL_COURSES.length}
          onOpenAiTools={() => setAiToolsOpen(true)}
          onOpenWelcome={() => setWelcomeOpen(true)}
        />

        <VisionMissionSection />

        <CourseCatalog onSelectCourse={(course) => setActiveCourseModal(course)} />

        <RegistrationForm selectedCourse={registrationCourse} />
      </main>

      <CampusAndFooter onOpenAiTools={() => setAiToolsOpen(true)} />

      {/* Modals */}
      <WelcomeModal
        isOpen={welcomeOpen}
        onClose={() => setWelcomeOpen(false)}
        onExploreCourses={handleExploreFromWelcome}
        onApplyNow={handleApplyFromWelcome}
      />

      <CourseDetailModal
        course={activeCourseModal}
        onClose={() => setActiveCourseModal(null)}
        onSelectForRegistration={handleSelectCourseForRegistration}
      />

      <AiToolsModal
        isOpen={aiToolsOpen}
        onClose={() => setAiToolsOpen(false)}
      />
    </div>
  );
}
