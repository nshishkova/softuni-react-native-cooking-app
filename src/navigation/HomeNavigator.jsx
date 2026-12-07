import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import MyRecipesScreen from "../screens/MyRecipesScreen";
// TODO: enable these tabs when the screens use real data
// import DiscoverScreen from "../screens/DiscoverScreen";
// import MealPlannerScreen from "../screens/MealPlannerScreen";
// import ShoppingListScreen from "../screens/ShoppingListScreen";
import ProfileScreen from "../screens/ProfileScreen";
import Icon from "react-native-vector-icons/MaterialIcons";

const Stack = createBottomTabNavigator();

export default function HomeNavigator() {

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
             <Stack.Screen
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
                    name="MyRecipes"
                    component={MyRecipesScreen}
                    options={{
                      title: "My Recipes",
                      tabBarIcon: ({ color, size }) => (
                        <Icon name="menu-book" color={color} size={size} />
                      ),
                    }}
                  />
                  {/* TODO: enable when Discover uses real data (search, categories) */}
                  {/* <Stack.Screen
                    name="Discover"
                    component={DiscoverScreen}
                    options={{
                      tabBarIcon: ({ color, size }) => (
                        <Icon name="search" color={color} size={size} />
                      ),
                    }}
                  /> */}
                  {/* TODO: enable when the meal planner is implemented */}
                  {/* <Stack.Screen
                    name="MealPlanner"
                    component={MealPlannerScreen}
                    options={{
                      tabBarIcon: ({ color, size }) => (
                        <Icon name="calendar-today" color={color} size={size} />
                      ),
                    }}
                  /> */}
                  {/* TODO: enable when the shopping list is implemented */}
                  {/* <Stack.Screen
                    name="ShoppingList"
                    component={ShoppingListScreen}
                    options={{
                      tabBarIcon: ({ color, size }) => (
                        <Icon name="shopping-cart" color={color} size={size} />
                      ),
                    }}
                  /> */}
                  <Stack.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{
                      tabBarIcon: ({ color, size }) => (
                        <Icon name="person" color={color} size={size} />
                      ),
                    }}
                  />
        </Stack.Navigator>
    );
}
