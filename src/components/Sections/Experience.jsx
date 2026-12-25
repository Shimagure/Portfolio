import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      title: "QA Specialist",
      company: "RBS Solutions – Smart Campus",
      period: "2026–Present",
      description: [
        "Established a dedicated Playwright-based QA environment.",
        "Performed functional, UI, regression, and integration testing to ensure robust application behavior.",
        "Documented defects with detailed investigations and screenshot-based reporting.",
        "Provided technical support and conducted user training demonstrations."
      ]
    },
    {
      title: "End User Computing Technician",
      company: "Solaire Resort & Casino",
      period: "2023–2026",
      description: [
        "Provided Tier 2 enterprise support for workstations, M365, and Active Directory.",
        "Managed account operations, permissions, and group memberships in Active Directory.",
        "Investigated recurring application issues, supporting developers with issue reproduction and verification.",
        "Coordinated with Product Managers to improve issue visibility and documentation."
      ]
    }
  ];

  return (
    <motion.section
      id="experience"
      className="section-surface"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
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
