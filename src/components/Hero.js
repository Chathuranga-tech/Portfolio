import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = ["SLIATE Student", "Fullstack Developer", "Mobile App Developer"];

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100;
    const pauseTime = 1000;

    const timeout = setTimeout(() => {
      const currentRole = roles[currentRoleIndex];
      
      if (!isDeleting && displayText.length < currentRole.length) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      } else if (!isDeleting && displayText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, currentRoleIndex, isDeleting, roles]);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/D.M.P.S.Chathuranga - CV.pdf';
    link.download = 'D.M.P.S.Chathuranga - CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="hero">
      <motion.div 
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2>Hello!</h2>
        <h1>I Am <span className="highlight">Chathuranga</span></h1>
        <h3>I'm a <span className="highlight typed-role">{displayText}</span></h3>
        <p>Higher National Diploma in Information Technology student at SLIATE, Sri Lanka.</p>
        <p>Seeking an internship to apply my academic knowledge and gain practical experience in the IT field.</p>
        <button className="download-btn" onClick={handleDownloadResume}>
          Download Resume
        </button>
      </motion.div>
      <motion.div 
        className="hero-image"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img 
          src="/assets/profile.jpg" 
          alt="Pubudhu Chathuranga Profile" 
          loading="eager"
          width="250"
          height="250"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
