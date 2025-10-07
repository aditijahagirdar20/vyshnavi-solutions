import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import './Courses.css';

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedCertification, setSelectedCertification] = useState('All')
  const [expandedCertifications, setExpandedCertifications] = useState({})
  const [searchParams] = useSearchParams()
  const [showModal, setShowModal] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    fatherSpouseName: '',
    dob: '',
    email: '',
    phone: '',
    address: '',
    caste: 'GM',
    qualification: '10th',
    courseName: '',
    additionalInfo: ''
  })
  const [showSuccess, setShowSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const standardRolesAndResponsibilities = `ROLES AND RESPONSIBILITIES OF STUDENT

1. Course fee once paid shall not be refunded at any circumstances.

2. Student should maintain good discipline. If found guilty Head of department is empowered to cancel the registration.

3. Students becomes eligible to take up final Test / Exam, if and only if, he / she maintains minimum attendance level of 80%. Submission of Reports if any/ and Criteria such as full course fees.

4. Computer System Slots are allotted on twin sharing basis.

5. In the event of the student leaving the course because of personal problems, institution will neither reimburse nor transfer the amount to another candidate.

6. In the event of student absence for more than 15 days without prior intimation, the studentship remains cancelled.

7. If student fails to complete the course or exam within 60 days from the date of completion of course, the studentship will be cancelled and he will not be eligible to take up exams nor receive certificates from the Keonics.

8. All Documents and Pending Fees to be paid within 1 month from the date of Joining. If fail to do so the Exam date will be postponed and penalty for late fee payment will be imposed.

9. Right to Admission is reserved.

10. For Keonics Admitted Students, Issue of Certificate is sole responsibility of the KEONICS, Bangalore.

11. The Student should wear outfits as administered by Keonics during the time of online examination. If failed certificate will be at risk.

12. Submission of Notes along with the trainer approval is mandatory requirement for taking examination`

  useEffect(() => {
    const certFilter = searchParams.get('certification')
    if (certFilter) {
      setSelectedCertification(certFilter.toUpperCase())
    }
  }, [searchParams])

  const courses = [
    // KEONICS Courses
    {
      id: 1,
      title: "Office Management",
      category: "Basic",
      certification: "KEONICS",
      duration: "3 months",
      description: "Complete office management skills with MS Office and administrative tasks",
      features: ["MS Word Advanced", "MS Excel", "MS PowerPoint", "Email Management", "Office Administration"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 2,
      title: "Tally ERP-9 with GST",
      category: "Accounting",
      certification: "KEONICS",
      duration: "2 months",
      description: "Complete accounting software training with GST implementation",
      features: ["Basic Accounting", "GST", "Inventory Management", "Payroll", "Financial Reports"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 3,
      title: "MS Office",
      category: "Basic",
      certification: "KEONICS",
      duration: "1 month",
      description: "Master Microsoft Office suite for professional productivity",
      features: ["MS Word", "MS Excel", "MS PowerPoint", "MS Access", "MS Outlook"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 4,
      title: "Data Entry Operator",
      category: "Basic",
      certification: "KEONICS",
      duration: "1 month",
      description: "Fast and accurate data entry skills with typing proficiency",
      features: ["Touch Typing", "MS Excel", "Data Processing", "Accuracy Training", "Speed Building"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 5,
      title: "Desktop Publishing",
      category: "Design",
      certification: "KEONICS",
      duration: "2 months",
      description: "Professional desktop publishing using industry-standard software",
      features: ["PageMaker", "CorelDraw", "Adobe Photoshop", "Layout Design", "Print Media"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 6,
      title: "C Programming",
      category: "Programming",
      certification: "KEONICS",
      duration: "2 months",
      description: "Foundational C programming: syntax, memory, pointers, and problem solving",
      features: ["C Syntax", "Control Flow", "Functions", "Pointers & Arrays", "Data Structures"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 7,
      title: "C++ Programming",
      category: "Programming",
      certification: "KEONICS",
      duration: "3 months",
      description: "Modern C++ with OOP, STL, and practical applications",
      features: ["Classes & Objects", "OOP Principles", "Templates", "STL", "Exception Handling"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 8,
      title: "CLT - Keonics",
      category: "Technical",
      certification: "KEONICS",
      duration: "4 months",
      description: "Computer Literacy Training covering all basic computer skills",
      features: ["Computer Basics", "MS Office", "Internet", "Email", "Digital Literacy"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 9,
      title: "Basic Programming using C and C++",
      category: "Programming",
      certification: "KEONICS",
      duration: "3 months",
      description: "Combined foundation course in C and C++ programming languages",
      features: ["C Programming Basics", "C++ Fundamentals", "Programming Logic", "Problem Solving", "Code Development"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 10,
      title: "Diploma in Computer Financial Accounting",
      category: "Accounting",
      certification: "KEONICS",
      duration: "6 months",
      description: "Comprehensive financial accounting with computer applications",
      features: ["Accounting Principles", "Tally ERP", "GST", "Financial Statements", "Tax Computation"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 11,
      title: "Diploma in Computer Application",
      category: "Technical",
      certification: "KEONICS",
      duration: "12 months",
      description: "Complete computer application course covering all essential skills",
      features: ["MS Office Suite", "Internet", "Programming Basics", "Database", "Web Design"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 12,
      title: "Diploma in Basic Programming",
      category: "Programming",
      certification: "KEONICS",
      duration: "6 months",
      description: "Foundation programming concepts and practical implementation",
      features: ["Programming Logic", "Multiple Languages", "Algorithm Design", "Problem Solving", "Code Development"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 13,
      title: "Diploma in Advanced Programming",
      category: "Programming",
      certification: "KEONICS",
      duration: "8 months",
      description: "Advanced programming concepts and modern development practices",
      features: ["Advanced Algorithms", "Object-Oriented Design", "Database Integration", "Web Technologies", "Project Development"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 14,
      title: "Diploma in Web Designing",
      category: "Programming",
      certification: "KEONICS",
      duration: "6 months",
      description: "Modern web design and development skills",
      features: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },

    // CSMB Courses
    {
      id: 15,
      title: "Office Management",
      category: "Basic",
      certification: "CSMB",
      duration: "3 months",
      description: "Professional office management with CSMB certification",
      features: ["Advanced MS Office", "Business Communication", "Project Management", "Time Management", "Office Protocols"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 16,
      title: "Tally ERP-9 with GST",
      category: "Accounting",
      certification: "CSMB",
      duration: "2 months",
      description: "CSMB certified Tally course with GST and advanced features",
      features: ["Advanced Tally", "GST Returns", "Multi-company", "Banking", "Advanced Reports"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 17,
      title: "Desktop Publishing (DTP)",
      category: "Design",
      certification: "CSMB",
      duration: "3 months",
      description: "Professional DTP course with CSMB recognition",
      features: ["Adobe InDesign", "QuarkXPress", "Typography", "Color Theory", "Print Production"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 18,
      title: "Basic Programming using C and C++",
      category: "Programming",
      certification: "CSMB",
      duration: "4 months",
      description: "Comprehensive C and C++ programming with CSMB certification",
      features: ["C Programming", "C++ with OOP", "Data Structures", "Algorithms", "Project Development"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 19,
      title: "Diploma in Computer Financial Accounting",
      category: "Accounting",
      certification: "CSMB",
      duration: "6 months",
      description: "Advanced financial accounting diploma by CSMB",
      features: ["Financial Management", "Cost Accounting", "Taxation", "Audit", "ERP Systems"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 20,
      title: "Diploma in Computer Application",
      category: "Technical",
      certification: "CSMB",
      duration: "12 months",
      description: "Comprehensive computer application diploma by CSMB",
      features: ["System Analysis", "Database Management", "Networking Basics", "Software Development", "Project Management"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 21,
      title: "Diploma in Basic Programming",
      category: "Programming",
      certification: "CSMB",
      duration: "6 months",
      description: "Foundation programming course with CSMB certification",
      features: ["Programming Logic", "Multiple Languages", "Algorithm Design", "Problem Solving", "Code Optimization"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 22,
      title: "Diploma in Web Designing",
      category: "Programming",
      certification: "CSMB",
      duration: "6 months",
      description: "Professional web designing with CSMB recognition",
      features: ["Advanced HTML/CSS", "JavaScript", "jQuery", "PHP", "CMS Development"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },

    // VYSHNAVI Courses
    {
      id: 23,
      title: "Office Management",
      category: "Basic",
      certification: "VYSHNAVI",
      duration: "3 months",
      description: "Our signature office management course tailored for industry needs",
      features: ["MS Office 365", "Google Workspace", "Digital Tools", "Remote Work Skills", "Modern Office Practices"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 24,
      title: "Tally ERP-9 with GST",
      category: "Accounting",
      certification: "VYSHNAVI",
      duration: "2 months",
      description: "Industry-focused Tally training with modern accounting practices",
      features: ["Advanced Tally Features", "GST Compliance", "Financial Reporting", "Inventory Management", "Payroll Processing"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 25,
      title: "Desktop Publishing (DTP)",
      category: "Design",
      certification: "VYSHNAVI",
      duration: "2 months",
      description: "Creative desktop publishing with industry-standard tools",
      features: ["Adobe Creative Suite", "Layout Design", "Typography", "Print Media", "Digital Publishing"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 26,
      title: "Basic Programming using C and C++",
      category: "Programming",
      certification: "VYSHNAVI",
      duration: "4 months",
      description: "Solid foundation in C and C++ programming languages",
      features: ["C Programming Fundamentals", "C++ Object-Oriented Programming", "Data Structures", "Algorithm Development", "Practical Projects"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 27,
      title: "Java Programming",
      category: "Programming",
      certification: "VYSHNAVI",
      duration: "6 months",
      description: "Complete Java programming from basics to advanced concepts",
      features: ["Core Java", "Advanced Java", "Spring Framework", "Hibernate", "Project Development"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 28,
      title: "C Programming",
      category: "Programming",
      certification: "VYSHNAVI",
      duration: "2 months",
      description: "Master C programming fundamentals and advanced concepts",
      features: ["C Syntax", "Control Structures", "Functions", "Pointers", "File Handling"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 29,
      title: "C++ Programming",
      category: "Programming",
      certification: "VYSHNAVI",
      duration: "3 months",
      description: "Object-oriented programming with C++ and advanced features",
      features: ["Object-Oriented Concepts", "Classes and Objects", "Inheritance", "Polymorphism", "STL"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 30,
      title: "Python Programming",
      category: "Programming",
      certification: "VYSHNAVI",
      duration: "4 months",
      description: "Modern Python programming for various applications",
      features: ["Python Basics", "Web Development", "Data Science", "Machine Learning", "Automation"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 31,
      title: "Web Designing",
      category: "Design",
      certification: "VYSHNAVI",
      duration: "3 months",
      description: "Modern web design with responsive and interactive features",
      features: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 32,
      title: "Tally Prime",
      category: "Accounting",
      certification: "VYSHNAVI",
      duration: "2 months",
      description: "Latest Tally Prime with modern business features",
      features: ["Tally Prime", "Advanced GST", "E-invoicing", "TDS/TCS", "Business Intelligence"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 33,
      title: "SAP (FICO)",
      category: "Technical",
      certification: "VYSHNAVI",
      duration: "3 months",
      description: "SAP Financial and Controlling module for enterprise solutions",
      features: ["SAP Basics", "Financial Accounting", "Controlling", "Reporting", "Integration"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 34,
      title: "Nudi 4.0",
      category: "Design",
      certification: "VYSHNAVI",
      duration: "1 month",
      description: "Kannada typing and document preparation using Nudi",
      features: ["Kannada Typing", "Document Design", "Font Management", "Layout", "Printing"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 35,
      title: "Short Course (Basic)",
      category: "Basic",
      certification: "VYSHNAVI",
      duration: "1 month",
      description: "Quick introduction to essential computer skills",
      features: ["Computer Basics", "MS Office", "Internet Usage", "Email", "File Management"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 36,
      title: "Spoken English",
      category: "Basic",
      certification: "VYSHNAVI",
      duration: "3 months",
      description: "Improve English communication skills for professional growth",
      features: ["Grammar", "Vocabulary", "Pronunciation", "Conversation", "Business English"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 37,
      title: "Computer Hardware",
      category: "Technical",
      certification: "VYSHNAVI",
      duration: "3 months",
      description: "Complete computer hardware assembly and troubleshooting",
      features: ["PC Assembly", "Hardware Troubleshooting", "Component Testing", "Repair Techniques", "Maintenance"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 38,
      title: "Computer Networking",
      category: "Technical",
      certification: "VYSHNAVI",
      duration: "4 months",
      description: "Comprehensive networking from basics to advanced concepts",
      features: ["Network Fundamentals", "Router/Switch Config", "Network Security", "Troubleshooting", "Wireless Networks"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 39,
      title: "AutoCAD (Civil, Mech, Ele)",
      category: "Design",
      certification: "VYSHNAVI",
      duration: "3 months",
      description: "AutoCAD for Civil, Mechanical, and Electrical engineering",
      features: ["2D Drafting", "3D Modeling", "Engineering Drawing", "Industry Standards", "Project Work"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 40,
      title: "Advance Excel",
      category: "Basic",
      certification: "VYSHNAVI",
      duration: "1 month",
      description: "Advanced Excel techniques for data analysis and reporting",
      features: ["Advanced Formulas", "Pivot Tables", "Macros", "Data Analysis", "Dashboard Creation"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    },
    {
      id: 41,
      title: "English Typing",
      category: "Basic",
      certification: "VYSHNAVI",
      duration: "1 month",
      description: "Fast and accurate English typing skills",
      features: ["Touch Typing", "Speed Building", "Accuracy Training", "Special Characters", "Typing Tests"],
      rolesAndResponsibilities: standardRolesAndResponsibilities
    }
  ]

  const categories = ['All', 'Basic', 'Design', 'Accounting', 'Technical', 'Programming']
  const certifications = ['All', 'KEONICS', 'CSMB', 'VYSHNAVI']
  const casteCategories = ['GM', 'SC', 'ST', 'CAT-1', '2A', '2B', '3A', '3B']
  const qualificationOptions = ['10th', '12th', 'Diploma', 'Bachelors', 'Masters', 'Other']

  const groupedCourses = courses.reduce((acc, course) => {
    if (!acc[course.certification]) {
      acc[course.certification] = []
    }
    acc[course.certification].push(course)
    return acc
  }, {})

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory
    const matchesCertification = selectedCertification === 'All' || course.certification === selectedCertification
    return matchesSearch && matchesCategory && matchesCertification
  })

  const getCertificationColor = (certification) => {
    switch(certification) {
      case 'KEONICS': return '#2563eb'
      case 'CSMB': return '#7c3aed'
      case 'VYSHNAVI': return '#059669'
      default: return '#6b7280'
    }
  }

  const getCertificationImage = (certification) => {
    switch(certification) {
      case 'KEONICS': 
        return 'src/images/keonics.png'
      case 'CSMB': 
        return 'src/images/csmb.png'
      case 'VYSHNAVI': 
        return 'src/images/logo.png'
      default: 
        return 'https://via.placeholder.com/40x40/6b7280/ffffff?text=CERT'
    }
  }

  const toggleCertificationDropdown = (certification) => {
    setExpandedCertifications(prev => ({
      ...prev,
      [certification]: !prev[certification]
    }))
  }

  const handleEnrollClick = (course) => {
    setSelectedCourse(course)
    setFormData({
      ...formData,
      courseName: course.title
    })
    setShowModal(true)
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  if (isSubmitting) return
  setIsSubmitting(true)
  try {
    const response = await fetch('http://localhost:5000/api/registration/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    })
    const result = await response.json()
    if (result.success) {
      setShowSuccess(true)
      setTimeout(() => {
        setShowModal(false)
        setShowSuccess(false)
        setIsSubmitting(false)
        setFormData({
          firstName: '',
          lastName: '',
          fatherSpouseName: '',
          dob: '',
          email: '',
          phone: '',
          address: '',
          caste: 'GM',
          qualification: '10th',
          courseName: '',
          additionalInfo: ''
        })
      }, 3000)
    } else {
      alert('Registration failed: ' + result.message)
      setIsSubmitting(false)
    }
  } catch (error) {
    console.error('Error:', error)
    alert('Registration failed. Please try again.')
    setIsSubmitting(false)
  }
}
  const closeModal = () => {
    setShowModal(false)
    setShowSuccess(false)
    setSelectedCourse(null)
  }

  const showDropdownView = selectedCertification === 'All' && selectedCategory === 'All' && searchTerm === ''

  return (
    <div className="courses">
      <section className="courses-hero hero-animated hero-network">
        <div className="hero-split-container">
          <div className="hero-image">
            <img src="src/images/education.jpg" alt="Our Courses" />
          </div>
          <div className="hero-content">
            <h1>Our Courses</h1>
            <p>Comprehensive computer education programs for all skill levels</p>
          </div>
        </div>
      </section>

      <section className="search-section">
        <div className="container">
          <div className="search-filters">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>
            
            <div className="filter-group">
              <div className="filter-section">
                <label>Certification:</label>
                <div className="certification-filters">
                  {certifications.map(certification => (
                    <button
                      key={certification}
                      className={`cert-filter-btn ${selectedCertification === certification ? 'active' : ''}`}
                      onClick={() => setSelectedCertification(certification)}
                      style={selectedCertification === certification ? 
                        {'--cert-color': getCertificationColor(certification)} : {}
                      }
                    >
                      {certification !== 'All' && (
                        <img 
                          src={getCertificationImage(certification)} 
                          alt={certification}
                          className="cert-icon-img"
                        />
                      )}
                      {certification}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-section">
                <label>Category:</label>
                <div className="category-filters">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {showDropdownView ? (
            <>
              <div className="courses-header">
                <h2>Choose Your Certification</h2>
                <p>Select from our certified course programs</p>
              </div>
              
              <div className="courses-dropdown">
                {Object.entries(groupedCourses).map(([certification, certCourses]) => (
                  <div key={certification} className="certification-dropdown-section">
                    <div 
                      className="certification-dropdown-header"
                      onClick={() => toggleCertificationDropdown(certification)}
                    >
                      <div className="certification-info">
                        <img 
                          src={getCertificationImage(certification)} 
                          alt={certification}
                          className="cert-icon-img"
                        />
                        <h3 className="certification-title">{certification} Certified Courses</h3>
                        <span className="course-count">{certCourses.length} Courses</span>
                      </div>
                      <span className={`dropdown-arrow ${expandedCertifications[certification] ? 'expanded' : ''}`}>
                        ▼
                      </span>
                    </div>
                    
                    {expandedCertifications[certification] && (
                      <div className="certification-dropdown-content">
                        <div className="courses-compact-grid">
                          {certCourses.map(course => (
                            <div key={course.id} className="course-compact-item">
                              <div className="course-compact-header">
                                <h4 className="course-compact-title">{course.title}</h4>
                                <span className={`course-compact-category category-${course.category.toLowerCase()}`}>
                                  {course.category}
                                </span>
                              </div>
                              <p className="course-compact-description">{course.description}</p>
                              <div className="course-compact-actions">
                                <button 
                                  className="btn-compact primary"
                                  onClick={() => handleEnrollClick(course)}
                                >
                                  Enroll Now
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="courses-header">
                <h2>Available Courses</h2>
                <p>Showing {filteredCourses.length} course(s)</p>
                {selectedCertification !== 'All' && (
                  <div className="active-certification-banner">
                    <img 
                      src={getCertificationImage(selectedCertification)} 
                      alt={selectedCertification}
                      className="cert-icon-img"
                    />
                    <span>{selectedCertification} Certified Courses</span>
                  </div>
                )}
              </div>
              
              <div className="courses-grid">
                {filteredCourses.map(course => (
                  <div key={course.id} className="course-card" style={{'--cert-color': getCertificationColor(course.certification)}}>
                    <div className="course-header">
                      <div className="course-certification">
                        <img 
                          src={getCertificationImage(course.certification)} 
                          alt={course.certification}
                          className="cert-icon-img"
                        />
                        <span>{course.certification}</span>
                      </div>
                      <div className="course-category">{course.category}</div>
                    </div>
                    
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-description">{course.description}</p>
                    
                    <div className="course-actions">
                      <button 
                        className="btn primary"
                        onClick={() => handleEnrollClick(course)}
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredCourses.length === 0 && (
                <div className="no-results">
                  <div className="no-results-icon">📚</div>
                  <h3>No courses found</h3>
                  <p>Try adjusting your search criteria or browse all courses.</p>
                  <button 
                    className="btn primary"
                    onClick={() => {
                      setSearchTerm('')
                      setSelectedCategory('All')
                      setSelectedCertification('All')
                    }}
                  >
                    Show All Courses
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {!showSuccess ? (
              <>
                <div className="modal-header">
                  <div>
                    <h2 className="modal-title">Course Registration</h2>
                    <p className="modal-subtitle">
                      Enroll for: <strong>{selectedCourse?.title}</strong>
                    </p>
                  </div>
                  <button className="close-button" onClick={closeModal}>×</button>
                </div>

                <div className="modal-body">
                  <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">First Name *</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Last Name *</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Father / Spouse Name *</label>
                        <input
                          type="text"
                          name="fatherSpouseName"
                          value={formData.fatherSpouseName}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Date of Birth *</label>
                        <input
                          type="date"
                          name="dob"
                          value={formData.dob}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="form-input"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label">Address *</label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="form-textarea"
                        rows="3"
                        required
                      ></textarea>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Caste Category *</label>
                        <div className="caste-options">
                          {casteCategories.map(category => (
                            <label key={category} className="caste-option">
                              <div className="caste-radio">
                                <input
                                  type="radio"
                                  name="caste"
                                  value={category}
                                  checked={formData.caste === category}
                                  onChange={handleInputChange}
                                  required
                                />
                                <div className="caste-circle">{category}</div>
                              </div>
                              <span className="caste-label">{category}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Student Qualification *</label>
                        <select
                          name="qualification"
                          value={formData.qualification}
                          onChange={handleInputChange}
                          className="form-select"
                          required
                        >
                          {qualificationOptions.map(qualification => (
                            <option key={qualification} value={qualification}>{qualification}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label">Additional Information</label>
                      <textarea
                        name="additionalInfo"
                        value={formData.additionalInfo}
                        onChange={handleInputChange}
                        className="form-textarea"
                        rows="3"
                        placeholder="Any specific requirements or questions..."
                      ></textarea>
                    </div>

                    {selectedCourse && (
                      <div className="roles-section">
                        <h3 className="roles-title">Roles and Responsibilities of Student</h3>
                        <div className="roles-content">
                          {selectedCourse.rolesAndResponsibilities.split('\n').map((paragraph, index) => (
                            paragraph.trim() && <p key={index}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="form-actions">
                      <button type="button" className="btn-cancel" onClick={closeModal}>
                        Cancel
                      </button>
                      <button type="submit" className={`btn-submit ${isSubmitting ? 'loading' : ''}`} disabled={isSubmitting}>
                        {isSubmitting ? (
                          <span className="btn-loader"><span className="spinner"></span> Submitting...</span>
                        ) : (
                          'Submit Registration'
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </>
            ) : (
              <div className="success-message">
                <div className="success-icon">✅</div>
                <h2 className="success-title">Registration Successful!</h2>
                <p className="success-text">
                  Thank you for registering for <strong>{selectedCourse?.title}</strong>. 
                  We have received your application and will contact you shortly with further details.
                </p>
                <div className="success-actions">
                  <button className="btn-success" onClick={closeModal}>
                    Continue Browsing
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <section className="benefits-section">
        <div className="container">
          <h2 className="section-title">Why Choose Our Courses?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">👨‍🏫</div>
              <h4>Expert Instructors</h4>
              <p>Learn from experienced professionals with industry expertise</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💻</div>
              <h4>Hands-on Training</h4>
              <p>Practical learning with real-world projects and assignments</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">📜</div>
              <h4>Multiple Certifications</h4>
              <p>Choose from KEONICS, CSMB, or VYSHNAVI certified programs</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🎯</div>
              <h4>Job Placement</h4>
              <p>Career guidance and placement assistance for graduates</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Courses