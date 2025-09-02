import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        I am a passionate and self-motivated software developer with hands-on experience
        in mobile and web application development. Proficient in Flutter for front-end,
        and Firebase/Node.js for backend services. Skilled in modern programming languages
        including Java, Dart, and JavaScript, with a solid understanding of UI/UX principles
        and responsive design. Eager to contribute to real-world projects, continuously learn new technologies,
        and grow in a collaborative development environment.
      </motion.p>
    </section>
  );
};

export default About;
