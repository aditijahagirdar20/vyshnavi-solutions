import { useState } from 'react'
import './Gallery.css'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentSlides, setCurrentSlides] = useState({
    company: 0,
    learning: 0,
    certification: 0
  })

  const galleryImages = {
    company: [
      {
        id: 1,
        src: "src/images/company-pic-3.jpg",
        // alt: "Excellence Through Innovation",
        quote: "Excellence Through Innovation"
      },
      {
        id: 2,
        src: "src/images/company.jpg",
        // alt: "Modern Classroom",
      },
      {
        id: 3,
        src: "src/images/company-pic-1.png",
        // alt: "Computer Laboratory",
      },
      // {
      //   id: 4,
      //   src: "src/images/company-pic-2.jpg",
      //   // alt: "Workshop Area",
      //   title: "Technical Workshop Zone",
      //   description: "Practical training in real-world scenarios"
      // }
    ],
    learning: [
      {
        id: 7,
        src: "src/images/classroom2.jpg",
        // alt: "Learning Never Stops Here",
        quote: "Learning Never Stops Here"
      },
      {
        id: 8,
        src: "src/images/classroom1 (1).jpeg "
        // alt: "Student Projects",
      },
      {
        id: 9,
        src: "src/images/classroom3.jpg"
        // alt: "Workshop Learning",
      },
      {
        id: 10,
        src: "src/images/classroom4.jpg"
        // alt: "Practical Training",
     
      }
    ],
    certification: [
      {
        id: 11,
        src: "src/images/certifcate-1.jpg",
        // alt: "Success Starts With Dedication",
        quote: "Success Starts With Dedication"
      },
      {
        id: 12,
        src: "src/images/certifcate-3.jpg"
        // alt: "Graduation Day",
      },
      {
        id: 13,
        src: "src/images/certificate-2.jpg"
        // alt: "Industry Partnership",
      },
      {
        id: 14,
        src: "src/images/certificate-4.jpg"
        // alt: "Certification Process",
      }
    ]
  }

  const allImages = [...galleryImages.company, ...galleryImages.learning, ...galleryImages.certification]

  const nextSlide = (section) => {
    setCurrentSlides(prev => ({
      ...prev,
      [section]: (prev[section] + 1) % galleryImages[section].length
    }))
  }

  const prevSlide = (section) => {
    setCurrentSlides(prev => ({
      ...prev,
      [section]: prev[section] === 0 ? galleryImages[section].length - 1 : prev[section] - 1
    }))
  }

  const openLightbox = (image) => {
    setSelectedImage(image)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    const currentIndex = allImages.findIndex(img => img.id === selectedImage.id)
    const nextIndex = (currentIndex + 1) % allImages.length
    setSelectedImage(allImages[nextIndex])
  }

  const prevImage = () => {
    const currentIndex = allImages.findIndex(img => img.id === selectedImage.id)
    const prevIndex = currentIndex === 0 ? allImages.length - 1 : currentIndex - 1
    setSelectedImage(allImages[prevIndex])
  }

  const renderSlider = (sectionName, images) => (
    <div className="slider-container">
      <div className="slider-wrapper">
        <button 
          className="slider-btn prev-btn" 
          onClick={() => prevSlide(sectionName)}
        >
          ‹
        </button>
        
        <div className="slider-content">
          <div 
            className="slider-track"
            style={{ transform: `translateX(-${currentSlides[sectionName] * 100}%)` }}
          >
            {images.map((image, index) => (
              <div key={image.id} className="slide">
                <div className="slide-image" onClick={() => openLightbox(image)}>
                  <img 
                    src={image.src} 
                    alt=""
                    onError={(e) => {
                      e.currentTarget.src = `https://via.placeholder.com/800x500/6B7280/FFFFFF?text=${encodeURIComponent(image.title || '')}`
                    }}
                  />
                  {/* Only show overlay on first slide (index 0) */}
                  {index === 0 && image.quote && (
                    <div className="slide-overlay">
                      <div className="slide-info">
                        <h3>"{image.quote}"</h3>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <button 
          className="slider-btn next-btn" 
          onClick={() => nextSlide(sectionName)}
        >
          ›
        </button>
      </div>
      
      <div className="slider-dots">
        {images.map((_, index) => (
          <button
            key={index}
            className={`dot ${currentSlides[sectionName] === index ? 'active' : ''}`}
            onClick={() => setCurrentSlides(prev => ({ ...prev, [sectionName]: index }))}
          />
        ))}
      </div>
    </div>
  )

  return (
    <div className="gallery">
      {/* Hero Section */}
      <section className="gallery-hero hero-animated hero-network">
        <div className="hero-split-container">
          <div className="hero-image">
            <img src="src/images/gallery.gif" alt="Gallery" />
          </div>
          <div className="hero-content">
            <h1>Gallery</h1>
            <p>Explore our facilities, services, and achievements</p>
          </div>
        </div>
      </section>

      {/* Company Slider Section */}
      <section className="slider-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Institute</h2>
            <p>Professional infrastructure and modern facilities</p>
          </div>
          {renderSlider('company', galleryImages.company)}
        </div>
      </section>

      {/* Learning Process Slider Section */}
      <section className="slider-section learning-section">
        <div className="container">
          <div className="section-header">
            <h2>Learning Experience</h2>
            <p>From admission to mastery - your educational journey</p>
          </div>
          {renderSlider('learning', galleryImages.learning)}
        </div>
      </section>

      {/* Certification Slider Section */}
      <section className="slider-section certification-section">
        <div className="container">
          <div className="section-header">
            <h2>Success & Certification</h2>
            <p>Celebrating achievements and professional recognition</p>
          </div>
          {renderSlider('certification', galleryImages.certification)}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>
              ×
            </button>
            <button className="lightbox-prev" onClick={prevImage}>
              ‹
            </button>
            <button className="lightbox-next" onClick={nextImage}>
              ›
            </button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <div className="lightbox-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery