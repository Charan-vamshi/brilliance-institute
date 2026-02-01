import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const facultyMembers = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Physics Faculty - JEE',
      qualification: 'Ph.D. from IIT Delhi',
      experience: '15+ years',
      image: '👨‍🔬'
    },
    {
      name: 'Dr. Priya Sharma',
      role: 'Biology Faculty - NEET',
      qualification: 'M.D., Gold Medalist',
      experience: '12+ years',
      image: '👩‍⚕️'
    },
    {
      name: 'Prof. Arjun Mehta',
      role: 'Mathematics Faculty',
      qualification: 'M.Sc. from IIT Bombay',
      experience: '18+ years',
      image: '👨‍🏫'
    },
    {
      name: 'Dr. Kavita Reddy',
      role: 'Chemistry Faculty',
      qualification: 'Ph.D. in Organic Chemistry',
      experience: '14+ years',
      image: '👩‍🔬'
    }
  ];

  const achievements = [
    { value: '500+', label: 'IIT/NIT Selections' },
    { value: '300+', label: 'Medical College Admissions' },
    { value: '98%', label: 'Board Exam Success Rate' },
    { value: '50+', label: 'Top 100 AIR Ranks' }
  ];

  const facilities = [
    {
      icon: '🏫',
      title: 'Modern Classrooms',
      description: 'Air-conditioned, spacious classrooms with digital boards and comfortable seating'
    },
    {
      icon: '🔬',
      title: 'Well-Equipped Labs',
      description: 'Physics, Chemistry, and Biology labs with latest equipment for practical learning'
    },
    {
      icon: '📚',
      title: 'Rich Library',
      description: 'Extensive collection of reference books, previous year papers, and study material'
    },
    {
      icon: '💻',
      title: 'Digital Learning',
      description: 'Online portal with recorded lectures, e-books, and interactive learning modules'
    },
    {
      icon: '🎯',
      title: 'Test Center',
      description: 'Dedicated exam hall with real exam simulation environment for practice tests'
    },
    {
      icon: '☕',
      title: 'Student Lounge',
      description: 'Comfortable break area with refreshments for students to relax and discuss'
    }
  ];

  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="page-header">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">About Brilliance Institute</h1>
          <p className="page-subtitle">
            Nurturing excellence since 2010 | Building futures, one student at a time
          </p>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="story-container">
          <motion.div
            className="story-content"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">Our Story</h2>
            <p>
              Founded in 2010 by a group of IIT and medical college alumni, Brilliance Institute 
              was born from a vision to provide world-class coaching to students in Bangalore. 
              What started as a small coaching center with 20 students has now grown into one of 
              the most trusted names in competitive exam preparation.
            </p>
            <p>
              Over the past 15 years, we've helped over 5,000 students achieve their dreams of 
              getting into premier institutions like IITs, NITs, AIIMS, and other top medical colleges. 
              Our success lies in our personalized approach, expert faculty, and unwavering commitment 
              to student success.
            </p>
            <p>
              Today, Brilliance Institute stands as a beacon of quality education, combining 
              traditional teaching excellence with modern technology to create an unparalleled 
              learning experience.
            </p>
          </motion.div>

          <motion.div
            className="story-stats"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="achievement-card"
                whileHover={{ scale: 1.05 }}
              >
                <div className="achievement-value">{achievement.value}</div>
                <div className="achievement-label">{achievement.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <motion.div 
          className="mv-container"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div className="mv-card" variants={fadeInUp}>
            <div className="mv-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To empower students with knowledge, skills, and confidence to excel in competitive 
              examinations and build successful careers. We strive to make quality education 
              accessible and create an environment that nurtures academic excellence and 
              personal growth.
            </p>
          </motion.div>

          <motion.div className="mv-card" variants={fadeInUp}>
            <div className="mv-icon">🌟</div>
            <h3>Our Vision</h3>
            <p>
              To be the most trusted and respected coaching institute in India, known for 
              transforming students' lives through innovative teaching methodologies, 
              personalized attention, and holistic development. We envision a future where 
              every student realizes their full potential.
            </p>
          </motion.div>

          <motion.div className="mv-card" variants={fadeInUp}>
            <div className="mv-icon">💡</div>
            <h3>Our Values</h3>
            <p>
              Excellence in teaching, integrity in practice, innovation in methodology, and 
              compassion in approach. We believe in creating a supportive learning environment 
              where every student feels valued, motivated, and equipped to achieve their goals.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Faculty Section */}
      <section className="faculty-section">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Meet Our Expert Faculty</h2>
          <p className="section-subtitle">
            Learn from the best - IIT/NIT alumni and experienced educators
          </p>
        </motion.div>

        <motion.div 
          className="faculty-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {facultyMembers.map((faculty, index) => (
            <motion.div
              key={index}
              className="faculty-card"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <div className="faculty-image">{faculty.image}</div>
              <h3>{faculty.name}</h3>
              <p className="faculty-role">{faculty.role}</p>
              <p className="faculty-qualification">{faculty.qualification}</p>
              <p className="faculty-experience">📚 {faculty.experience}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Facilities */}
      <section className="facilities-section">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">World-Class Facilities</h2>
          <p className="section-subtitle">
            Infrastructure designed for optimal learning and growth
          </p>
        </motion.div>

        <motion.div 
          className="facilities-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {facilities.map((facility, index) => (
            <motion.div
              key={index}
              className="facility-card"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
            >
              <div className="facility-icon">{facility.icon}</div>
              <h3>{facility.title}</h3>
              <p>{facility.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-about">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Why Students Choose Us</h2>
        </motion.div>

        <motion.div 
          className="reasons-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div className="reason-item" variants={fadeInUp}>
            <span className="reason-number">01</span>
            <h3>Proven Track Record</h3>
            <p>15 years of excellence with consistent top results in JEE, NEET, and Board exams</p>
          </motion.div>

          <motion.div className="reason-item" variants={fadeInUp}>
            <span className="reason-number">02</span>
            <h3>Personalized Learning</h3>
            <p>Small batch sizes ensure individual attention and customized study plans</p>
          </motion.div>

          <motion.div className="reason-item" variants={fadeInUp}>
            <span className="reason-number">03</span>
            <h3>Comprehensive Study Material</h3>
            <p>In-house developed content aligned with latest exam patterns and trends</p>
          </motion.div>

          <motion.div className="reason-item" variants={fadeInUp}>
            <span className="reason-number">04</span>
            <h3>Regular Assessments</h3>
            <p>Weekly tests and monthly evaluations with detailed performance analysis</p>
          </motion.div>

          <motion.div className="reason-item" variants={fadeInUp}>
            <span className="reason-number">05</span>
            <h3>Doubt Clearing Sessions</h3>
            <p>Dedicated time slots for one-on-one doubt resolution with faculty</p>
          </motion.div>

          <motion.div className="reason-item" variants={fadeInUp}>
            <span className="reason-number">06</span>
            <h3>Parent-Teacher Connect</h3>
            <p>Regular communication with parents about student progress and areas of improvement</p>
          </motion.div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to Join Brilliance Institute?</h2>
          <p>Experience the difference that expert guidance and personalized attention can make</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn-primary">Book a Free Counseling</Link>
            <Link to="/courses" className="btn-secondary">View Our Courses</Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default About;