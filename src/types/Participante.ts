export interface Participante {
    id: number;
    nombre: string;
    email: string;
    edad: number;
    pais: string;
    modalidad: "Presencial" | "Virtual" | "Híbrido";
    tecnologias: string[];
    nivel: "Principiante" | "Intermedio" | "Avanzado";
    aceptaTerminos: boolean;
}

//molde que define la estructura de un objeto Participante
//con sus propiedades y sus tipos de datos correspondientes.