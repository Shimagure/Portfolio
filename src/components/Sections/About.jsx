import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2>About</h2>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.7' }}>
        I am an IT professional with over 3 years of enterprise experience in end-user computing and endpoint support.
        I am currently leveraging this strong troubleshooting foundation to transition into a dedicated
        Quality Assurance role. My focus is on ensuring system reliability through rigorous manual,
        functional, and regression testing, while building automated test suites using Playwright,
        JavaScript, and Node.js.
      </p>
    </motion.section>
  );
}
