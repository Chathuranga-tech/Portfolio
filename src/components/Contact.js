import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import emailjs from 'emailjs-com';
import './Contact.css';

const Contact = () => {
  const navigate = useNavigate();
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
      const serviceId = 'service_your_service_id';
      const templateId = 'template_your_template_id';
      const userId = 'your_user_id';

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
        // Navigate to thank you page after successful submission
        setTimeout(() => {
          navigate('/thank-you');
        }, 1500);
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
    <section id="contact">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Contact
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
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
          {submitStatus === 'success' && (
            <p className="success-message">Message sent successfully!</p>
          )}
          {submitStatus === 'error' && (
            <p className="error-message">Failed to send message. Please try again.</p>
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
          <h3>Get in Touch</h3>
          <p>
            <img src="/assets/email.png" className="icon" alt="Email" width="20" height="20" /> 
            pubudhuchathuranga468@gmail.com
          </p>
          <p>
            <img src="/assets/phone.png" className="icon" alt="Phone" width="20" height="20" /> 
            +94 72 836 3870
          </p>
          <p>
            <img src="/assets/loction.png" className="icon" alt="Location" width="20" height="20" /> 
            Badulla, Sri Lanka
          </p>

          <div className="contact-actions">
            <button className="action-btn" onClick={handleEmailClick}>
              <img src="/assets/email.png" className="btn-icon" alt="Email Icon" width="20" height="20" /> 
              Email Me
            </button>
            <button className="action-btn whatsapp" onClick={handleWhatsAppClick}>
              <img src="/assets/whatsapp.png" className="btn-icon" alt="WhatsApp Icon" width="20" height="20" /> 
              WhatsApp Me
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
