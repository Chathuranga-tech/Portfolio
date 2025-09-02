import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header>
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <h1 className="logo">Pubudhu Chathuranga</h1>
        <ul className="nav-links" role="menubar">
          <li role="none">
            <a 
              href="#home" 
              className={activeSection === 'home' ? 'active' : ''}
              role="menuitem"
              aria-current={activeSection === 'home' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
            >
              Home
            </a>
          </li>
          <li role="none">
            <a 
              href="#about" 
              className={activeSection === 'about' ? 'active' : ''}
              role="menuitem"
              aria-current={activeSection === 'about' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
            >
              About
            </a>
          </li>
          <li role="none">
            <a 
              href="#skills" 
              className={activeSection === 'skills' ? 'active' : ''}
              role="menuitem"
              aria-current={activeSection === 'skills' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('skills');
              }}
            >
              Skills
            </a>
          </li>
          <li role="none">
            <a 
              href="#projects" 
              className={activeSection === 'projects' ? 'active' : ''}
              role="menuitem"
              aria-current={activeSection === 'projects' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
            >
              Projects
            </a>
          </li>
          <li role="none">
            <a 
              href="#certifications" 
              className={activeSection === 'certifications' ? 'active' : ''}
              role="menuitem"
              aria-current={activeSection === 'certifications' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('certifications');
              }}
            >
              Certifications
            </a>
          </li>
          <li role="none">
            <a 
              href="#contact" 
              className={activeSection === 'contact' ? 'active' : ''}
              role="menuitem"
              aria-current={activeSection === 'contact' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
