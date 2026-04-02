import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import { FaLinkedinIn, FaGithub, FaDribbble } from 'react-icons/fa';
import profilePic from '../assets/profile2.jpg';

export default function Hero() {
  return (
    <section
      id="home"
      className="grid-bg"
      style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', width: '100%' }}
    >
      {/* Background orbs - subtler monochrome */}
      <div style={{ position: 'absolute', top: '80px', left: '40px', width: '300px', height: '300px', background: 'var(--accent-glow)', borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '80px', right: '40px', width: '400px', height: '400px', background: 'var(--accent-glow)', borderRadius: '50%', filter: 'blur(120px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'var(--accent-glow)', borderRadius: '50%', filter: 'blur(150px)', pointerEvents: 'none', opacity: 0.5 }} />

      <div className="container-main" style={{ paddingTop: '112px', paddingBottom: '80px', width: '100%' }}>
        <div className="hero-grid">
          {/* Left Column - Text */}
          <div style={{ order: 2 }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '6px 16px', borderRadius: '9999px',
                background: 'var(--bg-card)', border: '1px solid var(--border-color)',
                marginBottom: '24px'
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)', animation: 'pulse-glow 2s infinite' }} />
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Available for freelance work</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: '24px' }}
            >
              <span style={{ color: 'var(--text-secondary)', fontSize: 'clamp(1rem, 2vw, 1.25rem)', fontWeight: 400, fontFamily: 'var(--font-primary)', display: 'block', marginBottom: '8px' }}>
                Hi, I'm Manas
              </span>
              Front-End{' '}
              <span className="gradient-text">Developer</span>
              <br />
              & <span className="gradient-text-alt">Designer</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ color: 'var(--text-secondary)', fontSize: 'clamp(0.95rem, 1.5vw, 1.125rem)', lineHeight: 1.7, maxWidth: '520px', marginBottom: '32px' }}
            >
              Blending thoughtful UI design with clean, responsive development 
              to create websites that look great and perform flawlessly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '40px' }}
            >
              <a href="#contact" className="btn-primary">
                <FiArrowRight style={{ fontSize: '1.125rem' }} />
                Get in Touch
              </a>
              <a href="/certificates/cv_main.pdf" download="cv_main.pdf" className="btn-outline">
                <FiDownload style={{ fontSize: '1.125rem' }} />
                Download CV
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ display: 'flex', alignItems: 'center', gap: '16px' }}
            >
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 500 }}>Follow me</span>
              <span style={{ width: '32px', height: '1px', background: 'var(--border-color)' }} />
              {[
                { icon: <FaLinkedinIn />, href: 'https://linkedin.com', label: 'LinkedIn' },
                { icon: <FaGithub />, href: 'https://github.com', label: 'GitHub' },
                { icon: <FaDribbble />, href: 'https://dribbble.com', label: 'Dribbble' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="social-icon"
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ order: 1, display: 'flex', justifyContent: 'center' }}
          >
            <div style={{ position: 'relative' }}>
              {/* Decorative rings */}
              <div style={{ position: 'absolute', inset: '-16px', borderRadius: '50%', border: '1px solid var(--border-color)', animation: 'spin 30s linear infinite' }} />
              <div style={{ position: 'absolute', inset: '-32px', borderRadius: '50%', border: '1px dashed var(--border-color-light)', animation: 'spin 45s linear infinite reverse' }} />
              
              {/* Avatar container */}
              <div className="avatar-container">
                <img 
                  src={profilePic} 
                  alt="Manas" 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover', 
                    objectPosition: 'center 5%', 
                    transform: 'scale(1.25)', 
                    transformOrigin: 'center 5%', 
                    transition: 'transform 0.5s ease'
                  }} 
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card floating-badge"
                style={{ right: '-16px', top: '32px' }}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-primary)' }}>React.js</span>
              </motion.div>

              <motion.div
                animate={{ y: [8, -8, 8] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card floating-badge"
                style={{ left: '-24px', bottom: '64px' }}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-alt)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-primary)' }}>UI/UX</span>
              </motion.div>

              <motion.div
                animate={{ y: [-6, 10, -6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card floating-badge"
                style={{ right: '0', bottom: '16px' }}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--text-muted)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-primary)' }}>Design</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)' }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ width: '24px', height: '40px', borderRadius: '9999px', border: '2px solid var(--border-color-light)', display: 'flex', justifyContent: 'center', paddingTop: '4px' }}
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
