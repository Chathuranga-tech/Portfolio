import React from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Coffee Shop App',
      description: 'A mobile app built using Flutter for browsing and ordering coffee with Stripe payment integration.',
      tech: 'Flutter, Firebase, MySQL, Stripe',
      image: '/assets/coffee.png',
      githubUrl: 'https://github.com/Chathuranga-tech/coffee_shop_app'
    },
    {
      title: 'Freelance System',
      description: 'A platform that connects freelancers with clients, featuring secure bidding and messaging.',
      tech: 'React, MySQL, MongoDB, Node.js, Stripe',
      image: '/assets/freelance.png',
      githubUrl: 'https://github.com/Chathuranga-tech/freelancer'
    },
    {
      title: 'Simple Calculator',
      description: 'A responsive calculator for basic math operations with a clean, modern design.',
      tech: 'HTML, CSS, JavaScript',
      image: '/assets/cal.png',
      githubUrl: 'https://github.com/Chathuranga-tech/calcuter'
    },
    {
      title: 'Portfolio Website',
      description: 'A personal portfolio website to showcase my projects and skills.',
      tech: 'HTML, CSS, JavaScript',
      image: '/assets/pro.png',
      githubUrl: 'https://github.com/Chathuranga-tech/MyPortfolio'
    },
    {
      title: 'Online Survey System',
      description: 'A responsive online survey system with a clean, modern design.',
      tech: 'React, MongoDB, Node.js',
      image: '/assets/sur.png',
      githubUrl: 'https://github.com/Chathuranga-tech/online-survey-system'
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const handleGitHubClick = (url) => {
    window.open(url, '_blank', 'noopener noreferrer');
  };

  return (
    <section id="projects">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Projects
      </motion.h2>
      <motion.div 
        className="card-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {projects.map((project, index) => (
          <motion.div 
            key={project.title}
            className="project-card"
            variants={itemVariants}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <img 
              src={project.image} 
              alt={`${project.title} Screenshot`} 
              className="project-icon"
              loading="lazy"
              width="60"
              height="60"
            />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p><strong>Tech:</strong> {project.tech}</p>
            <button onClick={() => handleGitHubClick(project.githubUrl)}>
              GitHub
            </button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
