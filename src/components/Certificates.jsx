import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiCalendar, FiAward } from 'react-icons/fi';

const certificates = [
  {
    title: 'Hardware & Operating Systems',
    issuer: 'IBM (Coursera)',
    date: 'September 2024',
    url: 'https://coursera.org/verify/20J0AGEJYKSJ',
    description: 'Authorized by IBM, this course provides an in-depth understanding of hardware components and operating system fundamentals.',
    image: '/certificates/hardware.png',
  },
  {
    title: 'Python for ML/AI',
    issuer: 'CSE Pathshala',
    date: 'March 2024',
    id: 'CP-20240203-PY419',
    description: 'An intensive course on Python programming focused on foundations for Machine Learning and Artificial Intelligence.',
    image: '/certificates/python.png',
  },
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 400 : -400,
    opacity: 0,
    scale: 0.92,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    x: direction < 0 ? 400 : -400,
    opacity: 0,
    scale: 0.92,
  }),
};

export default function Certificates() {
  const [[current, direction], setCurrent] = useState([0, 0]);

  const paginate = (newDirection) => {
    const next =
      (current + newDirection + certificates.length) % certificates.length;
    setCurrent([next, newDirection]);
  };

  const cert = certificates[current];

  return (
    <section id="certificates" className="section-wrapper">
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          height: '500px',
          background: 'var(--accent-glow)',
          borderRadius: '50%',
          filter: 'blur(180px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-main">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-label">Achievements</span>
          <h2 className="section-title">
            My <span className="gradient-text">Certificates</span>
          </h2>
          <div className="section-divider" style={{ marginBottom: '16px' }} />
          <p className="section-subtitle">
            Credentials and certifications I've earned along my learning journey
          </p>
        </motion.div>

        <div className="cert-compact-grid">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="cert-card-sleek glass-card"
            >
              <div className="cert-card-preview">
                <img src={cert.image} alt={cert.title} />
                <div className="cert-card-overlay">
                  {cert.url ? (
                    <a href={cert.url} target="_blank" rel="noopener noreferrer" className="cert-link-icon">
                      <FiAward />
                    </a>
                  ) : (
                    <span className="cert-id-badge">{cert.id}</span>
                  )}
                </div>
              </div>
              
              <div className="cert-card-content">
                <div className="cert-card-tag">
                  <FiCalendar className="icon" />
                  {cert.date}
                </div>
                <h3 className="cert-card-title">{cert.title}</h3>
                <p className="cert-card-issuer">{cert.issuer}</p>
                <p className="cert-card-text">{cert.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
