import { createStackNavigator } from "@react-navigation/stack";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import colors from "../theme/colors";
import MyRecipesScreen from "../screens/MyRecipesScreen";
import RecipeDetailsScreen from "../screens/RecipeDetailsScreen";

import AuthNavigator from "./AuthNavigator";
import useAuth from "../contexts/auth-context/useAuth";
import HomeNavigator from "./HomeNavigator";
import AddRecipeScreen from "../screens/AddRecipeScreen";

const Stack = createStackNavigator();

export default function RootNavigator() {
  const { isAuthenticated, isAuthLoaded } = useAuth();

  if (!isAuthLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.coralDark} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="HomeNavigator" component={HomeNavigator} />

          <Stack.Screen
            name="AddRecipe"
            component={AddRecipeScreen}
            options={({ route }) => ({
              headerShown: true,
              // The same screen is used for adding and editing
              title: route.params?.isEdit ? "Edit Recipe" : "Add Recipe",
            })}
          />
          {/* Opened from the Profile screen */}
          <Stack.Screen
            name="MyRecipes"
            component={MyRecipesScreen}
            options={{
              headerShown: true,
              title: "My Recipes",
            }}
          />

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

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
});
