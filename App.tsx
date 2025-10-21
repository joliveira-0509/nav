import React from "react";
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";

import TelaBiblioteca from "./src/componentes/TelaBiblioteca";
import TelaDescricao from "./src/componentes/TelaDescricao";
import TelaHome from "./src/componentes/TelaHome";
import TelaRotas from "./src/componentes/TelaRotas";

const Tabs = createBottomTabNavigator();

export default function App() {

  return (
    <View style={styles.container}>
      <NavigationContainer>
        <Tabs.Navigator screenOptions={{ headerShown: false }}>
          <Tabs.Screen name='Home' component={TelaHome}
            options={{
              tabBarIcon: () => <Feather name='home' color={"blue"} size={30} />,
            }}
          />
          <Tabs.Screen name='Biblioteca' component={TelaBiblioteca}
            options={{
              tabBarIcon: () => <Feather name='book' color={"blue"} size={30} />,
            }}
          />
          <Tabs.Screen name='Descrição' component={TelaDescricao}
            options={{
              tabBarIcon: () => <Feather name='lup' color={"blue"} size={30} />,
            }}
          />
          <Tabs.Screen name='Rotas' component={TelaRotas}
            options={{
              tabBarIcon: () => <Feather name='' color={"blue"} size={30} />,
            }}
          />

          {/* monitor, compass, book-open */}
        </Tabs.Navigator>
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
