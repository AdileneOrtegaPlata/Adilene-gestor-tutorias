import { useState } from "react";

function TutoringForm({ onAgregar }) {
  const [formData, setFormData] = useState({
    nombre: "",
    categoria: "academica",
    objetivo: "",
    grupo: "",
    producto: "",
    fecha: "",
    estado: "planeada",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.objetivo || !formData.fecha) {
      alert("Completa los campos obligatorios: Nombre, Objetivo y Fecha");
      return;
    }

    onAgregar(formData);
    setFormData({
      nombre: "",
      categoria: "academica",
      objetivo: "",
      grupo: "",
      producto: "",
      fecha: "",
      estado: "planeada",
    });
  };

  return (
    <section className="form-section">
      <h2>📝 Registrar Nueva Actividad</h2>
      <form onSubmit={handleSubmit} className="tutoring-form">
        <div className="form-group">
          <label>Nombre de la actividad *</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej: Taller de hábitos de estudio"
            required
          />
        </div>

        <div className="form-group">
          <label>Categoría</label>
          <select name="categoria" value={formData.categoria} onChange={handleChange}>
            <option value="academica">Académica</option>
            <option value="personal">Personal</option>
            <option value="profesional">Profesional</option>
            <option value="institucional">Institucional</option>
          </select>
        </div>

        <div className="form-group">
          <label>Objetivo *</label>
          <textarea
            name="objetivo"
            value={formData.objetivo}
            onChange={handleChange}
            placeholder="Propósito formativo de la actividad"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Grupo</label>
            <input
              type="text"
              name="grupo"
              value={formData.grupo}
              onChange={handleChange}
              placeholder="Ej: 3°A"
            />
          </div>

          <div className="form-group">
            <label>Fecha *</label>
            <input
              type="date"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Producto esperado</label>
          <input
            type="text"
            name="producto"
            value={formData.producto}
            onChange={handleChange}
            placeholder="Evidencia a entregar por los estudiantes"
          />
        </div>

        <div className="form-group">
          <label>Estado</label>
          <select name="estado" value={formData.estado} onChange={handleChange}>
            <option value="planeada">📅 Planeada</option>
            <option value="realizada">✅ Realizada</option>
            <option value="en seguimiento">🔄 En seguimiento</option>
          </select>
        </div>

        <button type="submit" className="btn-submit">
          Registrar Actividad
        </button>
      </form>
    </section>
  );
}

export default TutoringForm;