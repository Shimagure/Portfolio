import { motion, useReducedMotion } from "framer-motion";

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="visible"
      variants={variants}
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
