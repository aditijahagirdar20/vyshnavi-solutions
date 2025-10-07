import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Services.css'

const Services = () => {
  const [activeTab, setActiveTab] = useState(0)
  const navigate = useNavigate()

  // Certification courses from the PDF
  const certificationTypes = [
    {
      name: "KEONICS",
      description: "Karnataka State Electronics Development Corporation courses with government recognition",
      icon: "src/images/keonics.png", // Replace with your image path
      isImage: true,
      courses: [
        "Office Management",
        "Tally ERP-9 with GST", 
        "MS Office",
        "Data Entry Operator",
        "Desktop Publishing",
        "C Programming",
        "C++ Programming",
        "CLT - Keonics",
        "Basic Programming using C and C++",
        "Diploma in Computer Financial Accounting",
        "Diploma in Computer Application",
        "Diploma in Basic Programming",
        "Diploma in Advanced Programming",
        "Diploma in Web Designing"
      ],
      color: "#2563eb"
    },
    {
      name: "CSMB",
      description: "Computer Society of Mysore & Bangalore certified professional courses",
      icon: "src/images/csmb.png", // Replace with your image path
      isImage: true,
      courses: [
        "Office Management",
        "Tally ERP-9 with GST",
        "Desktop Publishing (DTP)",
        "Basic Programming using C and C++",
        "Diploma in Computer Financial Accounting",
        "Diploma in Computer Application", 
        "Diploma in Basic Programming",
        "Diploma in Web Designing"
      ],
      color: "#7c3aed"
    },
    {
      name: "VYSHNAVI",
      description: "Our in-house comprehensive courses tailored for practical industry needs",
      icon: "src/images/logo.png", // Replace with your image path
      isImage: true,
      courses: [
        "Office Management",
        "Tally ERP-9 with GST",
        "Desktop Publishing (DTP)",
        "Basic Programming using C and C++",
        "Java Programming",
        "C Programming",
        "C++ Programming", 
        "Python Programming",
        "Web Designing",
        "Tally Prime",
        "SAP (FICO)",
        "Nudi 4.0",
        "Short Course (Basic)",
        "Spoken English",
        "Computer Hardware",
        "Computer Networking",
        "AutoCAD (Civil, Mech, Ele)",
        "Advance Excel",
        "English Typing"
      ],
      color: "#059669"
    }
  ]

  const services = [
    {
      title: "Desktop/Laptop/Networking Solutions",
      icon: "🔧",
      description: "Complete hardware and networking solutions with 25+ years of technical competency",
      features: [
        "Annual Maintenance Contracts (AMC)",
        "LAN/WAN/Wireless Networking Projects",
        "Printer Repair (Inkjet, LaserJet, Dot-Matrix)",
        "Laptop & Desktop Repair",
        "Windows, Linux, UnixWare Environments",
        "Server Installation & Maintenance",
        "Network Security Solutions",
        "Technical Support across Karnataka"
      ],
      details: "We have well equipped and technically skilled Engineers, who are well versed in Windows, Linux, and UnixWare environments. The team is also expertise in repairing different categories of Inkjet, LaserJet and Dot-Matrix Printers. We have executed many LAN-WAN-WIRELESS networking projects for State and Central Government establishments."
    },
    {
      title: "Computer Education Solutions",
      icon: "💻",
      description: "Comprehensive computer education from entry level to advanced programming",
      features: [
        "Office Automation (Basics, MS Office, Internet)",
        "DTP & Graphic Design (CorelDraw, Photoshop, Nudi, PageMaker)",
        "Hardware & Networking (A+ & N+)",
        "Tally 9.0 with ERP",
        "C & C++ Programming",
        "DBMS, SQL, Oracle & VB.Net",
        "Web Design & Development (Flash, HTML, JAVA, VB)",
        "Java Programming",
        "AutoCAD for Civil, Electrical and Mechanical"
      ],
      details: "Training is an ever growing field that keeps throwing up new challenges every day. We offer computer courses from the entry level that familiarize the lay man with the advantages of computerization and information management to the Advanced Computer Languages. We have educated team of faculty which caters the knowledge thirst of hundreds of students every month."
    },
    {
      title: "IT equipment sales & Services",
      icon: "🌐",
      description: "Your one-stop destination for IT hardware, networking, and security solutions in Siddhartha Nagar",
      features: [
        "Desktop & Laptop Sales",
        "Network Products Sales",
        "UPS Sales & Service",
        "CCTV Camera Sales & Service",
        "Licensed Software from Microsoft & Adobe"
      ],
      details: "We are recognized as a trusted provider of complete IT and security solutions in Siddhartha Nagar. Starting with a small range of products, we have steadily grown to offer a full suite of services. From high-performance desktops and laptops to reliable networking products and UPS solutions, we ensure quality and consistency. Our team specializes in CCTV camera installations and maintenance, delivering professional surveillance setups for homes and businesses. We are also authorized resellers of genuine Microsoft and Adobe licensed software, guaranteeing authenticity and dependable support for all your software needs."
    },
    {
      title: "Digital Seva Kendra",
      icon: "src/images/csc.jpg", // Replace with your image path
      isImage: true,
      description: "Complete front office and administrative support services",
      features: [
        "DTP in both Kannada & English",
        "Online Applications & Fee Payment",
        "Xerox, Lamination, Scanning Services",
        "Data Transfer & DVD/CD Writing",
        "Thesis Writing for PhD & Post Graduation",
        "PPT Projects & Text Projects",
        "School Projects",
        "IT Returns Filing",
        "E-mail Attachments & Internet Works"
      ],
      details: "We undertake the DTP's in both Kannada & English. Online applications of different Departmental exams and its online fees payment, Xerox, Lamination work, Search & printouts, data transfer and DVD/CD writing, Thesis writing for PHD & Post graduation, PPT projects, Text projects, School projects, Scanning, IT Returns filing, E-mail attachments, Downloads, upload, & other Internet works are done here."
    }
  ]

  const handleCertificationClick = (certType) => {
    // Navigate to courses page with certification filter
    navigate(`/courses?certification=${certType.name.toLowerCase()}`)
  }

  return (
    <div className="services">
      {/* Hero Section */}
      <section className="services-hero hero-animated hero-network">
        <div className="hero-split-container">
          <div className="hero-image">
            <img src="src/images/services.webp" alt="Our Services" />
          </div>
          <div className="hero-content">
            <h1>Our Services</h1>
            <p>Comprehensive IT solutions tailored to your needs</p>
          </div>
        </div>
      </section>

      {/* Services Tabs */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Core Services</h2>
            <p className="section-subtitle">Comprehensive IT solutions for all your needs</p>
          </div>
          
          <div className="services-tabs">
            <div className="tab-buttons">
              {services.map((service, index) => (
                <button
                  key={index}
                  className={`tab-button ${activeTab === index ? 'active' : ''}`}
                  onClick={() => setActiveTab(index)}
                >
                  <span className="tab-icon">
                    {service.isImage ? (
                      <img src={service.icon} alt={service.title} className="service-icon-img" />
                    ) : (
                      service.icon
                    )}
                  </span>
                  <span className="tab-title">{service.title}</span>
                </button>
              ))}
            </div>
            
            <div className="tab-content">
              <div className="service-detail">
                <div className="service-header">
                  <div className="service-icon-large">
                    {services[activeTab].isImage ? (
                      <img src={services[activeTab].icon} alt={services[activeTab].title} className="service-icon-large-img" />
                    ) : (
                      services[activeTab].icon
                    )}
                  </div>
                  <div>
                    <h2>{services[activeTab].title}</h2>
                    <p>{services[activeTab].description}</p>
                  </div>
                </div>
                
                <div className="service-description">
                  <p>{services[activeTab].details}</p>
                </div>
                
                <div className="service-features">
                  {activeTab === 1 ? (
                    <>
                      <h3>Our Certification Programs:</h3>
                      <div className="certifications-list">
                        {certificationTypes.map((cert, index) => (
                          <div 
                            key={index} 
                            className="certification-item"
                            onClick={() => handleCertificationClick(cert)}
                          >
                            <div className="cert-left">
                              <div className="cert-icon-wrapper">
                                {cert.isImage ? (
                                  <img src={cert.icon} alt={cert.name} className="cert-icon-img" />
                                ) : (
                                  <span className="cert-icon">{cert.icon}</span>
                                )}
                              </div>
                              <div className="cert-info">
                                <h4 className="cert-name">{cert.name} Certification</h4>
                                <p className="cert-description">{cert.description}</p>
                                <div className="cert-stats-inline">
                                  <span className="stat-item">
                                    <strong>{cert.courses.length}</strong> Courses Available
                                  </span>
                                  <span className="stat-divider">•</span>
                                  <span className="stat-item">
                                    <strong>Government</strong> Recognized
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="cert-right">
                              <div className="cert-preview-courses">
                                <span className="preview-label">Popular:</span>
                                {cert.courses.slice(0, 4).map((course, idx) => (
                                  <span key={idx} className="course-pill">{course}</span>
                                ))}
                                {cert.courses.length > 4 && (
                                  <span className="course-pill more">+{cert.courses.length - 4}</span>
                                )}
                              </div>
                              <button className="cert-explore-btn">
                                Explore Courses →
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <h3>What We Offer:</h3>
                      <div className="features-grid">
                        {services[activeTab].features.map((feature, index) => (
                          <div key={index} className="feature-item">
                            <span className="feature-icon">✓</span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <h2 className="section-title">Why Choose Vyshnavi Info Solution?</h2>
          <div className="reasons-grid">
            <div className="reason-card">
              <div className="reason-icon">🏆</div>
              <h4>25+ Years Experience</h4>
              <p>Decades of expertise in IT solutions and computer education</p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">👥</div>
              <h4>Trusted by Government</h4>
              <p>Serving Central & State Government Departments with excellence</p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">🔧</div>
              <h4>Comprehensive Solutions</h4>
              <p>One-stop solution for all your IT and educational needs</p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">💯</div>
              <h4>Quality Assurance</h4>
              <p>Commitment to delivering high-quality services and education</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services