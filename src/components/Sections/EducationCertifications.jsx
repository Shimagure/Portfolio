import { motion } from "framer-motion";

export default function EducationCertifications() {
  return (
    <motion.section
      id="education"
      className="section-surface"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2>Education</h2>
      <div className="education-item" style={{ padding: '1rem' }}>
        <strong style={{ display: 'block', fontSize: '1.1rem' }}>BS Information Technology</strong>
        <p style={{ margin: '0.25rem 0', color: 'var(--text-secondary)' }}>
          Bulacan State Agricultural University
        </p>
        <span style={{ fontSize: '0.9rem', color: 'var(--accent-color)' }}>2018 – 2022</span>
      </div>
    </motion.section>
  );
}
