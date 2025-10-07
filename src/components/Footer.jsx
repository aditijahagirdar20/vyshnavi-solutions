import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        {/* <div className="footer-content">
          <div className="footer-section">
            <h3>Vyshnavi Info Tech</h3>
            <p>Your trusted IT solutions provider since 1999. We offer comprehensive hardware, networking, education, and cyber park solutions.</p>
            <div className="contact-info">
              <p>📍 Mysore, Karnataka</p>
              <p>📞 +91-XXX-XXXXXXX</p>
              <p>✉️ info@vyshnaviinfotech.com</p>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li>Hardware & Networking</li>
              <li>Computer Education</li>
              <li>Cyber Park Solutions</li>
              <li>Front Office Solutions</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Business Hours</h4>
            <div className="hours">
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 9:00 AM - 2:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div> */}
        
        <div className="footer-bottom">
          <p>&copy; Stride the globe with your fingers.
          <br />2025 Vyshnavi Info Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer