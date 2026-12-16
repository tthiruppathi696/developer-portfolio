import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { profile } from './data/profile';
import './styles/global.css';

const SECTION_IDS = ['home', 'about', 'expertise', 'work', 'resume', 'contact'];
const THEME_KEY = 'portfolio-theme';

function getInitialTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState('home');
  const [resumeAvailable, setResumeAvailable] = useState(false);
  const [checkingResume, setCheckingResume] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#111318' : '#F7F5F0'
    );
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  const toggleTheme = () => {
    const root = document.documentElement;
    root.classList.add('theme-fade');
    window.setTimeout(() => root.classList.remove('theme-fade'), 500);
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  };

  // Resume PDF detection (Vite returns index.html for missing files, so check content type)
  useEffect(() => {
    let cancelled = false;
    fetch(profile.resume.pdfPath, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (!cancelled) setResumeAvailable(res.ok && type.includes('pdf'));
      })
      .catch(() => !cancelled && setResumeAvailable(false))
      .finally(() => !cancelled && setCheckingResume(false));
    return () => {
      cancelled = true;
    };
  }, []);

  // Active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Scroll reveal
  useEffect(() => {
    const items = document.querySelectorAll('.reveal, .img-reveal');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero resumeAvailable={resumeAvailable} />
        <About resumeAvailable={resumeAvailable} />
        <Skills />
        <Projects />
        <Resume resumeAvailable={resumeAvailable} checkingResume={checkingResume} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}