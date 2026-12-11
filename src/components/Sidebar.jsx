import './sidebar.css';

const menuSections = [
  {
    titulo: 'PRINCIPAL',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2-fill' },
      { id: 'rutinas', label: 'Rutinas', icon: 'bi-clipboard2-pulse' },
      { id: 'ejercicios', label: 'Ejercicios', icon: 'bi-activity' },
      { id: 'entrenamientos', label: 'Entrenamientos', icon: 'bi-stopwatch' },
    ],
  },
  {
    titulo: 'RECURSOS',
    items: [
      { id: 'equipos', label: 'Equipos', icon: 'bi-tools', badge: 75 },
      { id: 'mantenimiento', label: 'Mantenimiento', icon: 'bi-wrench-adjustable-circle-fill', badge: 4 },
      { id: 'espacios', label: 'Espacios', icon: 'bi-geo-alt-fill' },
      { id: 'inventario', label: 'Inventario', icon: 'bi-box-seam' },
    ],
  },
  {
    titulo: 'PERSONAS',
    items: [
      { id: 'usuarios', label: 'Usuarios', icon: 'bi-people-fill', badge: 320 },
      { id: 'control-ingreso', label: 'Control de ingreso', icon: 'bi-fingerprint' },
      { id: 'valoracion-fisica', label: 'Valoración física', icon: 'bi-heart-pulse-fill' },
    ],
  },
  {
    titulo: 'SISTEMA',
    items: [
      { id: 'informacion', label: 'Información', icon: 'bi-info-circle-fill' },
    ],
  },
];


export default function Sidebar() {
  const activeItem = 'equipos'; // En el Paso 5 lo volveremos dinámico

  return (
    <aside className="app-sidebar">
      {/* ZONA 1: Encabezado / Marca */}
      <div className="sidebar-brand">
        <div className="sidebar-logo">S</div>
        <div>
          <div className="sidebar-title">SENA Gym</div>
          <div className="sidebar-subtitle">GESTIÓN INTERNA</div>
        </div>
      </div>

      {/* ZONA 2: Navegación con scroll */}
      <nav className="sidebar-nav">
        {menuSections.map((section) => (
          <div key={section.titulo} className="sidebar-section">
            <div className="sidebar-section-title">{section.titulo}</div>

            {section.items.map((item) => {
              const isActive = item.id === activeItem;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`sidebar-item ${isActive ? 'active' : ''}`}
                >
                  <i className={`bi ${item.icon} sidebar-item-icon`} />
                  <span className="sidebar-item-label">{item.label}</span>

                  {item.badge !== undefined && (
                    <span className="sidebar-badge">{item.badge}</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* ZONA 3: Pie de usuario */}
      <div className="sidebar-footer">
        <div className="sidebar-avatar">JS</div>
        <div>
          <div className="sidebar-user-name">Juan Salgado</div>
          <div className="sidebar-user-role">Administrador · SENA</div>
        </div>
      </div>
    </aside>
  );
}
