import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="contact"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="section-surface" style={{ padding: '2rem', textAlign: 'center' }}>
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
            marginBottom: '2rem'
          }}
        >
          wlsnchqt@gmail.com
        </a>
        <div className="hero-actions" style={{ justifyContent: 'center', marginTop: '0' }}>
          <a href="https://linkedin.com/in/wilson-chiquito" className="btn" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/Shimagure" className="btn" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </motion.section>
  );
}
