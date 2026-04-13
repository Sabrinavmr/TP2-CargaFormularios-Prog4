// Este componente muestra los filtros de búsqueda y recibe las funciones
// para actualizar los estados correspondientes en el componente padre (App).
interface Props {
  busqueda: string;
  modalidad: string;
  nivel: string;
  onBusqueda: (v: string) => void;
  onModalidad: (v: string) => void;
  onNivel: (v: string) => void;
}

export default function FiltrosBusqueda({
  busqueda, modalidad, nivel,
  onBusqueda, onModalidad, onNivel
}: Props) {
  return (
    <div className="bg-white shadow rounded p-4 mb-6">
      <h2 className="text-lg font-bold mb-3 text-blue-700">Filtros de Búsqueda</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Buscar por nombre</label>
          <input
            type="text"
            value={busqueda}
            // El onChange actualiza el estado de búsqueda en el componente padre (App).
            onChange={(e) => onBusqueda(e.target.value)}
            placeholder="Buscar..."
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Modalidad</label>
          <select
            value={modalidad}
            onChange={(e) => onModalidad(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Todas</option>
            <option>Presencial</option>
            <option>Virtual</option>
            <option>Híbrido</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Nivel</label>
          <select
            value={nivel}
            onChange={(e) => onNivel(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Todos</option>
            <option>Principiante</option>
            <option>Intermedio</option>
            <option>Avanzado</option>
          </select>
        </div>
      </div>
    </div>
  );
}