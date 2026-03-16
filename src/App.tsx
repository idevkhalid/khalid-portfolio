import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { AboutAndSkills } from './components/sections/AboutAndSkills';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { GlowBackdrop } from './components/ui/GlowBackdrop';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-transparent font-sans transition-colors duration-300 overflow-x-hidden">
        <GlowBackdrop />
        <Navbar />
        <main>
          <Hero />
          <AboutAndSkills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
