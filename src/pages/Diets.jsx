import React, { useState } from 'react'
import { Plus, Search, Edit, Trash2 } from 'lucide-react'

const Diets = () => {
  const [diets] = useState([
    { id: 1, name: 'Dieta Keto', patient: 'Juan Pérez', calories: 1800, status: 'Activa' },
    { id: 2, name: 'Dieta Mediterránea', patient: 'María García', calories: 2000, status: 'Activa' },
    { id: 3, name: 'Dieta Hipocalórica', patient: 'Carlos López', calories: 1500, status: 'Inactiva' },
  ])

  return (
    <div className="diets-page">
      <div className="page-header">
        <h1>Gestión de Dietas</h1>
        <button className="btn-primary">
          <Plus size={20} />
          Nueva Dieta
        </button>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <Search size={20} />
        <input type="text" placeholder="Buscar dietas..." />
      </div>

      {/* Diets Grid */}
      <div className="diets-grid">
        {diets.map(diet => (
          <div key={diet.id} className="diet-card">
            <div className="diet-header">
              <h3>{diet.name}</h3>
              <span className={`status ${diet.status.toLowerCase()}`}>
                {diet.status}
              </span>
            </div>
            <div className="diet-info">
              <p><strong>Paciente:</strong> {diet.patient}</p>
              <p><strong>Calorías:</strong> {diet.calories} kcal</p>
            </div>
            <div className="diet-actions">
              <button className="btn-icon" title="Editar dieta">
                <Edit size={16} />
              </button>
              <button className="btn-icon" title="Eliminar dieta">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Diets