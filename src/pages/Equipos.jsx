import { useMemo, useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import EquipoModal from '../components/equipos/EquiposModal';
import { EQUIPOS_INICIALES } from '../data/equiposMock';

const getTipoBadgeClass = (tipo) => {
  switch (tipo) {
    case 'Cardio':
      return 'badge-status blue';
    case 'Fuerza':
      return 'badge-status orange';
    case 'Accesorios':
      return 'badge-status purple';
    default:
      return 'badge-status';
  }
};

const getEstadoBadgeClass = (estado) => {
  switch (estado) {
    case 'Operativo':
      return 'badge-status green';
    case 'En mantenimiento':
      return 'badge-status orange';
    case 'Fuera de servicio':
    case 'Baja':
      return 'badge-status red';
    default:
      return 'badge-status';
  }
};

export default function Equipos() {
  const [equipos, setEquipos] = useState(EQUIPOS_INICIALES);
  const [search, setSearch] = useState('');
  const [tipoFilter, setTipoFilter] = useState('');
  const [estadoFilter, setEstadoFilter] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [equipoEditar, setEquipoEditar] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, icon = 'bi-info-circle-fill') => {
    setToast({ message, icon });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const equiposFiltrados = useMemo(() => {
    const q = search.trim().toLowerCase();

    return equipos.filter((eq) => {
      const matchesQ =
        !q ||
        eq.nombre.toLowerCase().includes(q) ||
        eq.marca.toLowerCase().includes(q) ||
        eq.modelo.toLowerCase().includes(q) ||
        eq.id.toLowerCase().includes(q);

      const matchesTipo = !tipoFilter || eq.tipo === tipoFilter;
      const matchesEstado = !estadoFilter || eq.estado === estadoFilter;

      return matchesQ && matchesTipo && matchesEstado;
    });
  }, [equipos, search, tipoFilter, estadoFilter]);

  const handleOpenNuevo = () => {
    setEquipoEditar(null);
    setIsModalOpen(true);
  };

  const handleOpenEditar = (equipo) => {
    setEquipoEditar(equipo);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEquipoEditar(null);
  };

  const handleSaveEquipo = (formData) => {
    const hoy = new Date().toLocaleDateString('es-CO');

    if (equipoEditar) {
      setEquipos((prev) =>
        prev.map((item) =>
          item.id === equipoEditar.id
            ? { ...item, ...formData, ultimaRevision: hoy }
            : item
        )
      );
      showToast('Equipo actualizado correctamente', 'bi-check-circle-fill');
    } else {
      const nuevoNumero = String(equipos.length + 1).padStart(3, '0');
      const nuevoEquipo = {
        id: `#EQ-${nuevoNumero}`,
        ...formData,
        ultimaRevision: hoy,
      };
      setEquipos((prev) => [nuevoEquipo, ...prev]);
      showToast('Equipo guardado correctamente', 'bi-check-circle-fill');
    }

    handleCloseModal();
  };

  return (
    <MainLayout>
      <div className="page-header">
        <div className="page-header-content">
          <h1 id="page-title">Equipos</h1>
          <p id="page-subtitle">Inventario y estado de la maquinaria del gimnasio</p>
        </div>
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn-app outline"
            onClick={() => showToast('Generando reporte...')}
          >
            <i className="bi bi-file-earmark-pdf"></i> Reporte
          </button>
          <button
            type="button"
            className="btn-app primary"
            onClick={handleOpenNuevo}
          >
            <i className="bi bi-plus-lg"></i> Nuevo equipo
          </button>
        </div>
      </div>

      <div className="page-content">
        {/* KPIs del módulo */}
        <div className="row g-3 mb-4">
          <div className="col-sm-6 col-lg-3 fade-in-up">
            <div className="stat-card">
              <div className="stat-card-icon green">
                <i className="bi bi-tools"></i>
              </div>
              <div className="stat-card-body">
                <p className="stat-card-value">75</p>
                <p className="stat-card-label">Equipos totales</p>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3 fade-in-up">
            <div className="stat-card">
              <div className="stat-card-icon blue">
                <i className="bi bi-check-circle"></i>
              </div>
              <div className="stat-card-body">
                <p className="stat-card-value">68</p>
                <p className="stat-card-label">Operativos</p>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3 fade-in-up">
            <div className="stat-card">
              <div className="stat-card-icon orange">
                <i className="bi bi-wrench"></i>
              </div>
              <div className="stat-card-body">
                <p className="stat-card-value">4</p>
                <p className="stat-card-label">En mantenimiento</p>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3 fade-in-up">
            <div className="stat-card">
              <div className="stat-card-icon red">
                <i className="bi bi-x-circle"></i>
              </div>
              <div className="stat-card-body">
                <p className="stat-card-value">3</p>
                <p className="stat-card-label">Fuera de servicio</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabla de equipos */}
        <div className="card-app">
          <div className="card-app-header">
            <h3>
              <i className="bi bi-list-ul"></i> Listado de equipos
            </h3>
            <div className="table-toolbar" style={{ margin: 0 }}>
              <div className="filters">
                <input
                  type="search"
                  className="filter-input"
                  id="filter-search"
                  placeholder="Buscar por nombre..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                <select
                  className="filter-select"
                  id="filter-type"
                  value={tipoFilter}
                  onChange={(e) => setTipoFilter(e.target.value)}
                >
                  <option value="">Todos los tipos</option>
                  <option value="Cardio">Cardio</option>
                  <option value="Fuerza">Fuerza</option>
                  <option value="Funcional">Funcional</option>
                  <option value="Accesorios">Accesorios</option>
                </select>

                <select
                  className="filter-select"
                  id="filter-status"
                  value={estadoFilter}
                  onChange={(e) => setEstadoFilter(e.target.value)}
                >
                  <option value="">Todos los estados</option>
                  <option value="Operativo">Operativo</option>
                  <option value="En mantenimiento">En mantenimiento</option>
                  <option value="Fuera de servicio">Fuera de servicio</option>
                </select>
              </div>
            </div>
          </div>

          <div className="card-app-body no-padding">
            <div className="table-responsive">
              <table className="table-app" id="tbl-equipos">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Tipo</th>
                    <th>Marca</th>
                    <th>Modelo</th>
                    <th>Estado</th>
                    <th>Ubicación</th>
                    <th>Última revisión</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {equiposFiltrados.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="text-center py-4">
                        No se encontraron equipos con los filtros seleccionados.
                      </td>
                    </tr>
                  ) : (
                    equiposFiltrados.map((eq) => (
                      <tr key={eq.id}>
                        <td>{eq.id}</td>
                        <td className="cell-strong">{eq.nombre}</td>
                        <td>
                          <span className={getTipoBadgeClass(eq.tipo)}>{eq.tipo}</span>
                        </td>
                        <td>{eq.marca}</td>
                        <td>{eq.modelo}</td>
                        <td>
                          <span className={getEstadoBadgeClass(eq.estado)}>
                            <i className="bi bi-circle-fill"></i> {eq.estado}
                          </span>
                        </td>
                        <td>{eq.ubicacion}</td>
                        <td>{eq.ultimaRevision}</td>
                        <td>
                          <button
                            type="button"
                            className="icon-btn"
                            title="Ver detalle"
                            onClick={() => showToast(`Detalle de ${eq.nombre}`)}
                          >
                            <i className="bi bi-eye"></i>
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            title="Editar"
                            onClick={() => handleOpenEditar(eq)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="pagination-app">
              <div>
                Mostrando <strong>1–{equiposFiltrados.length}</strong> de{' '}
                <strong>75</strong> equipos
              </div>
              <div className="page-numbers">
                <button type="button" disabled>
                  <i className="bi bi-chevron-left"></i>
                </button>
                <button type="button" className="active">
                  1
                </button>
                <button type="button">2</button>
                <button type="button">3</button>
                <button type="button">4</button>
                <button type="button">...</button>
                <button type="button">11</button>
                <button type="button">
                  <i className="bi bi-chevron-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EquipoModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveEquipo}
        equipoEditar={equipoEditar}
      />

      {toast && (
        <div
          className="toast-container position-fixed bottom-0 end-0 p-3"
          style={{ zIndex: 1080 }}
        >
          <div className="toast show align-items-center">
            <div className="d-flex p-2">
              <div className="toast-body d-flex align-items-center gap-2">
                <i className={`bi ${toast.icon}`}></i>
                <span>{toast.message}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}