import { Target, Users, Award, Heart } from 'lucide-react'
import './About.css'

const About = () => {
  const values = [
    {
      icon: <Heart size={40} />,
      title: 'Compassion',
      description: 'We care deeply about every patient and their wellbeing.'
    },
    {
      icon: <Target size={40} />,
      title: 'Excellence',
      description: 'We strive for the highest standards in everything we do.'
    },
    {
      icon: <Users size={40} />,
      title: 'Teamwork',
      description: 'Collaboration ensures the best outcomes for our patients.'
    },
    {
      icon: <Award size={40} />,
      title: 'Innovation',
      description: 'We embrace cutting-edge technology and medical advances.'
    }
  ]

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1 className="page-title">About MediCare</h1>
          <p className="page-subtitle">
            Leading healthcare provider committed to excellence
          </p>
        </div>
      </section>

      <section className="section about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Our Mission</h2>
              <p>
                At MediCare, we are dedicated to providing exceptional healthcare 
                services that prioritize patient well-being above all else. Our mission 
                is to make quality healthcare accessible, affordable, and compassionate 
                for everyone in our community.
              </p>
              <p>
                With over 25 years of experience, we have built a reputation for 
                excellence in medical care, combining state-of-the-art technology with 
                a human touch that makes all the difference.
              </p>
              <h3>Why Choose Us?</h3>
              <ul className="features-list">
                <li>✓ Board-certified physicians and specialists</li>
                <li>✓ Advanced medical technology and equipment</li>
                <li>✓ Patient-centered approach to care</li>
                <li>✓ 24/7 emergency services</li>
                <li>✓ Comprehensive health insurance acceptance</li>
                <li>✓ Convenient online appointment booking</li>
              </ul>
            </div>
            <div className="about-image">
              <div className="image-placeholder-about">
                <div className="medical-icon-large">🏥</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

