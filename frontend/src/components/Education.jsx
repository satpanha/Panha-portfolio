import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationContent } from '../../lib/data';

export default function Education() {
  return (
    <motion.section
      id="education"
      className="section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">02 / EDUCATION</span>
          <h2 className="section-title">The foundation behind <span>the work.</span></h2>
          <p className="section-description">A project-based education focused on software engineering and applied technology.</p>
        </div>

        <article className="education-card">
          <div className="education-icon"><GraduationCap size={26} /></div>
          <div>
            <h3 className="education-degree">{educationContent.degree}</h3>
            <p className="education-specialization">{educationContent.specialization}</p>
            <p className="education-institution">{educationContent.institution}</p>
            <div className="education-meta">
              <span>{educationContent.period}</span>
              <span>{educationContent.expected}</span>
            </div>
          </div>
        </article>
      </div>
    </motion.section>
  );
}
