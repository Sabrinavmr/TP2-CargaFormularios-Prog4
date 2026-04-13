import type { Participante } from "../types/Participante";

// Este componente muestra la lista de participantes registrados, con su información y un botón para eliminar cada uno.
interface Props {
  participantes: Participante[];
  onEliminar: (id: number) => void;
}

//diccionario que asigna a cada nivel un color específico para mostrarlo en la tarjeta del participante.
const nivelColor: Record<string, string> = {
  Principiante: "bg-green-100 text-green-700",
  Intermedio: "bg-yellow-100 text-yellow-700",
  Avanzado: "bg-red-100 text-red-700",
};

export default function ListaParticipantes({ participantes, onEliminar }: Props) {
  if (participantes.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-6">
        No hay participantes registrados aún.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {participantes.map((p) => ( // Recorre la lista de participantes y muestra una tarjeta para cada uno.
        <div
          key={p.id}
          className="bg-white shadow rounded p-4 hover:shadow-lg transition flex flex-col gap-2"
        >
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg">{p.nombre}</h3>
              <p className="text-gray-500 text-sm">{p.pais} · {p.edad} años</p>
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded ${nivelColor[p.nivel]}`}>
              {p.nivel}
            </span>
          </div>

          <p className="text-sm text-gray-600">📧 {p.email}</p>
          <p className="text-sm">
            <span className="font-medium">Modalidad:</span> {p.modalidad}
          </p>

          {p.tecnologias.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-1">Tecnologías:</p>
              <div className="flex flex-wrap gap-1">
                {p.tecnologias.map((t) => (
                  <span
                    key={t}
                    className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => onEliminar(p.id)}
            className="mt-auto text-sm text-red-600 hover:text-red-800 hover:underline text-left cursor-pointer"
          >
            🗑 Eliminar participante
          </button>
        </div>
      ))}
    </div>
  );
}