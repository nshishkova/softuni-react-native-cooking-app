import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import RootNavigator from "./src/navigation/RootNavigator";
import AuthProvider from "./src/contexts/auth-context/AuthProvider";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
      <AuthProvider>
          <RootNavigator />
      </AuthProvider>
      </NavigationContainer>
      </GestureHandlerRootView>
    </>
  );
}