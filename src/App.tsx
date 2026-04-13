import { useState } from "react";
import type { Participante } from "./types/Participante";
import RegistroForm from "./components/RegistroForm";
import FiltrosBusqueda from "./components/FiltrosBusqueda";
import ListaParticipantes from "./components/ListaParticipantes";

export default function App() {
  //useState: hook de React, crea una variable , que cuando cambia , se actualice la pantalla automaticamente
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  
  const [busqueda, setBusqueda] = useState("");
  const [filtroModalidad, setFiltroModalidad] = useState("");
  const [filtroNivel, setFiltroNivel] = useState("");

  /*
  Esta función recibe un participante nuevo p y lo agrega al final de la lista.
  El ...prev es el spread operator — significa "copiá todos los que ya había,
  y agregá el nuevo al final".
  */
  const agregar = (p: Participante) => {
    setParticipantes((prev) => [...prev, p]);
  };

  /*
  Recibe un id y filtra la lista dejando solo los participantes 
  cuyo id sea distinto al que queremos borrar.
  Es decir, elimina ese participante.
  */
  const eliminar = (id: number) => {
    setParticipantes((prev) => prev.filter((p) => p.id !== id));
  };

  const filtrados = participantes.filter((p) => {
    const coincideNombre = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideModalidad = filtroModalidad ? p.modalidad === filtroModalidad : true;
    const coincideNivel = filtroNivel ? p.nivel === filtroNivel : true;
    return coincideNombre && coincideModalidad && coincideNivel;
  });

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-6xl mx-auto p-6">

        {/* Título */}
        <h1 className="text-3xl font-bold text-center mb-2 text-blue-800">
          Registro de Participantes
        </h1>
        <p className="text-center text-gray-500 mb-6"></p>

        {/* Contador (punto extra) */}
        <div className="text-center mb-6">
          <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
            Participantes registrados: {participantes.length}
          </span>
        </div>

        {/* Formulario */}
        <RegistroForm onAgregar={agregar} />

        {/* Filtros */}
        <FiltrosBusqueda
          busqueda={busqueda}
          modalidad={filtroModalidad}
          nivel={filtroNivel}
          onBusqueda={setBusqueda}
          onModalidad={setFiltroModalidad}
          onNivel={setFiltroNivel}
        />

        {/* Lista */}
        <h2 className="text-xl font-bold mb-4 text-blue-700">
          Lista de Participantes
          {filtrados.length !== participantes.length && (
            <span className="text-sm font-normal text-gray-500 ml-2">
              ({filtrados.length} resultados)
            </span>
          )}
        </h2>
        <ListaParticipantes participantes={filtrados} onEliminar={eliminar} />

      </div>
    </div>
  );
}