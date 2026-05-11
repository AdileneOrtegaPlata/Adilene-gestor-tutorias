import TutoringCard from "./TutoringCard";

function TutoringList({ actividades, onEliminar, onActualizarEstado }) {
  const planeadas = actividades.filter((a) => a.estado === "planeada");
  const realizadas = actividades.filter((a) => a.estado === "realizada");
  const seguimiento = actividades.filter((a) => a.estado === "en seguimiento");

  return (
    <section className="list-section">
      <h2>📋 Actividades Registradas</h2>

      <div className="stats">
        <span>📅 Planeadas: {planeadas.length}</span>
        <span>✅ Realizadas: {realizadas.length}</span>
        <span>🔄 En seguimiento: {seguimiento.length}</span>
        <span>📊 Total: {actividades.length}</span>
      </div>

      {actividades.length === 0 ? (
        <p className="empty-message">No hay actividades registradas aún.</p>
      ) : (
        <div className="cards-grid">
          {actividades.map((actividad) => (
            <TutoringCard
              key={actividad.id}
              actividad={actividad}
              onEliminar={onEliminar}
              onActualizarEstado={onActualizarEstado}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TutoringList;