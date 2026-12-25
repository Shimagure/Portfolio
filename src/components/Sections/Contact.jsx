import { motion, useReducedMotion } from "framer-motion";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.section
      id="contact"
      className="contact"
      initial="hidden"
      whileInView="visible"
      variants={variants}
      viewport={{ once: true }}
    >
      <div className="section-surface" style={{ padding: '2rem', textAlign: 'center', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
        <h2>Contact</h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
          Have a project in mind or want to discuss QA automation? Let's connect.
        </p>
        <a
          href="mailto:wlsnchqt@gmail.com"
          style={{
            fontSize: '1.4rem',
            fontWeight: '600',
            color: 'var(--accent-secondary)',
            textDecoration: 'none',
            display: 'block',
            marginBottom: '1.5rem'
          }}
        >
          wlsnchqt@gmail.com
        </a>
        <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '0', gap: 'var(--space-md)' }}>
          <a href="https://linkedin.com/in/wilson-chiquito" className="btn" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/Shimagure" className="btn" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </motion.section>
  );
}
