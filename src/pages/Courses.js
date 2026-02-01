import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Courses() {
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

  const courses = [
    {
      id: 1,
      icon: '🎯',
      title: 'JEE Main & Advanced',
      subtitle: 'Engineering Entrance Preparation',
      description: 'Comprehensive preparation for IIT-JEE with focus on conceptual clarity and problem-solving skills.',
      duration: '2 Years',
      mode: 'Online & Offline',
      fee: '₹1,20,000',
      features: [
        'Complete syllabus coverage for Physics, Chemistry & Mathematics',
        'Daily practice problems and assignments',
        'Weekly mock tests with detailed analysis',
        'Doubt clearing sessions',
        'Previous 10 years solved papers',
        'Study material included',
        'Personal mentor assigned'
      ],
      batch: 'Morning & Evening batches available'
    },
    {
      id: 2,
      icon: '🏥',
      title: 'NEET Preparation',
      subtitle: 'Medical Entrance Coaching',
      description: 'Complete NEET preparation with emphasis on Biology, Physics and Chemistry for medical aspirants.',
      duration: '2 Years',
      mode: 'Online & Offline',
      fee: '₹1,15,000',
      features: [
        'In-depth coverage of Biology, Physics & Chemistry',
        'Regular tests and assessments',
        'Biology lab sessions',
        'NCERT focused teaching',
        'Previous year question papers',
        'Comprehensive study material',
        'Career counseling included'
      ],
      batch: 'Morning & Evening batches available',
      popular: true
    },
    {
      id: 3,
      icon: '📚',
      title: 'Class 10th CBSE/State Board',
      subtitle: 'Complete Board Exam Preparation',
      description: 'Focused preparation for Class 10 board exams with emphasis on scoring high marks.',
      duration: '1 Year',
      mode: 'Online & Offline',
      fee: '₹45,000',
      features: [
        'All subjects covered (Math, Science, Social, English)',
        'Chapter-wise tests',
        'Board exam pattern practice',
        'Previous year papers',
        'Regular parent-teacher meetings',
        'Progress tracking',
        'Supplementary study material'
      ],
      batch: 'Flexible timing available'
    },
    {
      id: 4,
      icon: '🎓',
      title: 'Class 12th Science (CBSE/State)',
      subtitle: 'PCM/PCB Board Preparation',
      description: 'Complete preparation for Class 12 Science stream with board exam focus and competitive exam foundation.',
      duration: '1 Year',
      mode: 'Online & Offline',
      fee: '₹55,000',
      features: [
        'Physics, Chemistry, Mathematics/Biology',
        'Board exam oriented teaching',
        'Competitive exam foundation',
        'Regular assessments',
        'Practical sessions included',
        'Study notes provided',
        'College admission guidance'
      ],
      batch: 'Morning & Evening batches'
    },
    {
      id: 5,
      icon: '💻',
      title: 'Foundation Course (8th & 9th)',
      subtitle: 'Building Strong Fundamentals',
      description: 'Early preparation course for students in Class 8 and 9 to build strong foundation for competitive exams.',
      duration: '1 Year',
      mode: 'Online & Offline',
      fee: '₹35,000',
      features: [
        'Math and Science focus',
        'Concept building approach',
        'Olympiad preparation',
        'Critical thinking development',
        'Age-appropriate curriculum',
        'Interactive learning sessions',
        'Monthly assessments'
      ],
      batch: 'Weekend & weekday batches'
    },
    {
      id: 6,
      icon: '🔬',
      title: 'Crash Course - JEE/NEET',
      subtitle: 'Intensive Last-Minute Preparation',
      description: 'Short-term intensive course for final revision and exam strategy before JEE/NEET exams.',
      duration: '3-6 Months',
      mode: 'Online & Offline',
      fee: '₹40,000',
      features: [
        'Quick revision of entire syllabus',
        'Formula sheets and shortcuts',
        'Daily mock tests',
        'Time management strategies',
        'Important topics focus',
        'Exam pattern analysis',
        'Last-minute tips and tricks'
      ],
      batch: 'Intensive daily classes'
    }
  ];

  return (
    <div className="courses-page">
      {/* Page Header */}
      <section className="page-header">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Our Courses</h1>
          <p className="page-subtitle">
            Choose the perfect program to achieve your academic goals
          </p>
        </motion.div>
      </section>

      {/* Courses List */}
      <section className="courses-section">
        <motion.div 
          className="courses-container"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              className={`course-detail-card ${course.popular ? 'popular' : ''}`}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              {course.popular && <div className="popular-badge">⭐ Most Popular</div>}
              
              <div className="course-header-detail">
                <div className="course-icon-large">{course.icon}</div>
                <div>
                  <h2>{course.title}</h2>
                  <p className="course-subtitle-text">{course.subtitle}</p>
                </div>
              </div>

              <p className="course-description">{course.description}</p>

              <div className="course-meta">
                <div className="meta-item">
                  <span className="meta-label">Duration</span>
                  <span className="meta-value">{course.duration}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Mode</span>
                  <span className="meta-value">{course.mode}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Fee</span>
                  <span className="meta-value price">{course.fee}</span>
                </div>
              </div>

              <div className="course-features-detail">
                <h4>What's Included:</h4>
                <ul>
                  {course.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="course-batch-info">
                <span>📅 {course.batch}</span>
              </div>

              <div className="course-actions">
                <Link to="/contact" className="btn-enroll">Enroll Now</Link>
                <button className="btn-download">Download Brochure</button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Why Choose Brilliance Institute?</h2>
        </motion.div>

        <motion.div 
          className="features-grid"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div className="feature-item" variants={fadeInUp}>
            <div className="feature-icon">👨‍🏫</div>
            <h3>Expert Faculty</h3>
            <p>Learn from IIT/NIT alumni and experienced educators with proven track records</p>
          </motion.div>

          <motion.div className="feature-item" variants={fadeInUp}>
            <div className="feature-icon">📊</div>
            <h3>Personalized Attention</h3>
            <p>Small batch sizes ensure individual focus and customized learning paths</p>
          </motion.div>

          <motion.div className="feature-item" variants={fadeInUp}>
            <div className="feature-icon">🏆</div>
            <h3>Proven Results</h3>
            <p>98% success rate with students in top institutes across India</p>
          </motion.div>

          <motion.div className="feature-item" variants={fadeInUp}>
            <div className="feature-icon">💡</div>
            <h3>Modern Infrastructure</h3>
            <p>Air-conditioned classrooms, digital boards, and well-equipped labs</p>
          </motion.div>

          <motion.div className="feature-item" variants={fadeInUp}>
            <div className="feature-icon">📱</div>
            <h3>Online Learning Portal</h3>
            <p>Access recorded lectures, notes, and practice tests anytime, anywhere</p>
          </motion.div>

          <motion.div className="feature-item" variants={fadeInUp}>
            <div className="feature-icon">🎯</div>
            <h3>Regular Assessments</h3>
            <p>Weekly tests and monthly evaluations to track and improve performance</p>
          </motion.div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of successful students who transformed their future with us</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn-primary">Enroll Now</Link>
            <Link to="/contact" className="btn-secondary">Schedule a Demo Class</Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default Courses;