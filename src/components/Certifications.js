import React from 'react';
import { motion } from 'framer-motion';
import './Certifications.css';

const Certifications = () => {
  const certifications = [
    {
      title: 'Web Design with Bootstrap',
      issuer: 'Woocurs Academy – Completed (2025)'
    },
    {
      title: 'Advanced Python Programming',
      issuer: 'i-Tech Academy (2025)'
    },
    {
      title: 'GUVI Geek Networks',
      issuer: 'Certification Course with HCL & Google (2025)'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="certifications">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Certifications
      </motion.h2>
      <motion.div 
        className="certifications-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {certifications.map((cert, index) => (
          <motion.div 
            key={cert.title}
            className="cert-card"
            variants={itemVariants}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <h3>{cert.title}</h3>
            <p>{cert.issuer}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Certifications;
