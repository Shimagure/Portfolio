import { motion } from "framer-motion";
import { Monitor, Wrench, Code, ShieldCheck, Database, GitBranch, Cpu } from "lucide-react";

export default function TechnicalExpertise() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2>Technical Expertise</h2>

      <div className="skills-grid">
        {[
          {
            icon: <ShieldCheck size={24} />,
            title: "Quality Assurance",
            items: ["Playwright Automation", "Functional Testing", "Regression & Integration Testing", "Defect Investigation & Reporting", "Test Case Preparation"]
          },
          {
            icon: <Monitor size={24} />,
            title: "Platforms & Systems",
            items: ["Windows Endpoint Support", "Active Directory", "Microsoft 365", "CrowdStrike"]
          },
          {
            icon: <Wrench size={24} />,
            title: "IT Operations",
            items: ["End-User Computing", "Hardware Troubleshooting", "Tier 2 Support", "Ticketing Systems"]
          },
          {
            icon: <Code size={24} />,
            title: "Development & Tools",
            items: ["JavaScript / Node.js", "React", "Python", "FastAPI", "SQLAlchemy", "Git / GitHub", "Chrome DevTools", "VS Code"]
          }
        ].map((group, i) => (
          <motion.div
            key={group.title}
            className="skill-group section-surface"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="skill-header" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div style={{ color: 'var(--accent-secondary)' }}>{group.icon}</div>
              <h3 style={{ margin: 0 }}>{group.title}</h3>
            </div>
            <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {group.items.map(item => (
                <li key={item} style={{ marginBottom: '0.25rem' }}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
