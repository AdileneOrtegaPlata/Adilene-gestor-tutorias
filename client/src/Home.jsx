import Header from "./components/Header";
import TutoringForm from "./components/TutoringForm";
import TutoringList from "./components/TutoringList";
import { useState } from "react";

function Home() {
  const [actividades, setActividades] = useState([]);

  const agregarActividad = (nuevaActividad) => {
    setActividades([...actividades, { ...nuevaActividad, id: Date.now() }]);
  };

  const eliminarActividad = (id) => {
    setActividades(actividades.filter((act) => act.id !== id));
  };

  const actualizarEstado = (id, nuevoEstado) => {
    setActividades(
      actividades.map((act) =>
        act.id === id ? { ...act, estado: nuevoEstado } : act
      )
    );
  };

  return (
    <div className="app">
      <Header />
      <main className="container">
        <TutoringForm onAgregar={agregarActividad} />
        <TutoringList
          actividades={actividades}
          onEliminar={eliminarActividad}
          onActualizarEstado={actualizarEstado}
        />
      </main>
    </div>
  );
}

export default Home;