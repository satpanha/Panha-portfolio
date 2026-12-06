import { motion } from 'framer-motion';
import { experienceContent } from '../../lib/data';

export default function Experience() {
  return (
    <motion.section
      id="experience"
      className="section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">04 / EXPERIENCE</span>
          <h2 className="section-title">Learning by <span>building with teams.</span></h2>
          <p className="section-description">
            Professional and project-coordination experience across software delivery and early-stage product work.
          </p>
        </div>

        <div className="experience-list">
          {experienceContent.jobs.map((job) => (
            <article className="experience-card" key={job.id}>
              <div className="experience-topline">
                <span className="experience-type">{job.type}</span>
                <span className="experience-period">{job.period}</span>
              </div>
              <h3 className="experience-title">{job.title}</h3>
              <p className="experience-company">{job.company}</p>
              <p className="experience-description">{job.description}</p>
              {job.highlights && (
                <ul className="experience-highlights">
                  {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              )}
              {job.stack && (
                <div className="project-tags">
                  {job.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
