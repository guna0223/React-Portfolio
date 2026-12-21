import React, { useState } from 'react';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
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
  const [activeSection, setActiveSection] = useState('home');

  return (
    <ToastProvider>
      <div className="min-h-screen bg-terminal-bg text-terminal-text">
        <Navbar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />

        <main className="term-container" role="main">
          <HomeSection />
          <CliPrompt />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
          <Footer />
        </main>
      </div>
    </ToastProvider>
  );
}

export default App;
