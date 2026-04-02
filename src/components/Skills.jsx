import { motion } from 'framer-motion';
import { FiLayout, FiCode, FiPenTool, FiMousePointer } from 'react-icons/fi';

const skillCategories = [
  {
    icon: <FiLayout />,
    title: 'Core Skills',
    color: 'var(--accent)',
    skills: ['UI/UX Layout', 'Frontend Dev', 'Responsive Web Design', 'Component-Based Design'],
  },
  {
    icon: <FiCode />,
    title: 'Frontend Tech',
    color: 'var(--accent-alt)',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'WordPress'],
  },
  {
    icon: <FiPenTool />,
    title: 'Design Tools',
    color: 'var(--text-secondary)',
    skills: ['Figma', 'Photoshop', 'Illustrator', 'Canva'],
  },
  {
    icon: <FiMousePointer />,
    title: 'Tools & Interaction',
    color: 'var(--text-muted)',
    skills: ['GitHub', 'Netlify', 'GSAP', 'UI Interactions'],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper">
      {/* Background accent */}
      <div style={{ position: 'absolute', top: '50%', left: 0, width: '320px', height: '320px', background: 'var(--accent-glow)', borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />

      <div className="container-main">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-label">My Expertise</span>
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="section-divider" style={{ marginBottom: '16px' }} />
          <p className="section-subtitle">
            Crafting seamless UI/UX and clean code
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid-4"
        >
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="glass-card glow-effect"
              style={{ padding: '24px' }}
            >
              {/* Icon & Title */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div
                  className="icon-box-sm"
                  style={{
                    background: 'var(--accent-glow)',
                    color: cat.color,
                    border: '1px solid var(--border-color)',
                  }}
                >
                  {cat.icon}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--text-primary)', fontSize: '1rem' }}>
                  {cat.title}
                </h3>
              </div>

              {/* Skills Tags */}
              <div className="flex-wrap-gap">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="tag"
                    style={{
                      background: 'var(--bg-secondary)',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border-color)',
                      cursor: 'default',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech stack bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card tech-stack-bar"
          style={{ marginTop: '48px', gap: '32px' }}
        >
          {['HTML5', 'CSS3', 'JS', 'React', 'Figma', 'Git'].map((tech) => (
            <motion.div
              key={tech}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'default' }}
              whileHover={{ y: -4 }}
            >
              <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                background: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-primary)', fontSize: '0.75rem', fontWeight: 700,
                transition: 'border-color 0.3s ease'
              }}>
                {tech.slice(0, 2).toUpperCase()}
              </div>
              <span style={{ fontSize: '0.625rem', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                {tech}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
