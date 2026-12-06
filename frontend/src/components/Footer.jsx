import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { siteConfig } from '../../lib/data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">{siteConfig.name}</div>
          <p className="footer-note">Software Developer · Full-Stack Development & Applied Data Science</p>
        </div>
        <div className="footer-socials">
          <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href={'mailto:' + siteConfig.email} aria-label="Email"><Mail size={17} /></a>
          <a href="#home" aria-label="Back to top"><ArrowUp size={17} /></a>
        </div>
        <div className="footer-copyright">© {new Date().getFullYear()} Sat Panha. All rights reserved.</div>
      </div>
    </footer>
  );
}
