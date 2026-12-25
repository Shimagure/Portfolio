import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={variants}
      transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
      className="hero"
    >
      <div className="hero-content">
        <h1 style={{ fontSize: '2.5rem', margin: '0', lineHeight: '1.1', color: 'var(--text-primary)' }}>
          Wilson Chiquito
        </h1>
        <h2 style={{ fontSize: '1.5rem', margin: '1rem 0', fontWeight: '600', color: 'var(--accent-secondary)', lineHeight: '1.2' }}>
          QA Specialist | IT Support Professional
        </h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '550px', marginBottom: '2rem' }}>
          Combining enterprise IT support experience with hands-on software quality assurance. Focused on functional testing, Playwright automation, defect investigation, and delivering reliable web applications.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn">View Projects</a>
          <a
            href="/Wilson_Chiquito_Resume.pdf"
            className="btn"
            style={{
              background: 'transparent',
              border: '1px solid var(--accent-secondary)',
              color: 'var(--accent-secondary)'
            }}
            download="Wilson_Chiquito_Resume.pdf"
          >
            Download Resume
          </a>
        </div>
      </div>
      <img
        src="/images/hero-portrait.jpeg"
        alt="Wilson Chiquito - QA Specialist and IT Support Professional"
        className="hero-portrait"
      />
    </motion.section>
  );
}
