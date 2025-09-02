import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './ThankYou.css';

const ThankYou = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="thank-you-container">
      <motion.div 
        className="thank-you-card"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Thank you!</h1>
        <p>Your message has been sent.</p>
        <button onClick={handleBackToHome} className="back-btn">
          Back to Home
        </button>
      </motion.div>
    </div>
  );
};

export default ThankYou;
