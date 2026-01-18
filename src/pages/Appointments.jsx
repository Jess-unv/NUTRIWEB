import React, { useState } from 'react'
import { Plus, Calendar, Clock, User } from 'lucide-react'

const Appointments = () => {
  const [appointments] = useState([
    { id: 1, patient: 'Juan Pérez', date: '2024-01-20', time: '10:00 AM', type: 'Consulta' },
    { id: 2, patient: 'María García', date: '2024-01-20', time: '11:30 AM', type: 'Seguimiento' },
    { id: 3, patient: 'Carlos López', date: '2024-01-21', time: '09:00 AM', type: 'Evaluación' },
  ])

  return (
    <div className="appointments-page">
      <div className="page-header">
        <h1>Gestión de Citas</h1>
        <button className="btn-primary">
          <Plus size={20} />
          Nueva Cita
        </button>
      </div>

      <div className="appointments-grid">
        {appointments.map(appointment => (
          <div key={appointment.id} className="appointment-card">
            <div className="appointment-header">
              <h3>{appointment.patient}</h3>
              <span className="appointment-type">{appointment.type}</span>
            </div>
            <div className="appointment-details">
              <div className="detail-item">
                <Calendar size={16} />
                <span>{appointment.date}</span>
              </div>
              <div className="detail-item">
                <Clock size={16} />
                <span>{appointment.time}</span>
              </div>
            </div>
            <div className="appointment-actions">
              <button className="btn-secondary">Confirmar</button>
              <button className="btn-outline">Reagendar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Appointments