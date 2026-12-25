import Layout from "./components/Layout/Layout";
import Hero from "./components/Sections/Hero";
import About from "./components/Sections/About";
import TechnicalExpertise from "./components/Sections/TechnicalExpertise";
import Experience from "./components/Sections/Experience";
import ProjectsQAShowcase from "./components/Sections/ProjectsQAShowcase";
import EducationCertifications from "./components/Sections/EducationCertifications";
import Contact from "./components/Sections/Contact";
import Footer from "./components/Layout/Footer";
import "./App.css";

export default function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <TechnicalExpertise />
      <ProjectsQAShowcase />
      <Experience />
      <EducationCertifications />
      <Contact />
      <Footer />
    </Layout>
  );
}
