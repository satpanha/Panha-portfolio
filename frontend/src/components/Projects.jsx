import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { projectsContent } from '../../lib/data';

export default function Projects() {
  return (
    <motion.section
      id="projects"
      className="section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">06 / SELECTED WORK</span>
          <h2 className="section-title">Projects built around <span>real problems.</span></h2>
          <p className="section-description">
            A selection of engineering, research, and product-workflow projects. Each item is labelled by its current status.
          </p>
        </div>

        <div className="project-grid">
          {projectsContent.projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className={'project-visual ' + project.visualClass}>
                {project.image ? (
                  <img src={project.image} alt={project.imageAlt} loading="lazy" />
                ) : (
                  <span className="project-monogram">{project.visualLabel}</span>
                )}
                <span className="project-visual-caption">{project.category}</span>
              </div>

              <div className="project-content">
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                  <span className="project-status">{project.status}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-period">{project.period}</p>
                <p className="project-description">{project.description}</p>
                <ul className="project-highlights">
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <div className="project-tags">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
                {project.githubLink && (
                  <a className="project-link" href={project.githubLink} target="_blank" rel="noreferrer">
                    <Github size={15} /> View repository <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
