import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from 'emailjs-com';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      // EmailJS configuration - you'll need to replace these with your actual values
      const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_your_service_id';
      const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_your_template_id';
      const userId = process.env.REACT_APP_EMAILJS_USER_ID || 'your_user_id';

      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        userId
      );

      if (result.status === 200) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
        // Show success message for 5 seconds
        setTimeout(() => {
          setSubmitStatus('');
        }, 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:pubudhuchathuranga468@gmail.com';
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/94728363870', '_blank', 'noopener noreferrer');
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>
        
        <div className="contact-container">
          {/* Contact Form */}
          <motion.form 
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>Send me a message</h3>
            
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="form-textarea"
              />
            </div>
            
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="submit-btn"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
            
            {submitStatus === 'success' && (
              <motion.div 
                className="success-message"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <p>✅ We will contact you very quickly!</p>
              </motion.div>
            )}
            
            {submitStatus === 'error' && (
              <motion.div 
                className="error-message"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <p>❌ Failed to send message. Please try again.</p>
              </motion.div>
            )}
          </motion.form>

          {/* Contact Info */}
          <motion.div 
            className="contact-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>Contact Information</h3>
            
            <div className="contact-item">
              <img src="/assets/email.png" className="contact-icon" alt="Email" width="24" height="24" /> 
              <div>
                <strong>Email:</strong>
                <p>pubudhuchathuranga468@gmail.com</p>
              </div>
            </div>
            
            <div className="contact-item">
              <img src="/assets/phone.png" className="contact-icon" alt="Phone" width="24" height="24" /> 
              <div>
                <strong>Phone:</strong>
                <p>+94 72 836 3870</p>
              </div>
            </div>
            
            <div className="contact-item">
              <img src="/assets/loction.png" className="contact-icon" alt="Location" width="24" height="24" /> 
              <div>
                <strong>Location:</strong>
                <p>Badulla, Sri Lanka</p>
              </div>
            </div>

            <div className="contact-actions">
              <button className="action-btn email-btn" onClick={handleEmailClick}>
                <img src="/assets/email.png" className="btn-icon" alt="Email Icon" width="20" height="20" /> 
                Email Me
              </button>
              <button className="action-btn whatsapp-btn" onClick={handleWhatsAppClick}>
                <img src="/assets/whatsapp.png" className="btn-icon" alt="WhatsApp Icon" width="20" height="20" /> 
                WhatsApp Me
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
