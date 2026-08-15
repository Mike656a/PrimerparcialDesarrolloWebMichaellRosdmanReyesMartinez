// src/pages/DepartmentsPage.tsx
import { useState, useEffect, useCallback } from 'react';
import type { Department } from '../types';
import { mockDepartments } from '../utils/mockData';
import StatsBadge from '../components/StatsBadge';
import FormField from '../components/FormField';
import DepartmentCard from '../components/DepartmentCard';

type FetchState = 'idle' | 'loading' | 'loaded' | 'error';

function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [fetchState, setFetchState] = useState<FetchState>('idle');

  const [search, setSearch] = useState<string>('');
  const [selectedEstado, setSelectedEstado] = useState<'activo' | 'inactivo' | ''>('');

  const [showForm, setShowForm] = useState<boolean>(false);
  const [nombre, setNombre] = useState<string>('');
  const [encargado, setEncargado] = useState<string>('');
  const [cantidadEmpleados, setCantidadEmpleados] = useState<string>('0');
  const [presupuesto, setPresupuesto] = useState<string>('0');
  const [ubicacion, setUbicacion] = useState<string>('');
  const [estado, setEstado] = useState<'activo' | 'inactivo'>('activo');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFetchState('loading');
    const timer = setTimeout(() => {
      try {
        setDepartments(mockDepartments);
        setFetchState('loaded');
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (err) {
        setFetchState('error');
      }
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const filtered: Department[] = departments.filter(d => {
    const matchesSearch = d.nombre.toLowerCase().includes(search.toLowerCase()) ||
      d.encargado.toLowerCase().includes(search.toLowerCase()) ||
      d.ubicacion.toLowerCase().includes(search.toLowerCase());

    const matchesEstado = !selectedEstado || d.estado === selectedEstado;
    return matchesSearch && matchesEstado;
  });

  const total = departments.length;
  const activos = departments.filter(d => d.estado === 'activo').length;
  const inactivos = departments.filter(d => d.estado === 'inactivo').length;
  const totalEmpleados = departments.reduce((s, d) => s + d.cantidadEmpleados, 0);

  const handleDelete = useCallback((id: number): void => {
    if (!confirm('¿Eliminar este departamento?')) return;
    setDepartments(prev => prev.filter(d => d.id !== id));
  }, []);

  const handleAdd = useCallback((): void => {
    if (!nombre.trim() || !encargado.trim()) return;
    const newDept: Department = {
      id: Date.now(),
      nombre: nombre.trim(),
      encargado: encargado.trim(),
      cantidadEmpleados: Number(cantidadEmpleados) || 0,
      presupuesto: Number(presupuesto) || 0,
      ubicacion: ubicacion.trim(),
      estado,
    };
    setDepartments(prev => [...prev, newDept]);
    setNombre(''); setEncargado(''); setCantidadEmpleados('0'); setPresupuesto('0'); setUbicacion(''); setEstado('activo');
    setShowForm(false);
  }, [nombre, encargado, cantidadEmpleados, presupuesto, ubicacion, estado]);

  const formFieldStyle = {
    padding: '8px 12px', border: '1px solid #cbd5e1',
    borderRadius: '6px', fontSize: '14px', color: '#1e293b', background: 'white', width: '100%',
    boxSizing: 'border-box' as const,
  };
  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, color: '#1e293b' }}>Gestión de Departamentos</h2>
          <p style={{ margin: '4px 0 0', color: '#64748b' }}>{filtered.length} de {departments.length} departamentos</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{ padding: '8px 16px', background: '#1e40af', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }}>
          + Agregar departamento
        </button>
      </div>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <StatsBadge label="Total de departamentos" value={total} color="#2563eb" />
        <StatsBadge label="Departamentos activos" value={activos} color="#16a34a" />
        <StatsBadge label="Departamentos inactivos" value={inactivos} color="#d44444" />
        <StatsBadge label="Total empleados" value={totalEmpleados} color="#64748b" />
      </div>

      {showForm && (
        <div style={{ padding: '16px', marginBottom: '24px', background: 'white', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
          <p style={{ margin: '0 0 12px', fontWeight: 600, color: '#1e293b' }}>Nuevo departamento</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '16px' }}>
            <FormField label="Nombre *">
              <input value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Ej. Tecnología" autoFocus style={formFieldStyle} />
            </FormField>
            <FormField label="Encargado *">
              <input value={encargado} onChange={e => setEncargado(e.target.value)} placeholder="Ej. Juan Pérez" style={formFieldStyle} />
            </FormField>
            <FormField label="Cantidad de empleados *">
              <input type="number" min="0" value={cantidadEmpleados} onChange={e => setCantidadEmpleados(e.target.value)} style={formFieldStyle} />
            </FormField>
            <FormField label="Presupuesto">
              <input type="number" min="0" value={presupuesto} onChange={e => setPresupuesto(e.target.value)} style={formFieldStyle} />
            </FormField>
            <FormField label="Ubicación">
              <input value={ubicacion} onChange={e => setUbicacion(e.target.value)} style={formFieldStyle} />
            </FormField>
            <FormField label="Estado">
              <select value={estado} onChange={e => setEstado(e.target.value as 'activo' | 'inactivo')} style={formFieldStyle}>
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </FormField>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={handleAdd} style={{ padding: '8px 16px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Guardar</button>
            <button onClick={() => setShowForm(false)} style={{ padding: '8px 16px', background: '#e2e8f0', color: '#475569', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancelar</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: '24px', padding: '16px', background: 'white', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
        <FormField label="Buscar" style={{ flex: '1', minWidth: '220px' }}>
          <input type="text" placeholder="Buscar por nombre, encargado o ubicación..." value={search} onChange={e => setSearch(e.target.value)} style={{ padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '14px', color: '#1e293b', background: 'white' }} />
        </FormField>

        <FormField label="Estado" style={{ minWidth: '160px' }}>
          <select value={selectedEstado} onChange={e => setSelectedEstado(e.target.value as never)} style={{ padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '14px', color: '#1e293b', background: 'white' }}>
            <option value="">Todos</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </FormField>

        {(search || selectedEstado) && (
          <button onClick={() => { setSearch(''); setSelectedEstado(''); }} style={{ padding: '8px 12px', background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }}>Limpiar filtros</button>
        )}
      </div>

      {fetchState === 'loading' && (
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}><p>Cargando departamentos...</p></div>
      )}

      {fetchState === 'loaded' && filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}><p>No se encontraron departamentos con los filtros aplicados.</p></div>
      )}

      {fetchState === 'loaded' && filtered.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {filtered.map((d) => (
            <DepartmentCard key={d.id} department={d} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {fetchState === 'error' && (
        <div style={{ textAlign: 'center', padding: '48px', color: '#dc2626' }}><p>Error cargando departamentos.</p></div>
      )}
    </div>
  );
}

export default DepartmentsPage;


