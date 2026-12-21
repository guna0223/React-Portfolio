import React from 'react';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import TerminalHeader from './components/TerminalHeader';
import CliPrompt from './components/CliPrompt';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <ToastProvider>
      <div className="terminal-app-root min-h-screen bg-terminal-bg text-terminal-text selection:bg-[#238636] selection:text-white">
        <Navbar />

        <main className="terminal-layout" role="main">
          <div className="terminal-window">
            <TerminalHeader />

            <div className="terminal-content">
              {/* Optional Interactive CLI command input */}
              <CliPrompt />

              {/* Portfolio Sections */}
              <HomeSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <ExperienceSection />
              <EducationSection />
              <ContactSection />

              {/* Terminal Session Footer */}
              <Footer />
            </div>
          </div>
        </main>
      </div>
    </ToastProvider>
  );
}

export default App;
