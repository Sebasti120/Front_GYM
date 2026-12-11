import { useEffect, useState } from 'react';

const FORM_VACIO = {
  nombre: '',
  tipo: '',
  marca: '',
  modelo: '',
  estado: '',
  ubicacion: '',
  fechaAdquisicion: '',
  observaciones: '',
};

export default function EquipoModal({ isOpen, onClose, onSave, equipoEditar }) {
  const [formData, setFormData] = useState(FORM_VACIO);

  useEffect(() => {
    if (equipoEditar) {
      setFormData({
        nombre: equipoEditar.nombre || '',
        tipo: equipoEditar.tipo || '',
        marca: equipoEditar.marca || '',
        modelo: equipoEditar.modelo || '',
        estado: equipoEditar.estado || '',
        ubicacion: equipoEditar.ubicacion || '',
        fechaAdquisicion: equipoEditar.fechaAdquisicion || '',
        observaciones: equipoEditar.observaciones || '',
      });
    } else {
      setFormData(FORM_VACIO);
    }
  }, [equipoEditar, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content" style={{ borderRadius: '14px', border: 'none' }}>
          <div className="modal-header" style={{ borderBottom: '1px solid var(--gray-300)' }}>
            <h5 className="modal-title" style={{ fontWeight: 700 }}>
              <i
                className="bi bi-tools me-2"
                style={{ color: 'var(--sena-green-dark)' }}
              ></i>
              <span>{equipoEditar ? 'Editar equipo' : 'Nuevo equipo'}</span>
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Cerrar"
            ></button>
          </div>

          <div className="modal-body">
            <form id="form-equipo" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>
                    Nombre<span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control-app"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    placeholder="Ej: Caminadora Pro X1"
                  />
                </div>

                <div className="form-group">
                  <label>
                    Tipo<span className="required">*</span>
                  </label>
                  <select
                    className="form-control-app"
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Seleccionar...</option>
                    <option value="Cardio">Cardio</option>
                    <option value="Fuerza">Fuerza</option>
                    <option value="Funcional">Funcional</option>
                    <option value="Accesorios">Accesorios</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    Marca<span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control-app"
                    name="marca"
                    value={formData.marca}
                    onChange={handleChange}
                    required
                    placeholder="Ej: ProForm"
                  />
                </div>

                <div className="form-group">
                  <label>
                    Modelo<span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control-app"
                    name="modelo"
                    value={formData.modelo}
                    onChange={handleChange}
                    required
                    placeholder="Ej: Performance X1"
                  />
                </div>

                <div className="form-group">
                  <label>
                    Estado<span className="required">*</span>
                  </label>
                  <select
                    className="form-control-app"
                    name="estado"
                    value={formData.estado}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Seleccionar...</option>
                    <option value="Operativo">Operativo</option>
                    <option value="En mantenimiento">En mantenimiento</option>
                    <option value="Fuera de servicio">Fuera de servicio</option>
                    <option value="Baja">Baja</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    Ubicación<span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control-app"
                    name="ubicacion"
                    value={formData.ubicacion}
                    onChange={handleChange}
                    required
                    placeholder="Ej: Sala cardio - Zona A"
                  />
                </div>

                <div className="form-group">
                  <label>Fecha de adquisición</label>
                  <input
                    type="date"
                    className="form-control-app"
                    name="fechaAdquisicion"
                    value={formData.fechaAdquisicion}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group mt-3">
                <label>Observaciones</label>
                <textarea
                  className="form-control-app"
                  name="observaciones"
                  rows="3"
                  value={formData.observaciones}
                  onChange={handleChange}
                  placeholder="Notas sobre el equipo, mantenimiento, etc..."
                ></textarea>
              </div>
            </form>
          </div>

          <div className="modal-footer" style={{ borderTop: '1px solid var(--gray-300)' }}>
            <button type="button" className="btn-app outline" onClick={onClose}>
              Cancelar
            </button>
            <button
              type="submit"
              form="form-equipo"
              className="btn-app primary"
            >
              <i className="bi bi-check2"></i> Guardar equipo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}