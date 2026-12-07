import { createStackNavigator } from "@react-navigation/stack";
// MyRecipes is now a tab in HomeNavigator
// import MyRecipesScreen from "../screens/MyRecipesScreen";
import RecipeDetailsScreen from "../screens/RecipeDetailsScreen";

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
          <Stack.Screen name="HomeNavigator" component={HomeNavigator} />

          <Stack.Screen
            name="AddRecipe"
            component={AddRecipeScreen}
            options={{
              headerShown: true,
              title: "Add Recipe",
            }}
          />
          {/* MyRecipes is now a tab in HomeNavigator */}
          {/* <Stack.Screen
            name="MyRecipes"
            component={MyRecipesScreen}
            options={{
              headerShown: true,
              title: "My Recipes",
            }}
          /> */}

          <Stack.Screen
            name="RecipeDetails"
            component={RecipeDetailsScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
}
