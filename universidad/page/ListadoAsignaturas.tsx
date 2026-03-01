import React, { useContext, useEffect } from "react";
import { View, FlatList } from "react-native";
import { ContextAsignatura } from "../context/ContextAsignatura";
import ListaAsignatura from "../components/ListaAsignatura";

export default function ListadoAsignaturas({route}:any){

  const { idAlumno } = route.params;

  const {
    asignaturas,
    obtenerAsignaturas,
    eliminarAsignatura
  } = useContext(ContextAsignatura);

  useEffect(()=>{
    obtenerAsignaturas(idAlumno);
  },[]);

  return(

    <View>

      <FlatList
        data={asignaturas}
        keyExtractor={(item)=>item.idAsignatura!.toString()}
        renderItem={({item})=>(
          <ListaAsignatura
            item={item}
            eliminar={eliminarAsignatura}
          />
        )}
      />

    </View>
  );
}