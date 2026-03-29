import './App.css';

import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import TechIconsSection from './components/TechIconsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { education, experience, personalDetails, projects, skills } from './data/resumeData';

function App() {
  return (
    <div className="portfolioApp">
      <a className="skipLink" href="#main">
        Skip to content
      </a>

      <Header brandName={personalDetails.name} />

      <main id="main" className="container">
        <Hero personalDetails={personalDetails} />
        <AboutSection />
        <SkillsSection skills={skills} />
        <ExperienceSection experience={experience} />
        <TechIconsSection />
        <ProjectsSection projects={projects} />
        <EducationSection education={education} />
        <ContactSection personalDetails={personalDetails} />
      </main>

      <Footer name={personalDetails.name} />
    </div>
  );
}

export default App;

