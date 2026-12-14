
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";
import useAuth from "../contexts/auth-context/useAuth";
import colors from "../theme/colors";
import { recipeApi, mealPlanApi } from "../api";
import { toDateKey } from "../utils/date.utils";
import { getErrorMessage } from "../utils/error.utils";
import useFavorites from "../contexts/favorites-context/useFavorites";

export default function ProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const { logout, user } = useAuth();
  const [recipesCount, setRecipesCount] = useState(null);
  const [plannedCount, setPlannedCount] = useState(null);
  const { favoritesCount, refreshFavorites } = useFavorites();

  // Refresh the recipes count every time the profile is opened
  useFocusEffect(
    useCallback(() => {
      const fetchCount = async () => {
        try {
          const [recipes, planned] = await Promise.all([
            recipeApi.getByUser(user.id),
            mealPlanApi.getUpcomingCount(user.id, toDateKey(new Date())),
          ]);
          setRecipesCount(recipes.length);
          setPlannedCount(planned);
        } catch (error) {
          console.error("Failed to fetch profile counts:", getErrorMessage(error));
          setRecipesCount(null);
          setPlannedCount(null);
        }
      };

      fetchCount();
      refreshFavorites();
    }, [user?.id, refreshFavorites])
  );

  const menuItems = [
    {
      icon: "book-outline",
      title: "My Recipes",
      subtitle: "Your personal collection",
      screen: "MyRecipes",
      params: { tab: "mine" },
    },
    {
      icon: "heart-outline",
      title: "Favorites",
      subtitle: "Your saved recipes",
      screen: "MyRecipes",
      params: { tab: "favorites" },
    },
    // TODO: enable when settings are implemented
    // {
    //   icon: "settings-outline",
    //   title: "Settings",
    //   subtitle: "Account and preferences",
    // },
  ];

  const handleLogout = () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: logout,
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
    >
      <Text style={styles.title}>My Profile</Text>
      <Text style={styles.subtitle}>YOUR FOODIE SPACE</Text>

      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👩🏻‍🍳</Text>
        </View>

        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.number}>{recipesCount ?? "–"}</Text>
          <Text style={styles.label}>Recipes</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>{favoritesCount}</Text>
          <Text style={styles.label}>Favorites</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>{plannedCount ?? "–"}</Text>
          <Text style={styles.label}>Planned meals</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>My Account</Text>

      <View style={styles.menu}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.title}
            style={styles.menuItem}
            onPress={() => {
              if (item.screen) {
                navigation.navigate(item.screen, item.params);
              }
            }}
          >
            <Ionicons
              name={item.icon}
              size={22}
              color={colors.coral}
            />

            <View style={styles.menuText}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>
                {item.subtitle}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Ionicons
          name="log-out-outline"
          size={20}
          color={colors.coral}
        />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      <Text style={styles.version}>Foodie · Version 1.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.text,
  },
  subtitle: {
    fontSize: 10,
    color: colors.coralDark,
    marginTop: 5,
    marginBottom: 25,
  },
  profile: {
    alignItems: "center",
    marginBottom: 25,
  },
  avatar: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: colors.peachLight,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 38,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
    marginTop: 10,
  },
  email: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: colors.pinkSoft,
    padding: 18,
    borderRadius: 16,
    marginBottom: 28,
  },
  stat: {
    alignItems: "center",
  },
  number: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.coral,
  },
  label: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 12,
  },
  menu: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingHorizontal: 15,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuText: {
    flex: 1,
    marginLeft: 13,
  },
  menuTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: colors.text,
  },
  menuSubtitle: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 4,
  },
  logoutButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.surface,
    padding: 15,
    borderRadius: 15,
    marginTop: 22,
  },
  logoutText: {
    color: colors.coral,
    fontSize: 13,
    fontWeight: "bold",
    marginLeft: 8,
  },
  version: {
    textAlign: "center",
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 20,
  },
});
