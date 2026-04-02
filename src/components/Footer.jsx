import { FaLinkedinIn, FaGithub, FaDribbble } from 'react-icons/fa';
import { FiHeart, FiArrowUp } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ borderTop: '1px solid var(--border-color)', width: '100%' }}>
      <div className="container-main" style={{ paddingTop: '48px', paddingBottom: '48px' }}>
        <div className="footer-inner">
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
              <span className="gradient-text">M</span>
              <span style={{ color: 'var(--text-primary)' }}>anas</span>
            </span>
            <span style={{ color: 'var(--border-color)' }}>|</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Front-End Developer</span>
          </div>

          {/* Social */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {[
              { icon: <FaLinkedinIn />, href: '#' },
              { icon: <FaGithub />, href: '#' },
              { icon: <FaDribbble />, href: '#' },
            ].map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                whileHover={{ y: -2 }}
                className="social-icon"
                style={{ width: '36px', height: '36px', fontSize: '0.875rem' }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--border-color)', margin: '32px 0' }} />

        <div className="footer-inner">
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            © 2026 Manas. Crafted with <FiHeart style={{ color: 'var(--text-muted)', fontSize: '0.625rem' }} /> and React
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '8px 16px', borderRadius: '9999px',
              background: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
              fontSize: '0.75rem', color: 'var(--text-secondary)', cursor: 'pointer',
              transition: 'all 0.3s ease', fontFamily: 'var(--font-primary)'
            }}
          >
            <FiArrowUp style={{ fontSize: '0.875rem' }} />
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
