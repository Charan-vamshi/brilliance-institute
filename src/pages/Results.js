import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Results() {
  const [activeTab, setActiveTab] = useState('jee');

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

  const topRankersJEE = [
    { name: 'Arjun Patel', rank: 'AIR 47', college: 'IIT Bombay - Computer Science', year: '2025', image: '👨‍🎓' },
    { name: 'Sneha Reddy', rank: 'AIR 128', college: 'IIT Delhi - Electrical Engineering', year: '2025', image: '👩‍🎓' },
    { name: 'Karthik Kumar', rank: 'AIR 203', college: 'IIT Madras - Mechanical Engineering', year: '2025', image: '👨‍🎓' },
    { name: 'Priya Sharma', rank: 'AIR 315', college: 'IIT Kanpur - Chemical Engineering', year: '2024', image: '👩‍🎓' },
    { name: 'Rahul Mehta', rank: 'AIR 456', college: 'IIT Kharagpur - Civil Engineering', year: '2024', image: '👨‍🎓' },
    { name: 'Divya Nair', rank: 'AIR 589', college: 'NIT Trichy - Computer Science', year: '2024', image: '👩‍🎓' }
  ];

  const topRankersNEET = [
    { name: 'Anjali Gupta', rank: 'AIR 156', college: 'AIIMS Delhi', year: '2025', image: '👩‍⚕️' },
    { name: 'Rohan Singh', rank: 'AIR 234', college: 'JIPMER Puducherry', year: '2025', image: '👨‍⚕️' },
    { name: 'Kavya Iyer', rank: 'AIR 467', college: 'CMC Vellore', year: '2025', image: '👩‍⚕️' },
    { name: 'Aditya Rao', rank: 'AIR 589', college: 'MAMC Delhi', year: '2024', image: '👨‍⚕️' },
    { name: 'Meera Krishnan', rank: 'AIR 723', college: 'St. Johns Medical College', year: '2024', image: '👩‍⚕️' },
    { name: 'Vikram Desai', rank: 'AIR 891', college: 'KGMU Lucknow', year: '2024', image: '👨‍⚕️' }
  ];

  const testimonials = [
    {
      name: 'Arjun Patel',
      exam: 'JEE Advanced 2025',
      rank: 'AIR 47',
      image: '👨‍🎓',
      text: 'Brilliance Institute transformed my preparation journey. The faculty here doesn\'t just teach concepts, they make you fall in love with problem-solving. The regular mock tests and doubt clearing sessions were game-changers for me.',
      course: 'IIT Bombay - CSE'
    },
    {
      name: 'Anjali Gupta',
      exam: 'NEET 2025',
      rank: 'AIR 156',
      image: '👩‍⚕️',
      text: 'The Biology faculty at Brilliance is exceptional. They covered every NCERT line with such detail and clarity. The regular tests helped me identify my weak areas, and the personal mentorship kept me motivated throughout.',
      course: 'AIIMS Delhi'
    },
    {
      name: 'Sneha Reddy',
      exam: 'JEE Advanced 2025',
      rank: 'AIR 128',
      image: '👩‍🎓',
      text: 'What sets Brilliance apart is the personalized attention. My mentor tracked my progress weekly and helped me create a customized study plan. The study material is comprehensive and perfectly aligned with JEE pattern.',
      course: 'IIT Delhi - EE'
    },
    {
      name: 'Rohan Singh',
      exam: 'NEET 2025',
      rank: 'AIR 234',
      image: '👨‍⚕️',
      text: 'The crash course at Brilliance was intensive but incredibly effective. In just 4 months, they helped me revise the entire syllabus and master exam strategy. The daily mock tests boosted my confidence immensely.',
      course: 'JIPMER'
    },
    {
      name: 'Priya Sharma',
      exam: 'Class 12 CBSE',
      rank: '98.4%',
      image: '👩‍🎓',
      text: 'I joined Brilliance for board exam preparation and scored 98.4%! The teachers explained every concept with real-life examples making it easy to remember. Their board exam focused approach really works.',
      course: 'CBSE Boards'
    },
    {
      name: 'Karthik Kumar',
      exam: 'JEE Advanced 2025',
      rank: 'AIR 203',
      image: '👨‍🎓',
      text: 'The Physics and Math faculty are phenomenal. They taught us not just to solve problems, but to think like engineers. The competitive environment here pushed me to perform my best every single day.',
      course: 'IIT Madras - Mech'
    }
  ];

  const boardResults = [
    { year: '2025', students: 156, above90: 142, topScore: '99.2%' },
    { year: '2024', students: 134, above90: 125, topScore: '98.8%' },
    { year: '2023', students: 118, above90: 108, topScore: '99.0%' }
  ];

  return (
    <div className="results-page">
      {/* Page Header */}
      <section className="page-header">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Our Success Stories</h1>
          <p className="page-subtitle">
            Celebrating excellence - Our students' achievements speak for themselves
          </p>
        </motion.div>
      </section>

      {/* Stats Overview */}
      <section className="results-stats">
        <motion.div 
          className="stats-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div className="stat-box" variants={fadeInUp}>
            <div className="stat-icon">🎯</div>
            <div className="stat-number">500+</div>
            <div className="stat-label">IIT/NIT Selections</div>
          </motion.div>
          <motion.div className="stat-box" variants={fadeInUp}>
            <div className="stat-icon">🏥</div>
            <div className="stat-number">300+</div>
            <div className="stat-label">Medical College Admissions</div>
          </motion.div>
          <motion.div className="stat-box" variants={fadeInUp}>
            <div className="stat-icon">🏆</div>
            <div className="stat-number">50+</div>
            <div className="stat-label">Top 100 AIR Ranks</div>
          </motion.div>
          <motion.div className="stat-box" variants={fadeInUp}>
            <div className="stat-icon">⭐</div>
            <div className="stat-number">98%</div>
            <div className="stat-label">Overall Success Rate</div>
          </motion.div>
        </motion.div>
      </section>

      {/* Top Rankers Section */}
      <section className="top-rankers">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Top Rankers 2024-25</h2>
          <p className="section-subtitle">Our pride - Students who made it to top institutes</p>
        </motion.div>

        {/* Tabs */}
        <div className="rankers-tabs">
          <button 
            className={`tab-button ${activeTab === 'jee' ? 'active' : ''}`}
            onClick={() => setActiveTab('jee')}
          >
            JEE Toppers
          </button>
          <button 
            className={`tab-button ${activeTab === 'neet' ? 'active' : ''}`}
            onClick={() => setActiveTab('neet')}
          >
            NEET Toppers
          </button>
        </div>

        {/* Rankers Grid */}
        <motion.div 
          className="rankers-grid"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          key={activeTab}
        >
          {(activeTab === 'jee' ? topRankersJEE : topRankersNEET).map((ranker, index) => (
            <motion.div
              key={index}
              className="ranker-card"
              variants={fadeInUp}
              whileHover={{ y: -8 }}
            >
              <div className="ranker-image">{ranker.image}</div>
              <h3>{ranker.name}</h3>
              <div className="ranker-rank">{ranker.rank}</div>
              <p className="ranker-college">{ranker.college}</p>
              <p className="ranker-year">Batch of {ranker.year}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">What Our Students Say</h2>
          <p className="section-subtitle">Real experiences from real students</p>
        </motion.div>

        <motion.div 
          className="testimonials-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="testimonial-card"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="testimonial-header">
                <div className="testimonial-image">{testimonial.image}</div>
                <div>
                  <h4>{testimonial.name}</h4>
                  <p className="testimonial-exam">{testimonial.exam}</p>
                  <p className="testimonial-rank">{testimonial.rank}</p>
                </div>
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-course">📍 {testimonial.course}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Board Results */}
      <section className="board-results">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Board Exam Results</h2>
          <p className="section-subtitle">Consistent excellence in CBSE/State board exams</p>
        </motion.div>

        <motion.div 
          className="board-table"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <div className="table-header">
            <div>Year</div>
            <div>Total Students</div>
            <div>Above 90%</div>
            <div>Top Score</div>
          </div>
          {boardResults.map((result, index) => (
            <motion.div key={index} className="table-row" variants={fadeInUp}>
              <div>{result.year}</div>
              <div>{result.students}</div>
              <div>{result.above90}</div>
              <div className="top-score">{result.topScore}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Success Gallery */}
      <section className="success-gallery">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Hall of Fame</h2>
          <p className="section-subtitle">15 years of transforming dreams into reality</p>
        </motion.div>

        <motion.div 
          className="gallery-stats"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div className="gallery-item" variants={fadeInUp}>
            <h3>2010-2015</h3>
            <p>First 5 years: 150+ IIT selections</p>
          </motion.div>
          <motion.div className="gallery-item" variants={fadeInUp}>
            <h3>2016-2020</h3>
            <p>Next 5 years: 200+ NEET selections</p>
          </motion.div>
          <motion.div className="gallery-item" variants={fadeInUp}>
            <h3>2021-2025</h3>
            <p>Last 5 years: 250+ top 1000 ranks</p>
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
          <h2>Be Our Next Success Story</h2>
          <p>Join Brilliance Institute and write your own success story</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn-primary">Enroll Now</Link>
            <Link to="/courses" className="btn-secondary">View Courses</Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default Results;