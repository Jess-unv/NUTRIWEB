import React, { useState } from 'react'
import { Search, Plus, MoreVertical } from 'lucide-react'

const Patients = () => {
  const [patients] = useState([
    { id: 1, name: 'Juan Pérez', email: 'juan@email.com', progress: 85, lastVisit: '2024-01-15' },
    { id: 2, name: 'María García', email: 'maria@email.com', progress: 92, lastVisit: '2024-01-14' },
    { id: 3, name: 'Carlos López', email: 'carlos@email.com', progress: 45, lastVisit: '2024-01-10' },
    { id: 4, name: 'Ana Rodríguez', email: 'ana@email.com', progress: 67, lastVisit: '2024-01-12' },
  ])

  return (
    <div className="patients-page">
      <div className="page-header">
        <h1>Gestión de Pacientes</h1>
        <button className="btn-primary">
          <Plus size={20} />
          Nuevo Paciente
        </button>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <Search size={20} />
        <input type="text" placeholder="Buscar pacientes..." />
      </div>

      {/* Patients Table */}
      <div className="table-container">
        <table className="patients-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Progreso</th>
              <th>Última Visita</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {patients.map(patient => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.email}</td>
                <td>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${patient.progress}%` }}
                    ></div>
                    <span>{patient.progress}%</span>
                  </div>
                </td>
                <td>{patient.lastVisit}</td>
                <td>
                  <button className="btn-icon">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Patients