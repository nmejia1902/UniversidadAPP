import { View, Text } from 'react-native'
import React, { useContext, useState } from 'react'
import { Plantilla } from '../modelos/Plantilla'
import { Alumno } from '../modelos/Alumno';
import { contextAlumno } from '../context/ContextAlumno';

export default function ProviderAlumno({children}: Plantilla) {

  const [alumnos, setAlumnos] = useState<Alumno[]>([]);

  async function obtenerAlumnos() {
    const response = await fetch('http://localhost:5000/api/alumnos');
    const data = await response.json();
    setAlumnos(data);
  }


  async function agregarAlumno(alumno: Alumno) {

    const response = await fetch('http://localhost:5000/api/alumnos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(alumno),
    });
    
    const data = await response.json();

    alert('Alumno agregado correctamente');
  }


  async function eliminarAlumno(id: number) {
    const response = await fetch(`http://localhost:5000/api/alumnos/${id}`, {
      method: 'DELETE',
    });
    const data = await response.json();
    alert('Alumno eliminado correctamente');
    obtenerAlumnos();
  }

  return (

    <contextAlumno.Provider value={{alumnos, agregarAlumno, obtenerAlumnos,eliminarAlumno}}>

      {children}
    </contextAlumno.Provider>
  )
}

export const useContextAlumno = () => {
  return useContext(contextAlumno);
}