import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Shield, Clock, Users, Award } from 'lucide-react'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import Stats from '../components/Stats'
import './Home.css'

const Home = () => {
  const services = [
    {
      icon: <Heart size={40} />,
      title: 'Cardiology',
      description: 'Expert heart care with advanced diagnostic and treatment options.',
      color: '#ef4444'
    },
    {
      icon: <Shield size={40} />,
      title: 'Emergency Care',
      description: '24/7 emergency services with rapid response and expert care.',
      color: '#f59e0b'
    },
    {
      icon: <Clock size={40} />,
      title: 'General Medicine',
      description: 'Comprehensive primary care for all your health needs.',
      color: '#10b981'
    },
    {
      icon: <Users size={40} />,
      title: 'Pediatrics',
      description: 'Specialized care for children with compassionate approach.',
      color: '#3b82f6'
    },
    {
      icon: <Award size={40} />,
      title: 'Surgery',
      description: 'Advanced surgical procedures with minimal invasive techniques.',
      color: '#8b5cf6'
    },
    {
      icon: <Heart size={40} />,
      title: 'Mental Health',
      description: 'Comprehensive mental health services and counseling.',
      color: '#ec4899'
    }
  ]

  return (
    <div className="home">
      <Hero />
      
      <section className="section services-preview">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive healthcare services tailored to meet your needs
          </p>
          <div className="services-grid">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/services" className="btn btn-outline">
              View All Services <ArrowRight size={20} style={{ marginLeft: '8px', display: 'inline' }} />
            </Link>
          </div>
        </div>
      </section>

      <Stats />

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Take Care of Your Health?</h2>
            <p>Book an appointment today and experience world-class healthcare</p>
            <Link to="/contact" className="btn btn-primary">
              Book Appointment Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

