import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = () => {
  const skills = [
    { name: 'HTML', image: '/assets/html.jpg' },
    { name: 'CSS', image: '/assets/css.png' },
    { name: 'JavaScript', image: '/assets/js.png' },
    { name: 'Java', image: '/assets/java.png' },
    { name: 'Python', image: '/assets/python.png' },
    { name: 'Dart', image: '/assets/dart.png' },
    { name: 'Flutter', image: '/assets/flutter.png' },
    { name: 'MongoDB', image: '/assets/mongodb.png' },
    { name: 'Firebase', image: '/assets/fire.png' },
    { name: 'MySQL', image: '/assets/mysql.png' },
    { name: 'Node.js', image: '/assets/node.webp' },
    { name: 'Spring Boot', image: '/assets/spring.webp' },
    { name: 'React', image: '/assets/react.png' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section id="skills">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Skills
      </motion.h2>
      <motion.div 
        className="skills-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skills.map((skill, index) => (
          <motion.div 
            key={skill.name}
            className="skill-card"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img 
              src={skill.image} 
              alt={skill.name} 
              loading="lazy"
              width="120"
              height="120"
            />
            <p>{skill.name}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
