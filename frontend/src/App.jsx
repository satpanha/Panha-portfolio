import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Volunteer from './components/Volunteer.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

const navLinks = ['Home', 'About', 'Education', 'Skills', 'Experience', 'Leadership', 'Projects', 'Contact'];

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return window.localStorage.getItem('panha-theme') === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('panha-theme', theme);
  }, [theme]);

  return (
    <div className="site-shell">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'var(--surface)',
            color: 'var(--text)',
            border: '1px solid var(--line)',
            borderRadius: '14px',
          },
        }}
      />
      <Navbar
        logoText="Sat Panha"
        navLinks={navLinks}
        theme={theme}
        onThemeToggle={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
      />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Volunteer />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
