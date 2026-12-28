import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { ServicesAndProcess } from './components/ServicesAndProcess';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { PortfolioProject } from './utils/contact';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [preselectedSpaceType, setPreselectedSpaceType] = useState<string>('');
  const [preselectedNote, setPreselectedNote] = useState<string>('');

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleProjectInquire = (project: PortfolioProject) => {
    setPreselectedSpaceType(project.serviceMatch);
    setPreselectedNote(`Interested in a design similar to "${project.title}" (${project.areaLabel}).`);
    setSelectedProject(null);
    window.setTimeout(scrollToContact, 80);
  };

  const handleServiceSelect = (spaceType: string) => {
    setPreselectedSpaceType(spaceType);
    setPreselectedNote(`Inquiry regarding ${spaceType}.`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Header onContactClick={scrollToContact} />

      <main>
        <Hero onContactClick={scrollToContact} />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <ServicesAndProcess onSelectService={handleServiceSelect} />
        <ContactSection
          preselectedSpaceType={preselectedSpaceType}
          preselectedNote={preselectedNote}
        />
      </main>

      <Footer onContactClick={scrollToContact} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleProjectInquire}
      />
    </div>
  );
}
