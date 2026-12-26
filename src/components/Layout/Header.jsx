import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LogoSymbol from "../UI/LogoSymbol";

const NAV_ITEMS = ["about", "skills", "projects", "experience", "education", "contact"];

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function Header() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      for (const id of NAV_ITEMS) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 300) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="header">
      <div className="logo">
        <a href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <LogoSymbol />
        </a>
      </div>
      <nav className="nav-links">
        {NAV_ITEMS.map((item) => (
          <a
            key={item}
            href={`#${item}`}
            onClick={(e) => { e.preventDefault(); scrollTo(item); }}
            className={activeSection === item ? "active" : ""}
          >
            {item}
          </a>
        ))}
      </nav>
      <motion.a
        href="#contact"
        className="btn"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Hire Me
      </motion.a>
    </header>
  );
}
