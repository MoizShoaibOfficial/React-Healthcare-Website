import { Link } from 'react-router-dom'
import { ArrowRight, Play, CheckCircle } from 'lucide-react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <CheckCircle size={18} />
              <span>Trusted by 50,000+ Patients</span>
            </div>
            <h1 className="hero-title">
              Your Health is Our
              <span className="highlight"> Priority</span>
            </h1>
            <p className="hero-description">
              Experience world-class healthcare with our team of expert doctors 
              and state-of-the-art facilities. We're committed to providing you 
              with the best medical care.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">
                Book Appointment <ArrowRight size={20} style={{ marginLeft: '8px' }} />
              </Link>
              <button className="btn btn-video">
                <Play size={20} style={{ marginRight: '8px' }} />
                Watch Video
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Expert Doctors</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Happy Patients</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">25+</div>
                <div className="stat-label">Years Experience</div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-wrapper">
              <div className="floating-card card-1">
                <div className="card-icon">❤️</div>
                <div className="card-text">
                  <div className="card-title">Heart Care</div>
                  <div className="card-subtitle">Expert Cardiology</div>
                </div>
              </div>
              <div className="floating-card card-2">
                <div className="card-icon">🩺</div>
                <div className="card-text">
                  <div className="card-title">24/7 Available</div>
                  <div className="card-subtitle">Emergency Care</div>
                </div>
              </div>
              <div className="hero-main-image">
                <div className="image-placeholder">
                  <div className="medical-icon">🏥</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,100 350,0 500,50 C650,100 850,0 1000,50 L1000,120 L0,120 Z" fill="var(--bg-light)"></path>
        </svg>
      </div>
    </section>
  )
}

export default Hero

