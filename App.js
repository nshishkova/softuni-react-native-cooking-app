import { StatusBar } from "expo-status-bar";
import { Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <NavigationContainer>
          <Text>Foodie App</Text>
      </NavigationContainer>
    </>
  );
}