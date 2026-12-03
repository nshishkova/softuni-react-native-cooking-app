import { createStackNavigator } from "@react-navigation/stack";
//import Icon from "react-native-vector-icons/MaterialIcons";
import AuthNavigator from "./AuthNavigator";
import useAuth from "../contexts/auth-context/useAuth";
import HomeNavigator from "./HomeNavigator";

// import DiscoverScreen from "../screens/DiscoverScreen";
// import MealPlannerScreen from "../screens/MealPlannerScreen";
// import ShoppingListScreen from "../screens/ShoppingListScreen";
// import ProfileScreen from "../screens/ProfileScreen";

export default function RootNavigator() {
  const Stack = createStackNavigator();
  const { isAuthenticated } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Home" component={HomeNavigator} />
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}

      {/* <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" color={color} size={size} />
          ),
        }}
      />
      <Stack.Screen
        name="Discover"
        component={DiscoverScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="search" color={color} size={size} />
          ),
        }}
      />
      <Stack.Screen
        name="MealPlanner"
        component={MealPlannerScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="calendar-today" color={color} size={size} />
          ),
        }}
      />
      <Stack.Screen
        name="ShoppingList"
        component={ShoppingListScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="shopping-cart" color={color} size={size} />
          ),
        }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="person" color={color} size={size} />
          ),
        }}
      />*/}
    </Stack.Navigator>
  );
}
