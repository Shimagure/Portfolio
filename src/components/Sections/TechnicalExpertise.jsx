import { motion } from "framer-motion";
import { Monitor, Wrench, Network, Code, ShieldCheck } from "lucide-react";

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
            items: ["Manual & Functional Testing", "Regression & Integration Testing", "Bug Reporting & Documentation", "Test Case Preparation"]
          },
          {
            icon: <Monitor size={24} />,
            title: "Platforms & Systems",
            items: ["Windows Endpoint Support", "Active Directory", "CrowdStrike", "Microsoft 365 Administration"]
          },
          {
            icon: <Wrench size={24} />,
            title: "IT Operations",
            items: ["End-User Computing", "Hardware Troubleshooting", "Ticketing Systems"]
          },
          {
            icon: <Code size={24} />,
            title: "Tools & Scripting",
            items: ["Playwright", "JavaScript / Node.js"]
          }
        ].map((group, i) => (
          <motion.div
            key={group.title}
            className="skill-group"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="skill-header">
              {group.icon}
              <h3>{group.title}</h3>
            </div>
            <ul>
              {group.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
