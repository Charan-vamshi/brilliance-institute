import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="hero-title">
              Transform Your Future with
              <span className="highlight"> Excellence</span>
            </h1>
          </motion.div>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Premier coaching institute in Bangalore for JEE, NEET & Board Exams
            <br />Personalized attention • Expert faculty • Proven results
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/contact" className="btn-primary">Start Your Journey</Link>
            <Link to="/courses" className="btn-secondary">Explore Courses</Link>
          </motion.div>
        </div>

        <div className="hero-decoration">
          <div className="decoration-circle circle-1"></div>
          <div className="decoration-circle circle-2"></div>
          <div className="decoration-circle circle-3"></div>
        </div>
      </section>

      {/* Stats Section */}
      <motion.section 
        className="stats"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.div className="stat-card" variants={fadeInUp}>
          <div className="stat-number">5000+</div>
          <div className="stat-label">Students Taught</div>
        </motion.div>
        <motion.div className="stat-card" variants={fadeInUp}>
          <div className="stat-number">98%</div>
          <div className="stat-label">Success Rate</div>
        </motion.div>
        <motion.div className="stat-card" variants={fadeInUp}>
          <div className="stat-number">15+</div>
          <div className="stat-label">Years Experience</div>
        </motion.div>
        <motion.div className="stat-card" variants={fadeInUp}>
          <div className="stat-number">50+</div>
          <div className="stat-label">Expert Faculty</div>
        </motion.div>
      </motion.section>

      {/* Featured Courses Preview */}
      <section className="courses-preview">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Our Popular Courses</h2>
          <p className="section-subtitle">Comprehensive programs designed for your success</p>
        </motion.div>

        <motion.div 
          className="courses-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div className="course-card" variants={fadeInUp} whileHover={{ y: -10 }}>
            <div className="course-icon">🎯</div>
            <h3>JEE Main & Advanced</h3>
            <p>Complete preparation for IIT and NIT entrance exams with expert guidance</p>
            <ul className="course-features">
              <li>2-year integrated program</li>
              <li>Regular mock tests</li>
              <li>Doubt clearing sessions</li>
            </ul>
            <Link to="/courses" className="course-link">Learn More →</Link>
          </motion.div>

          <motion.div className="course-card featured" variants={fadeInUp} whileHover={{ y: -10 }}>
            <div className="badge">Most Popular</div>
            <div className="course-icon">🏥</div>
            <h3>NEET Preparation</h3>
            <p>Comprehensive medical entrance coaching with biology emphasis and expert faculty</p>
            <ul className="course-features">
              <li>Biology & Chemistry focus</li>
              <li>Regular assessments</li>
              <li>Previous year analysis</li>
            </ul>
            <Link to="/courses" className="course-link">Learn More →</Link>
          </motion.div>

          <motion.div className="course-card" variants={fadeInUp} whileHover={{ y: -10 }}>
            <div className="course-icon">📚</div>
            <h3>Board Exams (10th & 12th)</h3>
            <p>State and CBSE board exam preparation with concept clarity and practice</p>
            <ul className="course-features">
              <li>CBSE & State boards</li>
              <li>All subjects covered</li>
              <li>Regular tests & feedback</li>
            </ul>
            <Link to="/courses" className="course-link">Learn More →</Link>
          </motion.div>
        </motion.div>

        <motion.div 
          className="view-all"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link to="/courses" className="btn-secondary">View All Courses</Link>
        </motion.div>
      </section>
    </>
  );
}

export default Home;