import { useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';

function getHref(label) {
  return '#' + label.toLowerCase().replaceAll(' ', '-');
}

export default function Navbar({ logoText, navLinks, theme, onThemeToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-container">
        <a href="#home" className="brand" aria-label={logoText + ' home'}>
          <span className="brand-mark">SP</span>
          <span>{logoText}</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link} href={getHref(link)} className="nav-link">{link}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onThemeToggle}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={16} /></a>
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a key={link} href={getHref(link)} onClick={() => setMenuOpen(false)}>{link}</a>
          ))}
          <a href="#contact" className="mobile-nav-cta" onClick={() => setMenuOpen(false)}>
            Let’s talk <ArrowUpRight size={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
