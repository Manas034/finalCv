import { motion } from 'framer-motion';
import { FiLayout, FiCode, FiZap, FiGlobe } from 'react-icons/fi';

const services = [
  {
    icon: <FiLayout />,
    title: 'UI/UX Website Design',
    description: 'Clean, user-focused layouts with clear structure, smooth navigation, and strong visual hierarchy.',
    tags: ['Modern layouts', 'Responsive design'],
    color: 'var(--accent)',
  },
  {
    icon: <FiCode />,
    title: 'Frontend Development',
    description: 'Responsive interfaces using HTML, CSS, and JavaScript for clean, consistent, reliable performance.',
    tags: ['Clean HTML/CSS', 'Smooth Interactions'],
    color: 'var(--accent-alt)',
  },
  {
    icon: <FiZap />,
    title: 'Performance Optimization',
    description: 'Fast, mobile-first websites optimized for speed, accessibility, and dependable performance.',
    tags: ['Speed optimization', 'Asset efficiency'],
    color: 'var(--text-secondary)',
  },
  {
    icon: <FiGlobe />,
    title: 'WordPress Implementation',
    description: 'Lightweight WordPress setups with easy updates, fast loading, and scalable, customizable layouts.',
    tags: ['Theme setup', 'Easy management'],
    color: 'var(--text-muted)',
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

export default function Services() {
  return (
    <section id="services" className="section-wrapper">
      {/* Background accent */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: '400px', height: '400px', background: 'var(--accent-glow)', borderRadius: '50%', filter: 'blur(150px)', pointerEvents: 'none' }} />

      <div className="container-main">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <span className="section-label">What I Do</span>
          <h2 className="section-title">
            My <span className="gradient-text">Services</span>
          </h2>
          <div className="section-divider" style={{ marginBottom: '16px' }} />
          <p className="section-subtitle">
            Designing clean, scalable, responsive websites with attention to every detail
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid-4"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card glow-effect"
              style={{ padding: '24px', cursor: 'default' }}
            >
              {/* Icon */}
              <div
                className="icon-box"
                style={{
                  background: 'var(--accent-glow)',
                  color: service.color,
                  border: '1px solid var(--border-color)',
                  marginBottom: '20px',
                }}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
                {service.title}
              </h3>

              {/* Description */}
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '20px' }}>
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex-wrap-gap">
                {service.tags.map((tag) => (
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
