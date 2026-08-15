// src/components/DepartmentCard.tsx
import type { Department } from '../types';
import type { CSSProperties } from 'react';

interface DepartmentCardProps {
  department: Department;
  onSelect?: (department: Department) => void;
  onDelete?: (id: number) => void;
  style?: CSSProperties;
}

function DepartmentCard({ department, onSelect, onDelete, style }: DepartmentCardProps) {
  const { id, nombre, encargado, cantidadEmpleados, presupuesto, ubicacion, estado } = department;

  return (
    <div
      onClick={() => onSelect?.(department)}
      style={{
        position: 'relative',
        border: '1px solid #e2e8f0',
        borderRadius: 8,
        padding: 16,
        maxWidth: 360,
        cursor: onSelect ? 'pointer' : 'default',
        boxSizing: 'border-box',
        background: 'white',
        ...style,
      }}
      aria-label={`Departamento ${nombre}`}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onDelete?.(id); }}
        aria-label="Eliminar departamento"
        title="Eliminar departamento"
        style={{
          position: 'absolute',
          top: '-10px',
          right: '-10px',
          zIndex: 1,
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          border: '2px solid white',
          background: '#ef4444',
          color: 'white',
          cursor: 'pointer',
          fontSize: '14px',
          lineHeight: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.25)'
        }}
      >
        ×
      </button>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ margin: 0 }}>{nombre}</h3>
          <p style={{ margin: '6px 0 0', color: '#64748b' }}>{encargado}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ background: estado === 'activo' ? '#dcfce7' : '#fee2e2', padding: '4px 10px', borderRadius: 12, fontSize: 12, textTransform: 'capitalize' }}>{estado}</div>
          <div style={{ marginTop: 8, color: '#64748b', fontSize: 12 }}>{ubicacion}</div>
        </div>
      </div>

      <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13, color: '#1e293b' }}>{cantidadEmpleados} empleados</div>
        <div style={{ fontSize: 13, color: '#1e293b' }}>Presupuesto: ${presupuesto.toLocaleString()}</div>
      </div>
    </div>
  );
}

export default DepartmentCard;
