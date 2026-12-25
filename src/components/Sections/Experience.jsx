import { motion, useReducedMotion } from "framer-motion";

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  const experiences = [
    {
      title: "QA Specialist",
      company: "RBS Solutions – Smart Campus",
      period: "2026 – Present",
      description: [
        "Established a dedicated Playwright QA workstation for web application testing.",
        "Prepared and executed manual, functional, and regression test cases.",
        "Investigated failures and documented defects with precise screenshot-based reports.",
        "Conducted UI and integration testing to ensure consistent functionality."
      ]
    },
    {
      title: "End User Computing Technician",
      company: "Solaire Resort & Casino",
      period: "July 2023 – May 2026",
      description: [
        "Delivered Tier 2 enterprise support for workstations and mobile devices.",
        "Managed M365 email troubleshooting and Active Directory account operations.",
        "Coordinated with Product Managers to reproduce and document deployment issues.",
        "Resolved complex application incidents escalated from the Service Desk."
      ]
    }
  ];

  return (
    <motion.section
      id="experience"
      className="section-surface"
      initial="hidden"
      whileInView="visible"
      variants={variants}
      viewport={{ once: true }}
    >
      <h2>Experience</h2>
      <div className="timeline">
        {experiences.map((exp, i) => (
          <div key={i} className="timeline-item">
            <h4>{exp.title}</h4>
            <p className="exp-meta">{exp.company} ({exp.period})</p>
            <ul>
              {exp.description.map((item, j) => <li key={j}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
