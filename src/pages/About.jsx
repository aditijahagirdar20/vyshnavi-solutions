import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./About.css";

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  autoplay: true,
  autoplaySpeed: 5000,
  fade: false,
  cssEase: "cubic-bezier(0.4, 0, 0.2, 1)",
  pauseOnHover: true,
  pauseOnDotsHover: true,
};

export default function About() {
  return (
    <div className="about-page">
      {/* Enhanced Slider Section */}
      <div className="about-slider-section">
        <div className="container">
          <Slider {...sliderSettings}>
            {/* Our Journey Slide */}
            <div className="about-slide journey-slide">
              <div className="slide-content">
                <div className="slide-text">
                  <h2>Our Journey</h2>
                  <p>
                    Our Company came into existence on 10th February 1999. We made a modest beginning 
                    with Kendriya Vidyalaya, Mysore as our first client for Computer Maintenance (AMC) 
                    in 2001, later establishing ourselves as registered AMC vendors for Computers and 
                    peripherals to different Central and State Government Sectors.
                  </p>
                </div>
                <div className="slide-image">
                  <img
                    src="src\images\company.jpg"
                    alt="Our Journey"
                    className="company-image"
                  />
                </div>
              </div>
            </div>
            
            {/* Mission Slide */}
            <div className="about-slide mission-slide">
              <div className="slide-content">
                <div className="slide-text">
                  <h2>Our Mission</h2>
                  <p>
                    "WE PROVIDE SOLUTIONS" - Our company is dedicated to providing our customers 
                    with total computer solutions for Business, industry, and individuals. Customer 
                    satisfaction has always been the guiding force of our company since it was founded.
                  </p>
                </div>
                <div className="slide-animation">
                  {/* Rocket Animation for Mission */}
                  <svg width="160" height="160" viewBox="0 0 160 160">
                    {/* Rocket Body */}
                    <ellipse cx="80" cy="90" rx="15" ry="35" fill="#2563eb">
                      <animate attributeName="cy" values="90;85;90" dur="2s" repeatCount="indefinite" />
                    </ellipse>
                    
                    {/* Rocket Nose */}
                    <path d="M 65 55 Q 80 35 95 55" fill="#1e40af">
                      <animate attributeName="d" values="M 65 55 Q 80 35 95 55;M 65 52 Q 80 30 95 52;M 65 55 Q 80 35 95 55" dur="2s" repeatCount="indefinite" />
                    </path>
                    
                    {/* Rocket Wings */}
                    <path d="M 65 100 L 55 115 L 65 110 Z" fill="#3b82f6">
                      <animate attributeName="fill" values="#3b82f6;#2563eb;#3b82f6" dur="1.5s" repeatCount="indefinite" />
                    </path>
                    <path d="M 95 100 L 105 115 L 95 110 Z" fill="#3b82f6">
                      <animate attributeName="fill" values="#3b82f6;#2563eb;#3b82f6" dur="1.5s" repeatCount="indefinite" />
                    </path>
                    
                    {/* Rocket Window */}
                    <circle cx="80" cy="75" r="6" fill="#60a5fa" opacity="0.8">
                      <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
                    </circle>
                    
                    {/* Fire/Exhaust */}
                    <ellipse cx="80" cy="125" rx="8" ry="15" fill="#f59e42">
                      <animate attributeName="ry" values="15;25;15" dur="0.5s" repeatCount="indefinite" />
                      <animate attributeName="fill" values="#f59e42;#ef4444;#f59e42" dur="0.3s" repeatCount="indefinite" />
                    </ellipse>
                    <ellipse cx="80" cy="130" rx="5" ry="10" fill="#fbbf24">
                      <animate attributeName="ry" values="10;18;10" dur="0.4s" repeatCount="indefinite" />
                    </ellipse>
                    
                    {/* Smoke/Particles */}
                    <circle cx="75" cy="140" r="2" fill="#94a3b8" opacity="0.6">
                      <animate attributeName="cy" values="140;155;140" dur="1.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0;0.6" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="85" cy="145" r="2" fill="#94a3b8" opacity="0.6">
                      <animate attributeName="cy" values="145;160;145" dur="1.8s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0;0.6" dur="1.8s" repeatCount="indefinite" />
                    </circle>
                    
                    {/* Stars around rocket */}
                    <g opacity="0.8">
                      <path d="M 30 40 L 32 44 L 36 44 L 33 47 L 34 51 L 30 49 L 26 51 L 27 47 L 24 44 L 28 44 Z" fill="#fbbf24">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite" />
                      </path>
                      <path d="M 120 30 L 122 34 L 126 34 L 123 37 L 124 41 L 120 39 L 116 41 L 117 37 L 114 34 L 118 34 Z" fill="#fbbf24">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="2.5s" repeatCount="indefinite" />
                      </path>
                      <path d="M 130 70 L 132 74 L 136 74 L 133 77 L 134 81 L 130 79 L 126 81 L 127 77 L 124 74 L 128 74 Z" fill="#fbbf24">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.8s" repeatCount="indefinite" />
                      </path>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Vision Slide */}
            <div className="about-slide vision-slide">
              <div className="slide-content">
                <div className="slide-text">
                  <h2>Our Vision</h2>
                  <p>
                    To create Best Service Relationship that makes life better for everyone, 
                    everywhere - every person, every organization, and every community around 
                    the globe. You're reinventing how you work. How you play. How you live.
                  </p>
                </div>
                <div className="slide-animation">
                  {/* Light Bulb Animation for Vision */}
                  <svg width="160" height="160" viewBox="0 0 160 160">
                    {/* Light bulb outline */}
                    <path d="M 80 30 C 95 30 110 45 110 65 C 110 75 105 85 100 90 L 100 110 L 60 110 L 60 90 C 55 85 50 75 50 65 C 50 45 65 30 80 30 Z" 
                          fill="#fbbf24" opacity="0.9" stroke="#f59e42" strokeWidth="2">
                      <animate attributeName="fill" values="#fbbf24;#fef08a;#fbbf24" dur="2s" repeatCount="indefinite" />
                    </path>
                    
                    {/* Bulb base/screw */}
                    <rect x="65" y="110" width="30" height="8" rx="4" fill="#64748b">
                      <animate attributeName="fill" values="#64748b;#94a3b8;#64748b" dur="2s" repeatCount="indefinite" />
                    </rect>
                    <rect x="65" y="118" width="30" height="6" rx="3" fill="#64748b" />
                    <rect x="65" y="124" width="30" height="6" rx="3" fill="#64748b" />
                    
                    {/* Filament inside bulb */}
                    <path d="M 70 50 Q 80 40 90 50 Q 80 60 70 50" fill="none" stroke="#f97316" strokeWidth="2">
                      <animate attributeName="stroke" values="#f97316;#fbbf24;#f97316" dur="1s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" />
                    </path>
                    <path d="M 70 70 Q 80 60 90 70 Q 80 80 70 70" fill="none" stroke="#f97316" strokeWidth="2">
                      <animate attributeName="stroke" values="#f97316;#fbbf24;#f97316" dur="1s" repeatCount="indefinite" begin="0.3s" />
                      <animate attributeName="opacity" values="0.8;1;0.8" dur="1s" repeatCount="indefinite" begin="0.3s" />
                    </path>
                    
                    {/* Light rays emanating from bulb */}
                    <g opacity="0.8">
                      <line x1="80" y1="15" x2="80" y2="5" stroke="#fef08a" strokeWidth="3">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite" />
                      </line>
                      <line x1="105" y1="25" x2="115" y2="15" stroke="#fef08a" strokeWidth="3">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite" begin="0.2s" />
                      </line>
                      <line x1="55" y1="25" x2="45" y2="15" stroke="#fef08a" strokeWidth="3">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite" begin="0.4s" />
                      </line>
                      <line x1="125" y1="65" x2="135" y2="65" stroke="#fef08a" strokeWidth="3">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite" begin="0.6s" />
                      </line>
                      <line x1="35" y1="65" x2="25" y2="65" stroke="#fef08a" strokeWidth="3">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite" begin="0.8s" />
                      </line>
                      <line x1="105" y1="105" x2="115" y2="115" stroke="#fef08a" strokeWidth="3">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite" begin="1s" />
                      </line>
                      <line x1="55" y1="105" x2="45" y2="115" stroke="#fef08a" strokeWidth="3">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite" begin="1.2s" />
                      </line>
                    </g>
                    
                    {/* Glowing effect around bulb */}
                    <circle cx="80" cy="65" r="35" fill="none" stroke="#fef08a" strokeWidth="1" opacity="0.3">
                      <animate attributeName="r" values="35;45;35" dur="3s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.3;0.6;0.3" dur="3s" repeatCount="indefinite" />
                    </circle>
                    
                    {/* Sparkles around the bulb */}
                    <g>
                      <circle cx="45" cy="40" r="2" fill="#fef08a">
                        <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="115" cy="50" r="2" fill="#fef08a">
                        <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="0.7s" />
                        <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" begin="0.7s" />
                      </circle>
                      <circle cx="125" cy="90" r="2" fill="#fef08a">
                        <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="1.4s" />
                        <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" begin="1.4s" />
                      </circle>
                      <circle cx="40" cy="95" r="2" fill="#fef08a">
                        <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="0.3s" />
                        <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" begin="0.3s" />
                      </circle>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </Slider>
        </div>
      </div>

      {/* Enhanced Video Section */}
      <div className="about-video-section">
        <div className="container">
          <h2>Experience Our Impact</h2>
          <p>
            With expertise in Desktop/Laptop/Networking Solutions, we have well equipped and 
            technically skilled Engineers who are well versed in Windows, Linux, and UnixWare 
            environments. Watch how we transform businesses through comprehensive technical solutions.
          </p>
          <div className="about-video-wrapper">
            <video
              width="800"
              height="450"
              controls
              poster="src/images/company.jpg" // Optional: add a poster image
              style={{ borderRadius: "16px", boxShadow: "0 8px 25px rgba(0,0,0,0.12)" }}
            >
              <source src="src\images\video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>

      {/* Enhanced Achievements */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Milestones</h2>
          <div className="achievements-grid">
            <div className="achievement-item">
              <div className="achievement-number">26+</div>
              <div className="achievement-text">Years of Excellence</div>
            </div>
            <div className="achievement-item">
              <div className="achievement-number">500+</div>
              <div className="achievement-text">Satisfied Clients</div>
            </div>
            <div className="achievement-item">
              <div className="achievement-number">1000+</div>
              <div className="achievement-text">Projects Delivered</div>
            </div>
            <div className="achievement-item">
              <div className="achievement-number">24/7</div>
              <div className="achievement-text">Technical Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Zero Break Down Zone */}
      <section className="zero-breakdown-section">
        <div className="container">
          <div className="zero-breakdown-content">
            <div className="zero-breakdown-text">
              <h2>"ZERO BREAK DOWN ZONE"</h2>
              <p>
                The company's unswerving performance and customer result-oriented services have
                facilitated to establish a wide client base. The prime focus of
                <strong> VYSHNAVI INFO SOLUTIONS</strong> is <strong>"Customer Satisfaction"</strong>. 
                It is the most vital policy of the company to serve its clients, exceeding expectations.
              </p>
              <p>
                Due to our highly esteemed services, we have built long-lasting relationships
                with our clientele. Company's MOTTO is to make <strong>"ZERO BREAK DOWN ZONE"</strong> for
                all clients with utmost care. We have a strong satisfied customer base across Karnataka 
                state, extending technical support to Hassan, Shimoga, Bhadravathi, Chitradurga, 
                Davanagere, Coorg and Bangalore.
              </p>
            </div>
            <div className="zero-breakdown-visual">
              <div className="breakdown-icon">⚡</div>
              <div className="breakdown-stats">
                <div className="breakdown-stat">
                  <span className="stat-number">0</span>
                  <span className="stat-label">Breakdowns</span>
                </div>
                <div className="breakdown-stat">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Uptime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Values */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h4>Excellence</h4>
              <p>We strive for the highest quality in everything we do, maintaining technical competency across all service domains</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h4>Customer First</h4>
              <p>Customer satisfaction is our guiding force, providing service before and after every engagement</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h4>Technical Innovation</h4>
              <p>Expertise in Windows, Linux, UnixWare environments with cutting-edge networking solutions</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🔧</div>
              <h4>Comprehensive Solutions</h4>
              <p>From desktop maintenance to complex networking projects for Government establishments</p>
            </div>
            <div className="value-card">
              <div className="value-icon">📚</div>
              <h4>Training & Support</h4>
              <p>Hands-on training and comprehensive support with experienced instructors and business expertise</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌐</div>
              <h4>Wide Reach</h4>
              <p>Serving clients across Karnataka with dedicated service points and proximity support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}