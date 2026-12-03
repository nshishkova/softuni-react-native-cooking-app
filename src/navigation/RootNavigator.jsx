import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
//import { createNativeBottomTabNavigator } from "@react-navigation/bottom-tabs/unstable";
import Icon from "react-native-vector-icons/MaterialIcons";

import HomeScreen from "../screens/HomeScreen";
import DiscoverScreen from "../screens/DiscoverScreen";
import MealPlannerScreen from "../screens/MealPlannerScreen";
import ShoppingListScreen from "../screens/ShoppingListScreen";
import ProfileScreen from "../screens/ProfileScreen";

export default function RootNavigator() {
  //const Tabs = createNativeBottomTabNavigator();
  const Tabs = createBottomTabNavigator();

  return (
    <Tabs.Navigator>
      <Tabs.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen name="Discover" component={DiscoverScreen} options={{
        tabBarIcon: ({ color, size }) => (
          <Icon name="search" color={color} size={size} />
        ),
      }} />
      <Tabs.Screen name="MealPlanner" component={MealPlannerScreen} options={{
        tabBarIcon: ({ color, size }) => (
          <Icon name="calendar-today" color={color} size={size} />
        ),
      }} />
      <Tabs.Screen name="ShoppingList" component={ShoppingListScreen} options={{
        tabBarIcon: ({ color, size }) => (
          <Icon name="shopping-cart" color={color} size={size} />
        ),
      }} />
      <Tabs.Screen name="Profile" component={ProfileScreen} options={{
        tabBarIcon: ({ color, size }) => (
          <Icon name="person" color={color} size={size} />
        ),
      }} />
    </Tabs.Navigator>
  );
}
