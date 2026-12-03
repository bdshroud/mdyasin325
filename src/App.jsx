import { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import GlitchIntroPreloader from './components/GlitchIntroPreloader';
import SmoothMotionBackdrop from './components/SmoothMotionBackdrop';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ResumeCvSection from './components/ResumeCvSection';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './components/ProjectDetail';
import ThemeSwitcher from './components/ThemeSwitcher';
import ResumeViewerModal from './components/ResumeViewerModal';

function getProjectIdFromLocation() {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  const match = hash.match(/#project[=-](\d+)/i);
  if (match) return parseInt(match[1], 10);
  const params = new URLSearchParams(window.location.search);
  const p = params.get('project');
  if (p && !isNaN(p)) return parseInt(p, 10);
  return null;
}

export default function App() {
  const [activeProject, setActiveProject] = useState(() => getProjectIdFromLocation());
  const [resumeModal, setResumeModal] = useState({ open: false, mode: 'web' });

  useEffect(() => {
    const onLocationChange = () => {
      setActiveProject(getProjectIdFromLocation());
    };
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeProject]);

  const handleSelectProject = (id) => {
    setActiveProject(id);
    if (id !== null) {
      window.location.hash = `project-${id}`;
    } else if (window.location.hash.startsWith('#project')) {
      window.history.pushState(null, '', window.location.pathname + '#projects');
    }
  };

  const handleOpenResume = (mode = 'web') => {
    setResumeModal({ open: true, mode });
  };

  return (
    <ThemeProvider>
      <div className="relative theme-main-bg theme-text-main min-h-screen">
        {activeProject === null && <GlitchIntroPreloader />}
        <SmoothMotionBackdrop />
        <ScrollProgress />

        <Navbar
          projectPage={activeProject !== null}
          onLogoClick={() => handleSelectProject(null)}
          onOpenResume={handleOpenResume}
        />

        {activeProject !== null ? (
          <>
            <ProjectDetail
              projectId={activeProject}
              onBack={() => handleSelectProject(null)}
              onSelectProject={handleSelectProject}
            />
            <Footer onOpenResume={handleOpenResume} />
          </>
        ) : (
          <>
            <main className="relative overflow-x-hidden">
              <Hero onOpenResume={handleOpenResume} />
              <About />
              <ResumeCvSection onOpenResume={handleOpenResume} />
              <Skills />
              <Experience />
              <Education />
              <Projects onViewDetail={handleSelectProject} />
              <Contact />
            </main>
            <Footer onOpenResume={handleOpenResume} />
          </>
        )}

        <ResumeViewerModal
          isOpen={resumeModal.open}
          mode={resumeModal.mode}
          onModeChange={(mode) => setResumeModal((prev) => ({ ...prev, mode }))}
          onClose={() => setResumeModal((prev) => ({ ...prev, open: false }))}
        />

        <ThemeSwitcher />
      </div>
    </ThemeProvider>
  );
}
