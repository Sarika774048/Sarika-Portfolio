import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Algorithms from './components/Algorithms';
import Credentials from './components/Credentials';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import ContactForm from './components/ContactForm';
import Experience from './components/Experience';

export default function App() {
  const [showCatalog, setShowCatalog] = useState(false);
  const [isColorful, setIsColorful] = useState(false);

  const projects = [
    {
      title: "E-Commerce Application",
      tags: ["React", "Spring Boot", "MySQL"],
      description: "A highly scalable full-stack e-commerce system featuring responsive catalog routing, stateful cart pipelines, and relational query optimizations using indexing.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=600&q=80",
      footer: "MODULE NO. 01"
    },
    {
      title: "E-Learning Platform",
      tags: ["React", "Spring Boot", "Hibernate"],
      description: "An online academy portal containing dynamic course scheduling, performance metrics, and responsive dashboards integrated with modular backend microservices.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
      footer: "MODULE NO. 02"
    },
    {
      title: "Food Delivery Application",
      tags: ["React", "Spring Boot", "MySQL"],
      description: "A service platform built using Model-View-Controller architecture, featuring restaurant indexing, active cart workflows, and custom payment interfaces.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
      footer: "MODULE NO. 03"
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

  const handleGlobalClick = () => {
    if (!isColorful) {
      setIsColorful(true);
    }
  };

  return (
    <div 
      onClick={handleGlobalClick}
      className={`min-h-screen bg-[var(--color-putty)] text-[var(--color-ink)] flex flex-col font-helvetica-now relative app-container ${isColorful ? 'is-colorful' : ''}`}
    >
      
      {/* 1. Header (Floating glassmorphic, h-24 height, Merriweather small links) */}
      <Header 
        onOpenResume={() => setShowCatalog(true)} 
        onScrollTo={scrollToSection} 
      />

      {/* 2. Hero Section (3D photo frame with orbiting tech badges, Merriweather texts) */}
      <Hero onOpenResume={() => setShowCatalog(true)} />

      {/* 3. Middle Section: Projects room displaying 3D tilt cards */}
      <Projects projects={projects} />

      {/* 4. Experience Section (glowing glassmorphic cards) */}
      <Experience isColorful={isColorful} />

      {/* 5. Dark Room: Tap Academy Intern details, interactive 3D Perspective Grid */}
      <Algorithms isColorful={isColorful} />

      {/* 5. Credentials Room: circular vignettes showcasing academic milestones */}
      <Credentials />

      {/* 6. Contact Section with 3D TechGlobe */}
      <ContactForm isColorful={isColorful} />

      {/* 7. Footer & Contact Details */}
      <Footer />

      {/* 7. Printable Resume Modal Overlay (Glassmorphic, Merriweather) */}
      {showCatalog && (
        <ResumeModal 
          onClose={() => setShowCatalog(false)} 
          handlePrint={handlePrint} 
        />
      )}

    </div>
  );
}
