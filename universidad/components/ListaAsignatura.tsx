import React from "react";
import { View, Text, Button } from "react-native";
import { Asignatura } from "../modelos/Asignatura";

export default function ListaAsignatura({
  item,
  eliminar
}:{
  item:Asignatura,
  eliminar:(id:number)=>void
}){

  return(
    <View style={{borderWidth:1,padding:10,margin:5}}>

      <Text>{item.nombreAsignatura}</Text>
      <Text>{item.codigoAsignatura}</Text>

      <Button
        title="Eliminar"
        onPress={()=>eliminar(item.idAsignatura!)}
      />

    </View>
  );
}