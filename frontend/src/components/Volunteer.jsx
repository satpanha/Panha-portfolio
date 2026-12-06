import { motion } from 'framer-motion';
import { volunteerContent } from '../../lib/data';

export default function Volunteer() {
  return (
    <motion.section
      id="leadership"
      className="section section-muted"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">05 / LEADERSHIP & COMMUNITY</span>
          <h2 className="section-title">Good delivery takes <span>good teamwork.</span></h2>
          <p className="section-description">
            I have also developed planning, communication, and coordination skills through student leadership and community events.
          </p>
        </div>

        <div className="volunteer-grid">
          {volunteerContent.roles.map((role) => (
            <article className="volunteer-card" key={role.id}>
              <span className="volunteer-period">{role.years}</span>
              <h3 className="volunteer-title">{role.title}</h3>
              <p className="volunteer-organization">{role.organization}</p>
              <p className="volunteer-description">{role.description}</p>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
