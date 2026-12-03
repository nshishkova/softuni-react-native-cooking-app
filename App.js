import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import RootNavigator from "./src/navigation/RootNavigator";
import AuthProvider from "./src/contexts/auth-context/AuthProvider";

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <NavigationContainer>
      <AuthProvider>
          <RootNavigator />
      </AuthProvider>
      </NavigationContainer>
    </>
  );
}