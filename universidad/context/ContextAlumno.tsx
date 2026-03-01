
import { createContext } from "react";
import { Alumno } from "../modelos/Alumno";

export const contextAlumno= createContext({
    alumnos: [] as Alumno[],
    agregarAlumno: (alumno: Alumno) => {},
    obtenerAlumnos: ()=>{},
    eliminarAlumno: (id: number) => {}
})