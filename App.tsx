
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import GeminiChat from './components/GeminiChat';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen">
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main className="container mx-auto px-4 md:px-8 max-w-6xl pb-24">
        <section id="hero">
          <Hero />
        </section>
        
        <section id="projects" className="py-20">
          <Projects />
        </section>

        <section id="experience" className="py-20">
          <Experience />
        </section>
        
        <section id="skills" className="py-20">
          <Skills />
        </section>

        <section id="education" className="py-20">
          <Education />
        </section>

        <section id="contact" className="py-20">
          <Contact />
        </section>
      </main>

      {/* Persistent Floating Chat Feature */}
      <GeminiChat />

      <footer className="py-8 text-center text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
        <p>© {new Date().getFullYear()} Sohel Chaudhari. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
};

export default App;
