import { motion, useReducedMotion } from "framer-motion";

export default function EducationCertifications() {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.section
      id="education"
      className="section-surface"
      initial="hidden"
      whileInView="visible"
      variants={variants}
      viewport={{ once: true }}
    >
      <h2>Education</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        <div className="education-item" style={{ padding: '1rem', borderLeft: '4px solid var(--accent-secondary)' }}>
          <strong style={{ display: 'block', fontSize: '1.1rem' }}>BS Information Technology</strong>
          <p style={{ margin: '0.25rem 0', color: 'var(--text-secondary)' }}>
            Bulacan State Agricultural University
          </p>
          <span style={{ fontSize: '0.9rem', color: 'var(--accent-color)' }}>2018 – 2022</span>
        </div>
      </div>
    </motion.section>
  );
}
