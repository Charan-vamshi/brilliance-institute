import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' }
    }
  };

  const staggerContainer = {
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <p className="hero-tag">Trusted Coaching Institute in Bangalore</p>

            <h1 className="hero-title">
              Transform Your Future with
              <span className="highlight"> Excellence</span>
            </h1>

            <p className="hero-subtitle">
              Premier coaching for JEE, NEET & Board Exams with
              personalized mentoring, expert faculty, and proven results.
            </p>

            <div className="hero-buttons">
              <Link to="/contact" className="btn-primary">
                Start Your Journey
              </Link>

              <Link to="/courses" className="btn-secondary">
                Explore Courses
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Decorations */}
        <div className="hero-decoration">
          <div className="decoration-circle circle-1"></div>
          <div className="decoration-circle circle-2"></div>
          <div className="decoration-circle circle-3"></div>
        </div>
      </section>

      {/* STATS SECTION */}
      <motion.section
        className="stats"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {[
          { number: '5000+', label: 'Students Taught' },
          { number: '98%', label: 'Success Rate' },
          { number: '15+', label: 'Years Experience' },
          { number: '50+', label: 'Expert Faculty' }
        ].map((stat, index) => (
          <motion.div
            className="stat-card"
            key={index}
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="stat-number">{stat.number}</h2>
            <p className="stat-label">{stat.label}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* COURSES SECTION */}
      <section className="courses-preview">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Our Popular Courses</h2>

          <p className="section-subtitle">
            Comprehensive programs designed for academic excellence and
            competitive success.
          </p>
        </motion.div>

        <motion.div
          className="courses-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            {
              icon: '🎯',
              title: 'JEE Main & Advanced',
              desc:
                'Complete preparation for IIT and NIT entrance exams with expert guidance.',
              features: [
                '2-year integrated program',
                'Regular mock tests',
                'Doubt clearing sessions'
              ]
            },
            {
              icon: '🏥',
              title: 'NEET Preparation',
              desc:
                'Comprehensive medical entrance coaching with biology emphasis.',
              features: [
                'Biology & Chemistry focus',
                'Regular assessments',
                'Previous year analysis'
              ],
              featured: true
            },
            {
              icon: '📚',
              title: 'Board Exams (10th & 12th)',
              desc:
                'Board exam preparation with concept clarity and structured practice.',
              features: [
                'CBSE & State boards',
                'All subjects covered',
                'Regular tests & feedback'
              ]
            }
          ].map((course, index) => (
            <motion.div
              key={index}
              className={`course-card ${
                course.featured ? 'featured' : ''
              }`}
              variants={fadeInUp}
              whileHover={{ y: -12 }}
            >
              {course.featured && (
                <div className="badge">Most Popular</div>
              )}

              <div className="course-icon">{course.icon}</div>

              <h3>{course.title}</h3>

              <p>{course.desc}</p>

              <ul className="course-features">
                {course.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>

              <Link to="/courses" className="course-link">
                Learn More →
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="view-all"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Link to="/courses" className="btn-secondary">
            View All Courses
          </Link>
        </motion.div>
      </section>
    </>
  );
}

export default Home;