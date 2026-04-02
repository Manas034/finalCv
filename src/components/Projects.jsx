import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const projects = [
  {
    title: 'E-Commerce Dashboard',
    description: 'A modern e-commerce admin dashboard with real-time analytics, responsive charts, and clean data visualization.',
    tags: ['React', 'Tailwind CSS', 'Chart.js'],
    color: 'var(--accent)',
    gradientFrom: 'var(--accent-glow)',
    gradientTo: 'var(--bg-secondary)',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio with smooth animations, dark theme, and responsive layouts built with modern web technologies.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    color: 'var(--accent-alt)',
    gradientFrom: 'var(--bg-secondary)',
    gradientTo: 'var(--accent-glow)',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Weather Application',
    description: 'A sleek weather app with location-based forecasts, animated weather icons, and a beautiful glassmorphism UI.',
    tags: ['React', 'API Integration', 'CSS3'],
    color: 'var(--text-secondary)',
    gradientFrom: 'var(--accent-glow)',
    gradientTo: 'var(--bg-card)',
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Blog Platform',
    description: 'A clean, minimalist blog platform with markdown support, tag filtering, and a responsive reading experience.',
    tags: ['WordPress', 'PHP', 'Custom Theme'],
    color: 'var(--text-muted)',
    gradientFrom: 'var(--bg-card)',
    gradientTo: 'var(--accent-glow)',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Projects() {
  return (
    <section id="projects" className="section-wrapper">
      {/* Background accent */}
      <div style={{ position: 'absolute', bottom: '80px', right: 0, width: '400px', height: '400px', background: 'var(--accent-glow)', borderRadius: '50%', filter: 'blur(150px)', pointerEvents: 'none' }} />

      <div className="container-main">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-label">My Work</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="section-divider" style={{ marginBottom: '16px' }} />
          <p className="section-subtitle">
            A selection of projects I've worked on recently
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid-2"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="glass-card glow-effect"
              style={{ overflow: 'hidden' }}
            >
              {/* Project Preview */}
              <div
                className="project-preview"
                style={{ background: project.image ? `url(${project.image}) center/cover no-repeat` : `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})` }}
              >
                {!project.image && (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, opacity: 0.1, color: 'var(--text-primary)' }}>
                      {project.title.slice(0, 2)}
                    </div>
                  </div>
                )}
                {/* Decorative elements */}
                <div style={{ position: 'absolute', top: '16px', right: '16px', width: '80px', height: '80px', borderRadius: '50%', opacity: 0.05, background: 'var(--text-secondary)' }} />
                <div style={{ position: 'absolute', bottom: '16px', left: '16px', width: '56px', height: '56px', borderRadius: '8px', opacity: 0.03, background: 'var(--text-muted)', transform: 'rotate(12deg)' }} />

                {/* Hover overlay with links */}
                <div className="project-hover-overlay">
                  <a href="#" className="project-link-btn">
                    <FiExternalLink style={{ fontSize: '1.125rem' }} />
                  </a>
                  <a href="#" className="project-link-btn">
                    <FiGithub style={{ fontSize: '1.125rem' }} />
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div style={{ padding: '24px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px', transition: 'color 0.3s ease' }}>
                  {project.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '16px' }}>
                  {project.description}
                </p>
                <div className="flex-wrap-gap">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tag"
                      style={{
                        background: 'var(--bg-secondary)',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
