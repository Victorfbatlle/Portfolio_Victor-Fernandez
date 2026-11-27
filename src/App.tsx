import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutAndJourneySection } from './components/AboutAndJourneySection';
import { ContactFooter } from './components/ContactFooter';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('vf-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 dark:bg-[#050505] dark:text-zinc-100 transition-colors duration-200">
      <Navbar />
      <main>
        <HeroSection theme={theme} onToggleTheme={toggleTheme} />
        <ProjectsSection />
        <AboutAndJourneySection />
        <ContactFooter theme={theme} onToggleTheme={toggleTheme} />
      </main>
    </div>
  );
};

export default App;
