import { View, Text, FlatList } from 'react-native'
import React, { useEffect } from 'react'
import { useContextAlumno } from '../provider/ProviderAlumno'
import ListaAlumno from '../components/ListaAlumno';

export default function ListadoAlumno() {

  const {alumnos, obtenerAlumnos} = useContextAlumno();

  useEffect(() => {
    obtenerAlumnos();
  }, []);

  return (
    <View>
     <ListaAlumno></ListaAlumno>
    </View>
  )
}