import { useState } from "react";
import type { Participante } from "../types/Participante";

interface Props { // Recibe la función para agregar un participante al listado
  onAgregar: (p: Participante) => void; //recibe un objeto participante y no devuelve nada (void)
}

// Constantes para opciones de formulario
const PAISES = ["Argentina", "Chile", "Uruguay", "México", "España"];
const TECNOLOGIAS = ["React", "Angular", "Vue", "Node", "Python", "Java"];
const NIVELES = ["Principiante", "Intermedio", "Avanzado"];
const MODALIDADES = ["Presencial", "Virtual", "Híbrido"];

// Estado inicial del formulario, lo usamos tmb para resetear despues de enviar
const initialForm = {
  nombre: "",
  email: "",
  edad: "",
  pais: "Argentina",
  modalidad: "Presencial",
  tecnologias: [] as string[],
  nivel: "Principiante",
  aceptaTerminos: false,
};

// form guarda los valores actuales del formulario, error guarda el mensaje de error si hay alguno
export default function RegistroForm({ onAgregar }: Props) { 
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  //Esta función se ejecuta cada vez que el usuario escribe o cambia algo en el formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  //Los checkboxes de tecnologías necesitan su propia función porque manejan un array.
  const handleTecnologia = (tec: string) => {
    setForm((prev) => ({
      ...prev,
      tecnologias: prev.tecnologias.includes(tec)
        ? prev.tecnologias.filter((t) => t !== tec)
        : [...prev.tecnologias, tec],
    }));
  };

  // Esta función se ejecuta cuando el usuario hace click en "Registrar Participante"
  const handleSubmit = () => {
    if (!form.nombre || !form.email || !form.edad) {
      setError("Por favor completá todos los campos obligatorios.");
      return;
    }
    if (!form.aceptaTerminos) {
      setError("Debés aceptar los términos y condiciones.");
      return;
    }
    setError("");
    onAgregar({
      id: Date.now(),
      nombre: form.nombre,
      email: form.email,
      edad: Number(form.edad),
      pais: form.pais,
      modalidad: form.modalidad as Participante["modalidad"],
      tecnologias: form.tecnologias,
      nivel: form.nivel as Participante["nivel"],
      aceptaTerminos: form.aceptaTerminos,
    });
    setForm(initialForm);
  };

  return (
    <div className="bg-white shadow rounded p-6 mb-6">
      <h2 className="text-xl font-bold mb-4 text-blue-700">Formulario de Inscripción</h2>

      {error && (
        <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">{error}</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nombre */}
        <div>
          <label className="block text-sm font-medium mb-1">Nombre *</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Juan Pérez"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email *</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="juan@mail.com"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Edad */}
        <div>
          <label className="block text-sm font-medium mb-1">Edad *</label>
          <input
            type="number"
            name="edad"
            value={form.edad}
            onChange={handleChange}
            placeholder="25"
            min={1}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* País */}
        <div>
          <label className="block text-sm font-medium mb-1">País</label>
          <select
            name="pais"
            value={form.pais}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            {PAISES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>

        {/* Modalidad */}
        <div>
          <label className="block text-sm font-medium mb-1">Modalidad</label>
          <div className="flex gap-4 mt-1">
            {MODALIDADES.map((m) => (
              <label key={m} className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="modalidad"
                  value={m}
                  checked={form.modalidad === m}
                  onChange={handleChange}
                  className="accent-blue-600"
                />
                {m}
              </label>
            ))}
          </div>
        </div>

        {/* Nivel */}
        <div>
          <label className="block text-sm font-medium mb-1">Nivel de Experiencia</label>
          <select
            name="nivel"
            value={form.nivel}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            {NIVELES.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>

        {/* Tecnologías - ocupa toda la fila */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-2">Tecnologías conocidas</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {TECNOLOGIAS.map((tec) => (
              <label key={tec} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.tecnologias.includes(tec)}
                  onChange={() => handleTecnologia(tec)}
                  className="accent-blue-600"
                />
                {tec}
              </label>
            ))}
          </div>
        </div>

        {/* Acepta términos */}
        <div className="md:col-span-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="aceptaTerminos"
              checked={form.aceptaTerminos}
              onChange={handleChange}
              className="accent-blue-600"
            />
            <span className="text-sm">Acepto los términos y condiciones del evento</span>
          </label>
        </div>
      </div>

      {/* Botón */}
      <div className="mt-4">
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition cursor-pointer"
        >
          Registrar Participante
        </button>
      </div>
    </div>
  );
}