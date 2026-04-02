import { motion } from 'framer-motion';
import { FiTarget, FiLayers, FiSmartphone } from 'react-icons/fi';

const approach = [
  { step: '01', icon: <FiTarget />, title: 'Understand users & goals', color: 'var(--accent)' },
  { step: '02', icon: <FiLayers />, title: 'Create clean UI layouts', color: 'var(--accent-alt)' },
  { step: '03', icon: <FiSmartphone />, title: 'Responsive experiences', color: 'var(--text-secondary)' },
];



export default function About() {
  return (
    <section id="about" className="section-wrapper">
      {/* Background accents */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '320px', height: '320px', background: 'var(--accent-glow)', borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />

      <div className="container-main">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-label">Get to Know Me</span>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: '720px', margin: '0 auto 64px', textAlign: 'center' }}
        >
          <p style={{ color: 'var(--text-secondary)', fontSize: 'clamp(0.95rem, 1.5vw, 1.125rem)', lineHeight: 1.7 }}>
            I'm a front-end developer and designer passionate about crafting clean, intuitive, 
            and responsive digital experiences. I focus on turning ideas into seamless interfaces by 
            understanding user needs, designing thoughtful UI layouts, and ensuring smooth interactions 
            across devices.
          </p>
        </motion.div>

        {/* My Approach */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '64px' }}
        >
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, textAlign: 'center', marginBottom: '32px', color: 'var(--text-primary)' }}>
            My Approach
          </h3>
          <div className="approach-grid">
            {approach.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card"
                style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}
              >
                <div
                  className="icon-box-sm"
                  style={{
                    background: 'var(--accent-glow)',
                    color: item.color,
                    border: '1px solid var(--border-color)',
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <span style={{ fontSize: '0.625rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 600 }}>
                    Step {item.step}
                  </span>
                  <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-primary)' }}>{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>


      </div>
    </section>
  );
}
