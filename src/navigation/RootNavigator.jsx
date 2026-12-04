
import { createStackNavigator } from "@react-navigation/stack";
import MyRecipesScreen from "../screens/MyRecipesScreen";

import AuthNavigator from "./AuthNavigator";
import useAuth from "../contexts/auth-context/useAuth";
import HomeNavigator from "./HomeNavigator";
import AddRecipeScreen from "../screens/AddRecipeScreen";

const Stack = createStackNavigator();

export default function RootNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen
            name="HomeNavigator"
            component={HomeNavigator}
          />

          <Stack.Screen
            name="AddRecipe"
            component={AddRecipeScreen}
            options={{
              headerShown: true,
              title: "Add Recipe",
            }}
          />
          <Stack.Screen
            name="MyRecipes"
            component={MyRecipesScreen}
            options={{
              headerShown: true,
              title: "My Recipes",
            }}
          />
        </>
      ) : (
        <Stack.Screen
          name="Auth"
          component={AuthNavigator}
        />
      )}
    </Stack.Navigator>
  );
}
