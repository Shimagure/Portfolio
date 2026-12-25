import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "QA Specialist — RBS Solutions / Smart Campus",
    image: "/images/QA/qa-system.png",
    description: "Established a dedicated Playwright QA environment and performed functional, UI, regression, and integration testing for Smart Campus, improving defect visibility through structured test cases, failure investigation, and screenshot-based documentation.",
    tech: ["Playwright", "JavaScript", "Manual Testing"],
    links: { github: null }
  },
  {
    title: "Personal Portfolio Website",
    image: "/images/Portfolio/portfolio-image1.png",
    description: "Developed a responsive, component-based personal portfolio using React and Vite, showcasing IT support, QA, and software development experience through structured content, interactive navigation, and modern frontend design.",
    tech: ["React 19", "Vite", "Framer Motion", "Lucide React"],
    links: { github: "https://github.com/Shimagure/Portfolio" }
  },
  {
    title: "CareerPilot — AI-Powered Job Search Platform",
    image: "/images/Career-Pilot/demo-overview-desktop.png",
    description: "Contributed to developing CareerPilot, a full-stack AI-powered job search platform using React, Python, FastAPI, and SQLAlchemy. Implemented candidate profile management, asynchronous backend functionality, job-source processing, and security controls.",
    tech: ["React", "Python", "FastAPI"],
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
              <p>{project.description}</p>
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
