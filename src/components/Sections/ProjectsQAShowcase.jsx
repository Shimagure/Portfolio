import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Smart Campus QA",
    category: "QA Specialist",
    image: "/images/QA/qa-system.png",
    purpose: "Ensured web application quality and reliability.",
    contribution: "Established a dedicated Playwright QA environment; performed functional, UI, and regression testing; managed defect reporting with screenshot-based documentation.",
    tech: ["Playwright", "JavaScript", "Manual Testing"],
    links: { github: null }
  },
  {
    title: "Personal Portfolio Website",
    category: "Frontend Development",
    image: "/images/Portfolio/portfolio-image1.png",
    purpose: "Showcased professional progression through a responsive digital presence.",
    contribution: "Developed a responsive, component-based personal website using React and Vite with a focus on accessibility and modern frontend design.",
    tech: ["React 19", "Vite", "Framer Motion", "Lucide React"],
    links: { github: "https://github.com/Shimagure/Portfolio" }
  },
  {
    title: "CareerPilot",
    category: "Full-Stack Development",
    image: "/images/Career-Pilot/demo-overview-desktop.png",
    purpose: "Built an AI-powered job search platform.",
    contribution: "Contributed to backend and frontend functionality, including profile management, asynchronous job-source processing, and security implementation.",
    tech: ["React", "Python", "FastAPI", "SQLAlchemy"],
    links: { github: "https://github.com/Shimagure/CareerPilot/tree/feature/dashboard-v2" }
  }
];

export default function ProjectsQAShowcase() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2>Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className="project-card section-surface"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <img src={project.image} alt={project.title} className="project-image" />
            <div className="project-content">
              <h4>{project.title}</h4>
              <p style={{ color: 'var(--accent-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}><em>{project.category}</em></p>
              <p style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}><strong>{project.purpose}</strong> {project.contribution}</p>
              <div className="project-tech">
                {project.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}
              </div>
              <div className="project-links">
                {project.links.github && (
                  <a href={project.links.github} target="_blank" rel="noreferrer">
                    <Github size={20} /> View Code
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
