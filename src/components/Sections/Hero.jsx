import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="hero"
    >
      <div className="hero-content">
        <h1 style={{ fontSize: '3rem', margin: '0', lineHeight: '1.1', color: 'var(--text-primary)' }}>
          QA & Test Automation Specialist
        </h1>
        <h2 style={{ fontSize: '3.5rem', margin: '1rem 0', fontWeight: '800', color: 'var(--text-primary)', lineHeight: '1', whiteSpace: 'nowrap' }}>
          Wilson Chiquito
        </h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--accent-secondary)', margin: '0 0 1rem 0', fontWeight: '500' }}>
          Enterprise IT Support Professional transitioning into Quality Assurance
        </p>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '500px', marginBottom: '2rem' }}>
          Combining 3+ years of enterprise endpoint support with a sharp focus on web application testing
          and Playwright automation.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn">View Projects</a>
        </div>
      </div>
      <img
        src="/images/hero-portrait.jpeg"
        alt="Wilson D.C. Chiquito - IT Support & QA Specialist"
        className="hero-portrait"
      />
    </motion.section>
  );
}
