import { motion } from 'framer-motion';
import { skillsContent } from '../../lib/data';

export default function Skills() {
  return (
    <motion.section
      id="skills"
      className="section section-muted"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">03 / CAPABILITIES</span>
          <h2 className="section-title">Tools I use to <span>solve problems.</span></h2>
          <p className="section-description">
            A practical skill set built through internship work, academic projects, and continuous hands-on learning.
          </p>
        </div>

        <div className="featured-skills" aria-label="Featured skills">
          {skillsContent.featured.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
        </div>

        <div className="skill-grid">
          {skillsContent.categories.map((category) => (
            <article className="skill-card" key={category.name}>
              <h3>{category.name}</h3>
              <div className="skill-list">
                {category.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
