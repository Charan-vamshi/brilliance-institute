import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './App.css';

// Import pages
import Home from './pages/Home';
import Courses from './pages/Courses';
import About from './pages/About';
import Results from './pages/Results';
import Contact from './pages/Contact';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <Router>
      <div className="App">
        {/* Navigation */}
        <motion.nav 
          className="navbar"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="nav-container">
            <Link to="/" className="logo" onClick={closeMenu}>
              <span className="logo-text">Brilliance</span>
              <span className="logo-sub">Institute</span>
            </Link>
            
            <button 
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
              <li><Link to="/" onClick={closeMenu}>Home</Link></li>
              <li><Link to="/courses" onClick={closeMenu}>Courses</Link></li>
              <li><Link to="/about" onClick={closeMenu}>About</Link></li>
              <li><Link to="/results" onClick={closeMenu}>Results</Link></li>
              <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
              <li><Link to="/contact" className="cta-button" onClick={closeMenu}>Enroll Now</Link></li>
            </ul>
          </div>
        </motion.nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/results" element={<Results />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Brilliance Institute</h3>
              <p>Empowering students to achieve their dreams through quality education and personalized guidance.</p>
            </div>
            
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/courses">Courses</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/results">Results</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Contact Us</h4>
              <p>📍 MG Road, Bangalore, Karnataka - 560001</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ info@brilliance.edu</p>
            </div>
            
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#facebook">Facebook</a>
                <a href="#instagram">Instagram</a>
                <a href="#youtube">YouTube</a>
                <a href="#linkedin">LinkedIn</a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2026 Brilliance Institute. All rights reserved.</p>
          </div>
        </footer>

        {/* WhatsApp Float Button */}
        <motion.a 
          href="https://wa.me/919876543210?text=Hi, I want to know more about courses at Brilliance Institute" 
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: "spring" }}
          whileHover={{ scale: 1.1 }}
        >
          <span className="whatsapp-icon">💬</span>
        </motion.a>
      </div>
    </Router>
  );
}

export default App;