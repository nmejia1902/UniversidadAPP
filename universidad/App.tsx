import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// paginas existentes
import Home from "./page/Home";
import ListadoAlumno from "./page/ListadoAlumno";

// nueva pagina asignaturas
import ListadoAsignaturas from "./page/ListadoAsignaturas";

// providers
import ProviderAlumno from "./provider/ProviderAlumno";
import { ProviderAsignatura } from "./provider/ProviderAsignatura";

const Stack = createNativeStackNavigator();

export default function App() {

  return (

    <ProviderAsignatura>
      <ProviderAlumno>

        <NavigationContainer>

          <Stack.Navigator>

            <Stack.Screen
              name="Home"
              component={Home}
              options={{ title: "Inicio" }}
            />

            <Stack.Screen
              name="ListadoAlumno"
              component={ListadoAlumno}
              options={{ title: "Alumnos" }}
            />

            <Stack.Screen
              name="ListadoAsignaturas"
              component={ListadoAsignaturas}
              options={{ title: "Asignaturas" }}
            />

          </Stack.Navigator>

        </NavigationContainer>

      </ProviderAlumno>
    </ProviderAsignatura>

  );
}