import "react-native-gesture-handler";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { ActivityIndicator, PaperProvider } from "react-native-paper";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase-init";
import PageLogin from "./src/pages/PageLogin";
import PageCadastro from "./src/pages/PageCadastro";
import PagePerfil from "./src/pages/PagePerfil";

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function LoginStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="PageLogin" component={PageLogin} options={{ title: "Login" }} />
      <Stack.Screen
        name="PageCadastro"
        component={PageCadastro}
        options={{ title: "Cadastro" }}
      />
    </Stack.Navigator>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="PagePerfil" component={PagePerfil} options={{ title: "Perfil" }} />
    </Drawer.Navigator>
  );
}

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.emailVerified) {
        setUsuario(user);
      } else {
        setUsuario(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <PaperProvider>
      <NavigationContainer>
        {usuario ? <DrawerNavigator /> : <LoginStackNavigator />}
      </NavigationContainer>
    </PaperProvider>
  );
}