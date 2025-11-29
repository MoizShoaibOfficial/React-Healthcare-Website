import { Mail, Phone, Award } from 'lucide-react'
import './Doctors.css'

const Doctors = () => {
  const doctors = [
    {
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      experience: '15 years',
      image: '👩‍⚕️',
      email: 'sarah.johnson@medicare.com',
      phone: '+1 (555) 123-4567',
      description: 'Expert in heart disease prevention and treatment'
    },
    {
      name: 'Dr. Michael Chen',
      specialty: 'Neurologist',
      experience: '12 years',
      image: '👨‍⚕️',
      email: 'michael.chen@medicare.com',
      phone: '+1 (555) 234-5678',
      description: 'Specialized in neurological disorders and stroke care'
    },
    {
      name: 'Dr. Emily Rodriguez',
      specialty: 'Pediatrician',
      experience: '10 years',
      image: '👩‍⚕️',
      email: 'emily.rodriguez@medicare.com',
      phone: '+1 (555) 345-6789',
      description: 'Dedicated to children\'s health and wellbeing'
    },
    {
      name: 'Dr. James Wilson',
      specialty: 'Orthopedic Surgeon',
      experience: '18 years',
      image: '👨‍⚕️',
      email: 'james.wilson@medicare.com',
      phone: '+1 (555) 456-7890',
      description: 'Expert in joint replacement and sports medicine'
    },
    {
      name: 'Dr. Lisa Anderson',
      specialty: 'Gynecologist',
      experience: '14 years',
      image: '👩‍⚕️',
      email: 'lisa.anderson@medicare.com',
      phone: '+1 (555) 567-8901',
      description: 'Comprehensive women\'s health care specialist'
    },
    {
      name: 'Dr. Robert Taylor',
      specialty: 'Emergency Medicine',
      experience: '11 years',
      image: '👨‍⚕️',
      email: 'robert.taylor@medicare.com',
      phone: '+1 (555) 678-9012',
      description: '24/7 emergency care and trauma specialist'
    }
  ]

  return (
    <div className="doctors-page">
      <section className="doctors-hero">
        <div className="container">
          <h1 className="page-title">Our Expert Doctors</h1>
          <p className="page-subtitle">
            Meet our team of experienced and compassionate healthcare professionals
          </p>
        </div>
      </section>

      <section className="section doctors-content">
        <div className="container">
          <div className="doctors-grid">
            {doctors.map((doctor, index) => (
              <div key={index} className="doctor-card">
                <div className="doctor-image">
                  <div className="doctor-avatar">{doctor.image}</div>
                  <div className="doctor-badge">
                    <Award size={20} />
                  </div>
                </div>
                <div className="doctor-info">
                  <h3 className="doctor-name">{doctor.name}</h3>
                  <p className="doctor-specialty">{doctor.specialty}</p>
                  <p className="doctor-experience">{doctor.experience} of experience</p>
                  <p className="doctor-description">{doctor.description}</p>
                  <div className="doctor-contact">
                    <a href={`mailto:${doctor.email}`} className="contact-link">
                      <Mail size={18} />
                      <span>Email</span>
                    </a>
                    <a href={`tel:${doctor.phone}`} className="contact-link">
                      <Phone size={18} />
                      <span>Call</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Doctors

