import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './Home.css'

const Home = () => {
  const [counters, setCounters] = useState({
    years: 0,
    clients: 0,
    projects: 0
  })

  const [currentServiceIndex, setCurrentServiceIndex] = useState(0)
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0)

  // Hero slider navigation
  const nextHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev + 1) % 4)
  }

  const prevHeroSlide = () => {
    setCurrentHeroSlide((prev) => (prev - 1 + 4) % 4)
  }

  // Auto-advance hero slider
  useEffect(() => {
    const heroTimer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % 4)
    }, 5000)
    return () => clearInterval(heroTimer)
  }, [])

  // Carousel navigation functions
  const nextService = () => {
    setCurrentServiceIndex((prev) => (prev + 1) % services.length)
  }

  const prevService = () => {
    setCurrentServiceIndex((prev) => (prev - 1 + services.length) % services.length)
  }

  // Get carousel items with positions
  const getCarouselItems = () => {
    return services.map((service, index) => {
      let position = index - currentServiceIndex
      
      // Handle circular positioning - ensure we always show the closest cards
      if (position > 2) {
        position = position - services.length
      } else if (position < -2) {
        position = position + services.length
      }
      
      return {
        ...service,
        originalIndex: index,
        position: position
      }
    }).filter(item => Math.abs(item.position) <= 1) // Only show 3 cards: center, left, and right
  }

  useEffect(() => {
    const animateCounters = () => {
      const targets = { years: 25, clients: 500, projects: 1000 }
      const duration = 2000
      const steps = 60
      const stepDuration = duration / steps

      let current = { years: 0, clients: 0, projects: 0 }
      
      const timer = setInterval(() => {
        current.years = Math.min(current.years + targets.years / steps, targets.years)
        current.clients = Math.min(current.clients + targets.clients / steps, targets.clients)
        current.projects = Math.min(current.projects + targets.projects / steps, targets.projects)
        
        setCounters({
          years: Math.floor(current.years),
          clients: Math.floor(current.clients),
          projects: Math.floor(current.projects)
        })
        
        if (current.years >= targets.years && current.clients >= targets.clients && current.projects >= targets.projects) {
          clearInterval(timer)
        }
      }, stepDuration)
    }

    const timer = setTimeout(animateCounters, 500)
    return () => clearTimeout(timer)
  }, [])

  const services = [
    {
      title: "Hardware & Networking Solutions",
      description: "Complete AMC, LAN/WAN setup, printer & laptop repairs with 25+ years expertise",
      icon: "🔧",
      features: ["AMC Services", "Network Setup", "Hardware Repair", "Server Management"],
      color: "#0EA5E9", // Sky blue
      gradient: "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)"
    },
    {
      title: "Computer Education",
      description: "Comprehensive training in Office automation, Graphic Design, Tally, Java, AutoCAD",
      icon: "💻",
      features: ["MS Office", "Graphic Design", "Programming", "AutoCAD"],
      color: "#8B5CF6", // Violet
      gradient: "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)"
    },
    {
      title: "IT equipment sales & Service",
      description: "Reliable sales and service for desktops, laptops, networking, and surveillance",
      icon: "🖥️",
      features: ["Desktop & Laptop Sales", "Network Products", "UPS Service", "CCTV Solutions"],
      color: "#10B981", // Emerald
      gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)"
    },
    {
      title: "Front Office Solutions",
      description: "DTP, scanning, printing, online forms, and data transfer services",
      icon: "📄",
      features: ["DTP Services", "Printing", "Data Entry", "Online Forms"],
      color: "#F59E0B", // Amber
      gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)"
    }
  ]

  const clients = [
    "Central Excise & Customs", "Kendriya Vidyalaya", "Lalitha Mahal Palace", 
    "Karnataka Police", "Ayurveda College", "Mysore Palace", "Air Force Selection Board"
  ]

  const achievements = [
    { icon: "🏆", title: "25+ Years", desc: "Of Excellence" },
    { icon: "👥", title: "500+", desc: "Happy Clients" },
    { icon: "🎯", title: "1000+", desc: "Projects Done" },
    { icon: "⭐", title: "98%", desc: "Satisfaction Rate" }
  ]

  return (
    <div className="home">
      {/* Hero Section with Slider */}
      <section className="hero hero-animated hero-network">
        <div className="hero-slider">
          {/* Slide 1 - Company Overview */}
          <AnimatePresence mode="wait">
            {currentHeroSlide === 0 && (
              <motion.div
                key="slide1"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6 }}
                className="hero-slide"
              >
                <div className="container">
                  <div className="hero-slide-content">
                    <div className="hero-image-section">
                      <div className="hero-image-wrapper">
                        <img 
                          src="src\images\company.jpg" 
                          alt="IT Solutions Team" 
                          className="hero-main-image"
                        />
                        <div className="hero-image-decoration"></div>
                      </div>
                    </div>
                    <div className="hero-text-section">
                      <div className="hero-badge">
                        <span>🏆 Trusted Since 1999</span>
                      </div>
                      <h1 className="hero-title">
                        Vyshnavi Info Solutions
                      </h1>
                      <p className="hero-subtitle"> Stride the globe with your fingers.</p>
                      <p className="hero-description">
                        From humble beginnings with Kendriya Vidyalaya in 2001 to serving prestigious 
                        Central & State Government departments, we've been delivering comprehensive 
                        hardware, networking, education, and cyber park solutions for over 25 years.
                      </p>
                      <div className="hero-buttons">
                        <Link to="/services" className="btn btn-primary">
                          <span>Explore Services</span>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                        <Link to="/contact" className="btn btn-secondary">
                          <span>Get Started</span>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Slide 2 - Hardware & Networking */}
            {currentHeroSlide === 1 && (
              <motion.div
                key="slide2"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6 }}
                className="hero-slide"
              >
                <div className="container">
                  <div className="hero-slide-content">
                    <div className="hero-image-section">
                      <div className="hero-image-wrapper">
                        <img 
                          src="src\images\sales.jpg" 
                          alt="Hardware & Networking Solutions" 
                          className="hero-main-image"
                        />
                        <div className="hero-image-decoration"></div>
                      </div>
                    </div>
                    <div className="hero-text-section hero-text-section-compact">
                      <h1 className="hero-title">
                        Complete IT Infrastructure Solutions
                      </h1>
                      <p className="hero-subtitle">Expert Hardware & Networking Services</p>
                      <div className="hero-buttons">
                        <Link to="/services" className="btn btn-primary">
                          <span>View Services</span>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                        <Link to="/contact" className="btn btn-secondary">
                          <span>Get Started</span>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Slide 3 - Computer Education */}
            {currentHeroSlide === 2 && (
              <motion.div
                key="slide3"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6 }}
                className="hero-slide"
              >
                <div className="container">
                  <div className="hero-slide-content">
                    <div className="hero-image-section">
                      <div className="hero-image-wrapper">
                        <img 
                          src="src\images\education.jpg" 
                          alt="Computer Education" 
                          className="hero-main-image"
                        />
                        <div className="hero-image-decoration"></div>
                      </div>
                    </div>
                    <div className="hero-text-section hero-text-section-compact">
                      <h1 className="hero-title">
                        Professional IT Training Programs
                      </h1>
                      <p className="hero-subtitle">Learn from Industry Experts</p>
                      <div className="hero-buttons">
                        <Link to="/services" className="btn btn-primary">
                          <span>Explore Courses</span>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                        <Link to="/contact" className="btn btn-secondary">
                          <span>Get Started</span>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Slide 4 - IT Sales & Front Office */}
            {currentHeroSlide === 3 && (
              <motion.div
                key="slide4"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6 }}
                className="hero-slide"
              >
                <div className="container">
                  <div className="hero-slide-content">
                    <div className="hero-image-section">
                      <div className="hero-image-wrapper">
                        <img 
                          src="src\images\front office.jpg" 
                          alt="IT Sales & Front Office" 
                          className="hero-main-image"
                        />
                        <div className="hero-image-decoration"></div>
                      </div>
                    </div>
                    <div className="hero-text-section hero-text-section-compact">
                      <h1 className="hero-title">
                        IT Sales & Front Office Solutions
                      </h1>
                      <p className="hero-subtitle">Sales, Service & Document Management</p>
                      <div className="hero-buttons">
                        <Link to="/services" className="btn btn-primary">
                          <span>View Products</span>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                        <Link to="/contact" className="btn btn-secondary">
                          <span>Get Started</span>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Slide Indicators */}
        <div className="hero-indicators">
          <button 
            className={`hero-indicator ${currentHeroSlide === 0 ? 'active' : ''}`}
            onClick={() => setCurrentHeroSlide(0)}
          />
          <button 
            className={`hero-indicator ${currentHeroSlide === 1 ? 'active' : ''}`}
            onClick={() => setCurrentHeroSlide(1)}
          />
          <button 
            className={`hero-indicator ${currentHeroSlide === 2 ? 'active' : ''}`}
            onClick={() => setCurrentHeroSlide(2)}
          />
          <button 
            className={`hero-indicator ${currentHeroSlide === 3 ? 'active' : ''}`}
            onClick={() => setCurrentHeroSlide(3)}
          />
        </div>
      </section>

      {/* Services Overview */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Comprehensive Solutions</h2>
            <p className="section-subtitle">
              Four decades of expertise delivering end-to-end IT solutions for businesses, 
              government departments, and educational institutions
            </p>
          </div>
          <div className="services-carousel-container">
            <button className="carousel-nav prev" onClick={prevService}>
              <ChevronLeft size={24} />
            </button>

            <div className="services-carousel">
              {getCarouselItems().map((service, index) => {
                const position = service.position;
                const isCenter = position === 0;
                const isLeft = position < 0;
                const isRight = position > 0;
                const distance = Math.abs(position);

                return (
                  <motion.div
                    key={service.originalIndex}
                    className={`service-card-carousel ${
                      isCenter ? "center" : ""
                    } ${isLeft ? "left" : ""} ${isRight ? "right" : ""}`}
                    style={{
                      "--service-color": service.color,
                      "--service-gradient": service.gradient,
                      "--position": position,
                      zIndex: isCenter ? 10 : 8 - distance,
                    }}
                    initial={{ 
                      opacity: 0, 
                      scale: 0.8, 
                      x: position * 200, 
                      rotateY: position * 30,
                      z: -50
                    }}
                    animate={{
                      opacity: isCenter ? 1 : 0.7,
                      scale: isCenter ? 1 : 0.8,
                      x: position * 200,
                      rotateY: position * 30,
                      z: isCenter ? 0 : -50,
                    }}
                    transition={{
                      type: "tween",
                      ease: [0.25, 0.46, 0.45, 0.94],
                      duration: 0.8
                    }}
                  >
                    <div className="service-card-header">
                      <div className="service-icon" style={{ background: service.gradient }}>
                        {service.icon}
                      </div>
                      <div className="service-number" style={{ background: service.gradient }}>
                        0{service.originalIndex + 1}
                      </div>
                    </div>
                    <div className="service-content">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <div className="service-features">
                        {service.features.map((feature, idx) => (
                          <span 
                            key={idx} 
                            className="service-feature"
                            style={{ 
                              background: `${service.color}20`,
                              color: service.color,
                              border: `1px solid ${service.color}40`
                            }}
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="service-card-footer">
                      <Link to="/services" className="service-link" style={{ color: service.color }}>
                        Learn More
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <button className="carousel-nav next" onClick={nextService}>
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-content">
            <div className="stats-text">
              <h2>Numbers That Speak</h2>
              <p>Our journey of excellence reflected in our achievements</p>
            </div>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-icon">📅</div>
                <div className="stat-content">
                  <div className="stat-number">{counters.years}+</div>
                  <div className="stat-label">Years of Excellence</div>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">👥</div>
                <div className="stat-content">
                  <div className="stat-number">{counters.clients}+</div>
                  <div className="stat-label">Satisfied Clients</div>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">🎯</div>
                <div className="stat-content">
                  <div className="stat-number">{counters.projects}+</div>
                  <div className="stat-label">Projects Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="clients-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Trusted by Prestigious Organizations</h2>
            <p className="section-subtitle">
              From Central Government departments to heritage institutions, 
              we serve the most respected organizations
            </p>
          </div>
          <div className="clients-showcase">
            <div className="clients-carousel">
              <div className="clients-track">
                {[...clients, ...clients].map((client, index) => (
                  <div key={index} className="client-item">
                    <span>{client}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <div className="cta-text">
              <h2>Ready to Transform Your IT Infrastructure?</h2>
              <p>Join hundreds of satisfied clients who trust us with their technology needs</p>
            </div>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Start Your Project</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link to="/about" className="btn btn-outline">
                <span>Learn About Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home