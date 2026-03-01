import { createContext } from "react";
import { Asignatura } from "../modelos/Asignatura";

interface ContextProps {
  asignaturas: Asignatura[];
  obtenerAsignaturas: (idAlumno:number)=>void;
  crearAsignatura: (data:Asignatura)=>void;
  eliminarAsignatura: (id:number)=>void;
}

export const ContextAsignatura = createContext({} as ContextProps);