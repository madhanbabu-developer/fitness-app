import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, User, Instagram, Twitter, Youtube } from 'lucide-react';
import Button from '../components/Button';
import contactImg from '../assets/contact_gym.png';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="page contact-page">
      <div className="container contact-container">
        
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Get In Touch</h1>
          <p>Questions about your plan? Need technical support? Drop us a line and let's crush those goals together.</p>
          
          <div className="contact-image-wrapper">
            <img src={contactImg} alt="Chalking hands ready for lift" />
          </div>
          
          <div className="social-links">
            <h3>Follow the Movement</h3>
            <div className="social-icons">
              <a href="#" className="social-icon"><Instagram /></a>
              <a href="#" className="social-icon"><Twitter /></a>
              <a href="#" className="social-icon"><Youtube /></a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="contact-form-wrapper"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {submitted ? (
            <div className="success-message">
              <h3>Message Sent!</h3>
              <p>We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <User className="input-icon" />
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Your Name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="input-group">
                <Mail className="input-icon" />
                <input 
                  type="email" 
                  name="email" 
                  placeholder="Your Email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="input-group text-area-group">
                <MessageSquare className="input-icon" />
                <textarea 
                  name="message" 
                  placeholder="Your Message..." 
                  value={formData.message} 
                  onChange={handleChange} 
                  rows="5" 
                  required 
                ></textarea>
              </div>
              <Button type="submit" className="submit-btn">Send Message</Button>
            </form>
          )}
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;
