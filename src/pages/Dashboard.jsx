import React from 'react'
import { Users, Calendar, Utensils, TrendingUp, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('nutri_token')
    localStorage.removeItem('nutri_user')
    navigate('/login')
  }

  const stats = [
    { icon: Users, label: 'Pacientes Activos', value: '24', color: 'blue' },
    { icon: Calendar, label: 'Citas Hoy', value: '5', color: 'green' },
    { icon: Utensils, label: 'Dietas Activas', value: '18', color: 'purple' },
    { icon: TrendingUp, label: 'Progreso General', value: '78%', color: 'orange' },
  ]

  return (
    <div className="dashboard">
      {/* Header con botón de logout */}
      <div className="dashboard-header">
        <h1>Dashboard del Nutriólogo</h1>
        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={20} />
          Cerrar Sesión
        </button>
      </div>
      
      <div className="stats-grid">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="stat-icon">
                <Icon size={24} />
              </div>
              <div className="stat-info">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Ejemplo usando imagen de Manzy */}
      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <img 
          src="/assets/manzysaluda.png" 
          alt="Manzy" 
          style={{ width: '150px', height: '150px' }}
        />
        <p style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
          ¡Bienvenido a la plataforma Nutri!
        </p>
      </div>
    </div>
  )
}

export default Dashboard