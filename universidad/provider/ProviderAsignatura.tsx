import React, { useState } from "react";
import { ContextAsignatura } from "../context/ContextAsignatura";
import { Asignatura } from "../modelos/Asignatura";

const API = "http://192.168.40.195:3000/api";

export const ProviderAsignatura = ({ children }: any) => {

  const [asignaturas, setAsignaturas] = useState<Asignatura[]>([]);

  const obtenerAsignaturas = async (idAlumno:number) => {

    const res = await fetch(`${API}/asignaturas/${idAlumno}`);
    const data = await res.json();

    setAsignaturas(data);
  };

  const crearAsignatura = async (data:Asignatura) => {

    await fetch(`${API}/asignaturas`,{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data)
    });
  };

  const eliminarAsignatura = async (id:number) => {

    await fetch(`${API}/asignaturas/${id}`,{
      method:'DELETE'
    });
  };

  return(
    <ContextAsignatura.Provider
      value={{
        asignaturas,
        obtenerAsignaturas,
        crearAsignatura,
        eliminarAsignatura
      }}
    >
      {children}
    </ContextAsignatura.Provider>
  );
};