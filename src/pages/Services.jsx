import { Heart, Shield, Clock, Users, Award, Brain, Eye, Bone, Baby, Microscope } from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import './Services.css'

const Services = () => {
  const allServices = [
    {
      icon: <Heart size={40} />,
      title: 'Cardiology',
      description: 'Comprehensive heart care with advanced diagnostic tools, cardiac rehabilitation, and preventive cardiology services.',
      color: '#ef4444'
    },
    {
      icon: <Shield size={40} />,
      title: 'Emergency Care',
      description: '24/7 emergency services with rapid response teams, trauma care, and critical care specialists.',
      color: '#f59e0b'
    },
    {
      icon: <Clock size={40} />,
      title: 'General Medicine',
      description: 'Primary care services including routine checkups, preventive care, and management of chronic conditions.',
      color: '#10b981'
    },
    {
      icon: <Users size={40} />,
      title: 'Pediatrics',
      description: 'Specialized care for infants, children, and adolescents with child-friendly facilities and expert pediatricians.',
      color: '#3b82f6'
    },
    {
      icon: <Award size={40} />,
      title: 'Surgery',
      description: 'Advanced surgical procedures including minimally invasive surgery, robotic surgery, and post-operative care.',
      color: '#8b5cf6'
    },
    {
      icon: <Brain size={40} />,
      title: 'Neurology',
      description: 'Expert diagnosis and treatment of neurological disorders, stroke care, and brain health services.',
      color: '#ec4899'
    },
    {
      icon: <Eye size={40} />,
      title: 'Ophthalmology',
      description: 'Complete eye care services including vision correction, cataract surgery, and retinal treatments.',
      color: '#06b6d4'
    },
    {
      icon: <Bone size={40} />,
      title: 'Orthopedics',
      description: 'Bone and joint care including sports medicine, joint replacement, and rehabilitation services.',
      color: '#84cc16'
    },
    {
      icon: <Baby size={40} />,
      title: 'Gynecology',
      description: 'Women\'s health services including obstetrics, gynecological care, and reproductive health.',
      color: '#f97316'
    },
    {
      icon: <Microscope size={40} />,
      title: 'Laboratory Services',
      description: 'State-of-the-art diagnostic laboratory with comprehensive testing and quick results.',
      color: '#6366f1'
    }
  ]

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <h1 className="page-title">Our Services</h1>
          <p className="page-subtitle">
            Comprehensive healthcare solutions for all your medical needs
          </p>
        </div>
      </section>

      <section className="section services-content">
        <div className="container">
          <div className="services-grid-full">
            {allServices.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section-services">
        <div className="container">
          <div className="cta-content">
            <h2>Need Help Choosing a Service?</h2>
            <p>Our team is here to guide you to the right care</p>
            <a href="/contact" className="btn btn-primary">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services

