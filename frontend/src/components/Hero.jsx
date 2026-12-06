import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import profilePhoto from '../assets/Sat_Panha_CSA.jpg';
import { siteConfig } from '../../lib/data';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="availability-dot" />
            SOFTWARE ENGINEERING STUDENT · CADT
          </div>
          <p className="hero-overline">HELLO, I’M</p>
          <h1 className="hero-title">
            Sat Panha<span className="hero-title-period">.</span>
            <span className="hero-title-sub">Software Developer</span>
          </h1>
          <p className="hero-specialty">Full-Stack Development <span>+</span> Applied Data Science</p>
          <p className="hero-description">
            I build practical software for real-world workflows, from full-stack applications and backend services
            to information retrieval and computer vision prototypes.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={18} /></a>
            <a className="button button-secondary" href="#contact">Get in touch</a>
          </div>

          <div className="hero-socials" aria-label="Social links">
            <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={19} /> GitHub</a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={19} /> LinkedIn</a>
            <a href={'mailto:' + siteConfig.email} aria-label="Send email"><Mail size={19} /> Email</a>
          </div>

          <div className="hero-location"><MapPin size={15} /> {siteConfig.location} <span>·</span> Expected graduation 2027</div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-orbit hero-visual-orbit-one" />
          <div className="hero-visual-orbit hero-visual-orbit-two" />
          <div className="hero-image-frame">
            <img src={profilePhoto} alt="Portrait of Sat Panha" className="hero-image" />
          </div>
          <div className="hero-floating-card">
            <span className="floating-card-label">CURRENT FOCUS</span>
            <strong>Software · Data · Systems</strong>
            <span className="floating-card-note">Building, testing and improving</span>
          </div>
          <a className="hero-scroll-cue" href="#about" aria-label="Scroll to about section"><ArrowDown size={17} /></a>
        </div>
      </div>
    </section>
  );
}
