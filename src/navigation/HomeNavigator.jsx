import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import DiscoverScreen from "../screens/DiscoverScreen";
import MealPlannerScreen from "../screens/MealPlannerScreen";
// TODO: enable when the shopping list uses real data
// import ShoppingListScreen from "../screens/ShoppingListScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { MaterialIcons as Icon } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export default function HomeNavigator() {

    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
             <Tab.Screen
                    name="Home"
                    component={HomeScreen}
                    options={{
                      headerShown: false,
                      tabBarIcon: ({ color, size }) => (
                        <Icon name="home" color={color} size={size} />
                      ),
                    }}
                  />
                  <Tab.Screen
                    name="Discover"
                    component={DiscoverScreen}
                    options={{
                      tabBarIcon: ({ color, size }) => (
                        <Icon name="search" color={color} size={size} />
                      ),
                    }}
                  />
                  <Tab.Screen
                    name="MealPlanner"
                    component={MealPlannerScreen}
                    options={{
                      title: "Meal Planner",
                      tabBarIcon: ({ color, size }) => (
                        <Icon name="calendar-today" color={color} size={size} />
                      ),
                    }}
                  />
                  {/* TODO: enable when the shopping list is implemented */}
                  {/* <Tab.Screen
                    name="ShoppingList"
                    component={ShoppingListScreen}
                    options={{
                      tabBarIcon: ({ color, size }) => (
                        <Icon name="shopping-cart" color={color} size={size} />
                      ),
                    }}
                  /> */}
                  <Tab.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{
                      tabBarIcon: ({ color, size }) => (
                        <Icon name="person" color={color} size={size} />
                      ),
                    }}
                  />
        </Tab.Navigator>
    );
}
