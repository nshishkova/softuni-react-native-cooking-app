import {
  View,
  Text,
  ScrollView,
  TextInput,
  Image,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import ScreenHeader from "../components/ScreenHeader";
import SectionHeader from "../components/SectionHeader";
import CategoryCard from "../components/CategoryCard";
import RecipeCard from "../components/RecipeCard";
import colors from "../theme/colors";
import { recipeApi, mealPlanApi } from "../api";
import { getErrorMessage } from "../utils/error.utils";
import useAuth from "../contexts/auth-context/useAuth";
import { CATEGORIES, CATEGORY_ICONS, CATEGORY_TINTS } from "../constants/categories";
import { MEAL_TYPE_ICONS } from "../constants/mealTypes";
import { toDateKey } from "../utils/date.utils";
import AddToMealPlanModal from "../components/AddToMealPlanModal";

// Greeting depends on the time of day
const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 18) return "Good afternoon";
  return "Good evening";
};

const getGreetingEmoji = () => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 18) return "☀️";
  return "🌙";
};

const LATEST_RECIPES_COUNT = 10;

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [todayMeals, setTodayMeals] = useState([]);
  const [diaryError, setDiaryError] = useState(null);
  // Long press on a recipe opens "Add to meal plan"
  const [planRecipe, setPlanRecipe] = useState(null);

  const fetchRecipes = async () => {
    setError(null);
    try {
      // Only recipes shared with the community, newest first
      const data = await recipeApi.getShared(LATEST_RECIPES_COUNT);
      setRecipes(data);
    } catch (err) {
      console.error("Failed to fetch recipes:", getErrorMessage(err));
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  // Food diary: the meals planned for today in the Meal Planner
  const fetchTodayMeals = async () => {
    setDiaryError(null);
    try {
      const data = await mealPlanApi.getForDay(user.id, toDateKey(new Date()));
      setTodayMeals(data);
    } catch (err) {
      console.error("Failed to fetch today's meals:", getErrorMessage(err));
      setDiaryError(getErrorMessage(err));
    }
  };

  // Reload every time the user comes back to Home
  useFocusEffect(
    useCallback(() => {
      fetchRecipes();
      fetchTodayMeals();
    }, [user?.id])
  );

  const retryHandler = () => {
    setIsLoading(true);
    fetchRecipes();
  };

  // Search and categories open Discover with the filter already set
  const searchHandler = () => {
    const text = search.trim();

    if (!text) return;

    navigation.navigate("Discover", { search: text, category: "All", planFor: null });
    setSearch("");
  };

  const categoryHandler = (category) => {
    navigation.navigate("Discover", { search: "", category, planFor: null });
  };

  const renderRecipes = () => {
    if (isLoading) {
      return <ActivityIndicator size="large" color={colors.coralDark} style={styles.stateBox} />;
    }

    if (error) {
      return (
        <View style={styles.stateBox}>
          <Text style={styles.errorText}>Could not load recipes.</Text>
          <Text style={styles.stateText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={retryHandler}>
            <Text style={styles.addRecipeButtonText}>Try again</Text>
          </Pressable>
        </View>
      );
    }

    if (!recipes.length) {
      return <Text style={styles.stateText}>No shared recipes yet. Add the first one!</Text>;
    }

    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.recipeList}
      >
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onPress={() => navigation.navigate("RecipeDetails", { recipeId: recipe.id })}
            onLongPress={() => setPlanRecipe(recipe)}
          />
        ))}
      </ScrollView>
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <ScreenHeader />
      <Text style={styles.greeting}>
        {getGreeting()}
        {user?.name ? `, ${user.name}` : ""}! {getGreetingEmoji()}
      </Text>
      <Text style={styles.prompt}>What would you like to cook today?</Text>

      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={19}
            color={colors.textSecondary}
          />
          <TextInput
            placeholder="Search for recipes..."
            placeholderTextColor={colors.textSecondary}
            style={styles.search}
            value={search}
            onChangeText={setSearch}
            onSubmitEditing={searchHandler}
            returnKeyType="search"
            autoCorrect={false}
          />
        </View>
      </View>

      <Pressable
        style={styles.addRecipeButton}
        onPress={() => navigation.navigate("AddRecipe")}
      >
        <Ionicons name="add-circle-outline" size={21} color="#FFFFFF" />
        <Text style={styles.addRecipeButtonText}>Add Your Own Recipe</Text>
      </Pressable>

      <View style={styles.hero}>
        <View style={styles.heroText}>
          <Text style={styles.eyebrow}>A LITTLE DAILY INSPIRATION</Text>
          <Text style={styles.heroTitle}>Make every meal a happy moment.</Text>
          <Text style={styles.heroSubtitle}>Fresh ideas for your table.</Text>
        </View>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700",
          }}
          style={styles.heroImage}
        />
      </View>

      <View style={styles.section}>
        <SectionHeader title="Categories" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category}
              icon={CATEGORY_ICONS[category]}
              label={category}
              tint={CATEGORY_TINTS[category]}
              onPress={() => categoryHandler(category)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Latest Recipes" />
        {renderRecipes()}
      </View>

      <View style={styles.section}>
        <SectionHeader title="Your food diary" />
        <View style={styles.diary}>
          {todayMeals.length ? (
            <>
              <Text style={styles.diaryTitle}>Today you're cooking 🍽</Text>
              {todayMeals.map((meal) => (
                <Pressable
                  key={meal.id}
                  style={styles.diaryMeal}
                  onPress={() => navigation.navigate("RecipeDetails", { recipeId: meal.recipe.id })}
                >
                  <Text style={styles.diaryMealType}>
                    {MEAL_TYPE_ICONS[meal.meal_type]} {meal.meal_type}
                  </Text>
                  <Text numberOfLines={1} style={styles.diaryMealName}>{meal.recipe.name}</Text>
                  <Ionicons name="chevron-forward" size={15} color={colors.textSecondary} />
                </Pressable>
              ))}
            </>
          ) : (
            <>
              <Text style={styles.diaryTitle}>A lovely start to your day 🌿</Text>
              <Text style={styles.diaryText}>
                {diaryError
                  ? "Could not load today's meals. Pull down or come back later."
                  : "Nothing planned for today yet. Plan your meals and keep track of your daily food journey."}
              </Text>
            </>
          )}
          <Pressable onPress={() => navigation.navigate("MealPlanner")}>
            <Text style={styles.diaryLink}>Open meal planner ›</Text>
          </Pressable>
        </View>
      </View>

      <AddToMealPlanModal
        visible={!!planRecipe}
        recipe={planRecipe}
        onClose={() => setPlanRecipe(null)}
        onAdded={fetchTodayMeals}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 17, paddingTop: 12, paddingBottom: 25 },
  addRecipeButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.coral,
    borderRadius: 16,
    paddingVertical: 12,
    marginBottom: 16,
    gap: 8,
  },

  addRecipeButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  greeting: {
    color: colors.text,
    fontSize: 23,
    fontWeight: "900",
    marginTop: 0,
  },
  prompt: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 4,
    marginBottom: 14,
  },
  searchRow: { marginBottom: 16 },
  searchBox: {
    flex: 1,
    height: 44,
    borderRadius: 23,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
  },
  search: { flex: 1, paddingLeft: 8, color: colors.text, fontSize: 12 },
  hero: {
    height: 145,
    borderRadius: 22,
    backgroundColor: colors.peach,
    overflow: "hidden",
    flexDirection: "row",
    marginBottom: 22,
  },
  heroText: {
    width: "57%",
    paddingLeft: 15,
    paddingVertical: 15,
    justifyContent: "center",
    zIndex: 1,
  },
  eyebrow: {
    color: colors.coralDark,
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.8,
    marginBottom: 7,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 17,
    lineHeight: 20,
    fontWeight: "900",
  },
  heroSubtitle: {
    color: "#76564A",
    fontSize: 10,
    lineHeight: 14,
    marginTop: 6,
  },
  heroImage: { width: "47%", height: "100%", resizeMode: "cover" },
  section: { marginBottom: 21 },
  categories: { flexDirection: "row", gap: 7 },
  recipeList: { gap: 10, paddingRight: 3 },
  stateBox: { alignItems: "center", paddingVertical: 20, gap: 8 },
  stateText: { color: colors.textSecondary, fontSize: 12, textAlign: "center" },
  errorText: { color: "#D9534F", fontSize: 13, fontWeight: "800", textAlign: "center" },
  retryButton: {
    backgroundColor: colors.coral,
    borderRadius: 14,
    paddingVertical: 9,
    paddingHorizontal: 20,
  },
  diary: {
    padding: 15,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  diaryTitle: { color: colors.text, fontWeight: "800", fontSize: 13 },
  diaryMeal: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  diaryMealType: { color: colors.coral, fontSize: 11, fontWeight: "800", width: 92 },
  diaryMealName: { flex: 1, color: colors.text, fontSize: 12, fontWeight: "700" },
  diaryLink: { color: colors.coralDark, fontSize: 12, fontWeight: "800", marginTop: 12 },
  diaryText: {
    color: colors.textSecondary,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
});
