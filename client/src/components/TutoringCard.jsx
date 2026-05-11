import CategoryBadge from "./CategoryBadge";

function TutoringCard({ actividad, onEliminar, onActualizarEstado }) {
  const estados = {
    planeada: "📅 Planeada",
    realizada: "✅ Realizada",
    "en seguimiento": "🔄 En seguimiento",
  };

  const handleEstadoChange = (e) => {
    onActualizarEstado(actividad.id, e.target.value);
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>{actividad.nombre}</h3>
        <CategoryBadge categoria={actividad.categoria} />
      </div>

      <div className="card-body">
        <p>
          <strong>Objetivo:</strong> {actividad.objetivo}
        </p>
        <p>
          <strong>Grupo:</strong> {actividad.grupo || "No especificado"}
        </p>
        <p>
          <strong>Producto esperado:</strong> {actividad.producto || "No definido"}
        </p>
        <p>
          <strong>Fecha:</strong> {new Date(actividad.fecha).toLocaleDateString("es-MX")}
        </p>

        <div className="estado-selector">
          <label><strong>Estado:</strong></label>
          <select value={actividad.estado} onChange={handleEstadoChange}>
            <option value="planeada">📅 Planeada</option>
            <option value="realizada">✅ Realizada</option>
            <option value="en seguimiento">🔄 En seguimiento</option>
          </select>
        </div>
      </div>

      <div className="card-footer">
        <button
          className="btn-delete"
          onClick={() => {
            if (window.confirm("¿Eliminar esta actividad?")) {
              onEliminar(actividad.id);
            }
          }}
        >
          🗑️ Eliminar
        </button>
      </div>
    </div>
  );
}

export default TutoringCard;