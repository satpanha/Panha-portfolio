import { motion } from 'framer-motion';

const highlights = [
  { value: '6', label: 'Agile sprints', detail: 'CRM development experience' },
  { value: '4', label: 'Camera prototype', detail: 'Traffic monitoring system' },
  { value: '50+', label: 'Participants', detail: 'Coordinated in a live event' },
];

export default function About() {
  return (
    <motion.section
      id="about"
      className="section section-muted"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55 }}
    >
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">01 / PROFILE</span>
          <h2 className="section-title">Engineering with a <span>practical mindset.</span></h2>
          <p className="section-description">
            I enjoy understanding a problem first, then turning it into a solution that people can actually use.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              I’m a Computer Science student specializing in Software Engineering at the Cambodia Academy of
              Digital Technology (CADT). My work spans full-stack applications, backend services, information
              retrieval, and computer vision.
            </p>
            <p>
              During my software development internship, I contributed to a CRM platform and worked across
              requirements, implementation, testing, and team delivery. In academic projects, I explore how
              software and data can support practical needs—from searching Cambodian legal information to
              monitoring traffic.
            </p>
            <p>
              Beyond development, I enjoy coordinating people, breaking down complex tasks, and helping teams
              move from an idea to a working result. I’m currently strengthening my backend, data, and platform
              engineering skills.
            </p>
            <div className="about-focus-tags">
              <span>Problem solving</span>
              <span>Team collaboration</span>
              <span>Continuous learning</span>
            </div>
          </div>

          <div className="about-highlights">
            {highlights.map((item) => (
              <div className="metric-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
                <small>{item.detail}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
