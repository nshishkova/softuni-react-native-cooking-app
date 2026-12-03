import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
//import { createNativeBottomTabNavigator } from "@react-navigation/bottom-tabs/unstable";

import HomeScreen from '../screens/HomeScreen';
import DiscoverScreen from '../screens/DiscoverScreen';
import MealPlannerScreen from '../screens/MealPlannerScreen';
import ShoppingListScreen from '../screens/ShoppingListScreen';
import ProfileScreen from '../screens/ProfileScreen';

export default function RootNavigator() {
  //const Tabs = createNativeBottomTabNavigator();
  const Tabs = createBottomTabNavigator();

  return (
    <Tabs.Navigator>
      <Tabs.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Tabs.Screen name="Discover" component={DiscoverScreen} />
      <Tabs.Screen name="MealPlanner" component={MealPlannerScreen} />
      <Tabs.Screen name="ShoppingList" component={ShoppingListScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}
