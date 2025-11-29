import { Users, Award, Heart, Calendar } from 'lucide-react'
import './Stats.css'

const Stats = () => {
  const stats = [
    {
      icon: <Users size={40} />,
      number: '50,000+',
      label: 'Happy Patients',
      color: '#3b82f6'
    },
    {
      icon: <Award size={40} />,
      number: '500+',
      label: 'Expert Doctors',
      color: '#10b981'
    },
    {
      icon: <Heart size={40} />,
      number: '25+',
      label: 'Years Experience',
      color: '#ef4444'
    },
    {
      icon: <Calendar size={40} />,
      number: '100K+',
      label: 'Appointments',
      color: '#f59e0b'
    }
  ]

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats

