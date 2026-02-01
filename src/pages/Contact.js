import React, { useState } from 'react';
import { motion } from 'framer-motion';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    class: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState('');

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setFormStatus('sending');
    
    // In production, you would send this to your backend or use a service like Formspree
    setTimeout(() => {
      setFormStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        course: '',
        class: '',
        message: ''
      });
      
      setTimeout(() => {
        setFormStatus('');
      }, 3000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Visit Us',
      details: ['Brilliance Institute', 'MG Road, Bangalore', 'Karnataka - 560001']
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: ['+91 98765 43210', '+91 98765 43211', 'Mon-Sat: 9AM - 7PM']
    },
    {
      icon: '✉️',
      title: 'Email Us',
      details: ['info@brilliance.edu', 'admissions@brilliance.edu', 'support@brilliance.edu']
    },
    {
      icon: '🕐',
      title: 'Office Hours',
      details: ['Monday - Saturday', '9:00 AM - 7:00 PM', 'Sunday: Closed']
    }
  ];

  return (
    <div className="contact-page">
      {/* Page Header */}
      <section className="page-header">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Get In Touch</h1>
          <p className="page-subtitle">
            We're here to help you start your journey to success
          </p>
        </motion.div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <motion.div 
          className="contact-info-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              className="contact-info-card"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="contact-icon">{info.icon}</div>
              <h3>{info.title}</h3>
              {info.details.map((detail, idx) => (
                <p key={idx}>{detail}</p>
              ))}
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Main Contact Section */}
      <section className="main-contact-section">
        <div className="contact-container">
          {/* Contact Form */}
          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Send Us a Message</h2>
            <p className="form-subtitle">Fill out the form below and we'll get back to you within 24 hours</p>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="course">Interested Course *</label>
                  <select
                    id="course"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a course</option>
                    <option value="jee">JEE Main & Advanced</option>
                    <option value="neet">NEET Preparation</option>
                    <option value="class10">Class 10th Board</option>
                    <option value="class12">Class 12th Board</option>
                    <option value="foundation">Foundation Course (8th & 9th)</option>
                    <option value="crash">Crash Course</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="class">Current Class</label>
                  <select
                    id="class"
                    name="class"
                    value={formData.class}
                    onChange={handleChange}
                  >
                    <option value="">Select your class</option>
                    <option value="8">Class 8</option>
                    <option value="9">Class 9</option>
                    <option value="10">Class 10</option>
                    <option value="11">Class 11</option>
                    <option value="12">Class 12</option>
                    <option value="12pass">Class 12 Passed</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell us about your goals and any specific questions you have..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn-submit"
                disabled={formStatus === 'sending'}
              >
                {formStatus === 'sending' ? 'Sending...' : 'Submit Inquiry'}
              </button>

              {formStatus === 'success' && (
                <div className="form-success">
                  ✓ Thank you! We've received your inquiry and will contact you soon.
                </div>
              )}
            </form>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            className="quick-actions-wrapper"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Quick Actions</h2>
            
            <div className="quick-action-card">
              <div className="action-icon">💬</div>
              <h3>WhatsApp Chat</h3>
              <p>Get instant responses to your queries on WhatsApp</p>
              <a 
                href="https://wa.me/919876543210?text=Hi, I want to know more about courses at Brilliance Institute" 
                target="_blank"
                rel="noopener noreferrer"
                className="action-button whatsapp-btn"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="quick-action-card">
              <div className="action-icon">📞</div>
              <h3>Call Us Now</h3>
              <p>Speak directly with our counselors</p>
              <a href="tel:+919876543210" className="action-button call-btn">
                Call +91 98765 43210
              </a>
            </div>

            <div className="quick-action-card">
              <div className="action-icon">📅</div>
              <h3>Book Demo Class</h3>
              <p>Experience our teaching methodology firsthand</p>
              <button className="action-button demo-btn">
                Schedule Demo
              </button>
            </div>

            <div className="quick-action-card">
              <div className="action-icon">📄</div>
              <h3>Download Brochure</h3>
              <p>Get detailed information about all our courses</p>
              <button className="action-button brochure-btn">
                Download PDF
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Find Us On Map</h2>
          <p className="section-subtitle">Visit our campus and experience the environment</p>
        </motion.div>

        <motion.div
          className="map-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Embedded Google Map - Replace with actual coordinates */}
          <iframe
            title="Brilliance Institute Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.948362107443!2d77.60063931482184!3d12.971598990858058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBrigade%20Road%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0, borderRadius: '20px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </section>

      {/* Social Media */}
      <section className="social-section">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Connect With Us</h2>
          <p className="section-subtitle">Follow us on social media for updates and success stories</p>
        </motion.div>

        <motion.div 
          className="social-links-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-card facebook"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
          >
            <span className="social-icon">📘</span>
            <span>Facebook</span>
          </motion.a>

          <motion.a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-card instagram"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
          >
            <span className="social-icon">📸</span>
            <span>Instagram</span>
          </motion.a>

          <motion.a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-card youtube"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
          >
            <span className="social-icon">📹</span>
            <span>YouTube</span>
          </motion.a>

          <motion.a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-card linkedin"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
          >
            <span className="social-icon">💼</span>
            <span>LinkedIn</span>
          </motion.a>
        </motion.div>
      </section>

      {/* FAQ Quick Links */}
      <section className="faq-quick">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Frequently Asked Questions</h2>
        </motion.div>

        <motion.div 
          className="faq-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div className="faq-item" variants={fadeInUp}>
            <h4>What are the batch timings?</h4>
            <p>We offer morning (6 AM - 8 AM), regular (9 AM - 12 PM), and evening (5 PM - 8 PM) batches to suit different schedules.</p>
          </motion.div>

          <motion.div className="faq-item" variants={fadeInUp}>
            <h4>Do you provide study material?</h4>
            <p>Yes, comprehensive study material including books, practice papers, and online resources are provided to all enrolled students.</p>
          </motion.div>

          <motion.div className="faq-item" variants={fadeInUp}>
            <h4>Is there a demo class available?</h4>
            <p>Absolutely! We offer free demo classes so you can experience our teaching methodology before enrolling.</p>
          </motion.div>

          <motion.div className="faq-item" variants={fadeInUp}>
            <h4>What is the fee structure?</h4>
            <p>Fees vary by course. Please contact us or check our Courses page for detailed fee information. EMI options are available.</p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

export default Contact;