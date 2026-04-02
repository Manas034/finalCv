import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { FiTarget, FiLayers, FiSmartphone } from 'react-icons/fi';

const approach = [
  { step: '01', icon: <FiTarget />, title: 'Understand users & goals', color: 'var(--accent)' },
  { step: '02', icon: <FiLayers />, title: 'Create clean UI layouts', color: 'var(--accent-alt)' },
  { step: '03', icon: <FiSmartphone />, title: 'Responsive experiences', color: 'var(--text-secondary)' },
];

const stats = [
  { value: 2, suffix: '+', label: 'Years Of Experience' },
  { value: 15, suffix: '+', label: 'Projects Completed' },
  { value: 5, suffix: '+', label: 'Clients Served' },
];

function AnimatedCounter({ end, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let current = 0;
    const increment = end / 40;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 30);
    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <span ref={ref} className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 700 }}>
      {String(count).padStart(2, '0')}{suffix}
    </span>
  );
}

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

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card"
          style={{ padding: '40px', maxWidth: '640px', margin: '0 auto' }}
        >
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div key={i} style={{ position: 'relative' }}>
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                <p style={{ color: 'var(--text-secondary)', fontSize: 'clamp(0.7rem, 1vw, 0.875rem)', marginTop: '4px', fontWeight: 500 }}>{stat.label}</p>
                {i < stats.length - 1 && (
                  <div style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', width: '1px', height: '48px', background: 'var(--border-color)' }} />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
