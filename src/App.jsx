import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import SkillsSection from './components/SkillsSection';
import Algorithms from './components/Algorithms';
import Credentials from './components/Credentials';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import ContactForm from './components/ContactForm';
import Experience from './components/Experience';
import WelcomeOverlay from './components/WelcomeOverlay';
import NeuralBackground from './components/NeuralBackground';

export default function App() {
  const [showCatalog, setShowCatalog] = useState(false);
  const [isColorful, setIsColorful] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  const projects = [
    {
      title: "E-Commerce Application",
      tags: ["React", "Spring Boot", "MySQL"],
      description: "A highly scalable full-stack e-commerce system featuring responsive catalog routing, stateful cart pipelines, RESTful checkout APIs, and relational query optimizations using database indexing. Built with MVC architecture, Hibernate ORM, and secured JWT authentication flows.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
      footer: "MODULE NO. 01",
      github: "https://github.com/Sarika774048"
    },
    {
      title: "E-Learning Platform",
      tags: ["React", "Spring Boot", "Hibernate"],
      description: "An online academy portal containing dynamic course scheduling, performance metrics, and responsive dashboards integrated with modular backend microservices. Features include progress tracking, quiz engines, certificate generation, and role-based access control.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      footer: "MODULE NO. 02",
      github: "https://github.com/Sarika774048"
    },
    {
      title: "Food Delivery Application",
      tags: ["React", "Spring Boot", "MySQL"],
      description: "A service platform built using Model-View-Controller architecture, featuring restaurant indexing, active cart workflows, custom payment interfaces, real-time order tracking, and optimized search with MySQL full-text indexing for restaurant discovery.",
      image: "https://images.unsplash.com/photo-1526367790999-0150786486a9?auto=format&fit=crop&w=800&q=80",
      footer: "MODULE NO. 03",
      github: "https://github.com/Sarika774048"
    }
  ];

  const handlePrint = () => {
    window.print();
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReveal = () => {
    setShowWelcome(false);
    setIsColorful(true);
  };

  return (
    <>
      {/* Welcome Overlay - appears on first load */}
      {showWelcome && (
        <WelcomeOverlay onReveal={handleReveal} />
      )}

      {/* Global Interactive 3D Background */}
      <NeuralBackground isColorful={isColorful} />

      <div 
        className={`min-h-screen bg-transparent text-[var(--color-ink)] flex flex-col font-helvetica-now relative app-container ${isColorful ? 'is-colorful' : ''}`}
      >
        
        {/* 1. Header (Floating glassmorphic, h-24 height, Merriweather small links) */}
        <Header 
          onOpenResume={() => setShowCatalog(true)} 
          onScrollTo={scrollToSection} 
        />

        {/* 2. Hero Section (3D photo frame with orbiting tech badges, Merriweather texts) */}
        <Hero onOpenResume={() => setShowCatalog(true)} />

        {/* 3. Projects Section: Full-stack implementation cards */}
        <Projects projects={projects} />

        {/* 4. Experience Section (glowing glassmorphic cards) */}
        <Experience isColorful={isColorful} />

        {/* 5. Full-Viewport Skills Section with 3D cards */}
        <SkillsSection isColorful={isColorful} />

        {/* 6. Algorithmic Capabilities with 3D Perspective Grid */}
        <Algorithms isColorful={isColorful} />

        {/* 7. Academic Foundation */}
        <Credentials />

        {/* 8. Contact Section with 3D TechGlobe */}
        <ContactForm isColorful={isColorful} />

        {/* 9. Footer & Contact Details */}
        <Footer />

        {/* 10. Printable Resume Modal Overlay (Glassmorphic, Merriweather) */}
        {showCatalog && (
          <ResumeModal 
            onClose={() => setShowCatalog(false)} 
            handlePrint={handlePrint} 
          />
        )}

      </div>
    </>
  );
}
