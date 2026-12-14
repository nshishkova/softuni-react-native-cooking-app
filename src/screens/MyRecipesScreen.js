
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState, useCallback, useEffect } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { FlatList } from "react-native-gesture-handler";
import colors from "../theme/colors";
import { recipeApi, favoriteApi } from "../api";
import SwipeableCard from "../components/SwipeableCard";
import RecipeCard from "../components/RecipeCard";
import useFavorites from "../contexts/favorites-context/useFavorites";
import AddToMealPlanModal from "../components/AddToMealPlanModal";
import { getErrorMessage } from "../utils/error.utils";
import useAuth from "../contexts/auth-context/useAuth";
import { Ionicons } from "@expo/vector-icons";

const MY_RECIPES = "mine";
const FAVORITES = "favorites";

export default function MyRecipesScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();

  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [myRecipes, setMyRecipes] = useState([]);
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [activeTab, setActiveTab] = useState(route.params?.tab ?? MY_RECIPES);
  // Long press on a recipe opens "Add to meal plan"
  const [planRecipe, setPlanRecipe] = useState(null);
  const { user } = useAuth();
  const { isFavorite, favoritesCount, refreshFavorites } = useFavorites();

  // Profile -> Favorites opens this screen on the Favorites tab
  useEffect(() => {
    if (route.params?.tab) {
      setActiveTab(route.params.tab);
    }
  }, [route.params?.tab]);

  const fetchRecipes = async () => {
    setError(null);
    try {
      // The user's own recipes (shared and private) and the recipes they saved
      const [mine, favorites] = await Promise.all([
        recipeApi.getByUser(user.id),
        favoriteApi.getAll(user.id),
      ]);
      setMyRecipes(mine);
      setFavoriteRecipes(favorites);
      refreshFavorites();
    } catch (err) {
      console.error("Failed to fetch recipes:", getErrorMessage(err));
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchRecipes();
    }, [user?.id])
  );

  const refreshHandler = async () => {
    setRefreshing(true);
    await fetchRecipes();
    setRefreshing(false);
  };

  const retryHandler = () => {
    setIsLoading(true);
    fetchRecipes();
  };

  // Ask for confirmation before deleting
  const confirmDeleteHandler = (recipeId) => {
    const recipeName = myRecipes.find((recipe) => recipe.id === recipeId)?.name;

    Alert.alert(
      "Delete recipe",
      recipeName
        ? `Are you sure you want to delete "${recipeName}"? This cannot be undone.`
        : "Are you sure you want to delete this recipe? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteRecipeHandler(recipeId),
        },
      ]
    );
  };

  const deleteRecipeHandler = async (recipeId) => {
    const recipeName = myRecipes.find((recipe) => recipe.id === recipeId)?.name;

    try {
      await recipeApi.remove(recipeId);
      setMyRecipes((prevRecipes) => prevRecipes.filter((recipe) => recipe.id !== recipeId)); 
      Alert.alert(
        "Recipe deleted",
        recipeName ? `"${recipeName}" was deleted successfully.` : "The recipe was deleted successfully."
      );
    } catch (err) {
      console.error("Failed to delete recipe:", getErrorMessage(err));
      Alert.alert("Delete failed", getErrorMessage(err));
    }
  };

  const renderEmpty = () => {
    if (isLoading) {
      return (
        <View style={styles.stateBox}>
          <ActivityIndicator size="large" color={colors.coralDark} />
          <Text style={styles.emptyText}>Loading recipes...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.stateBox}>
          <Text style={styles.errorText}>Could not load recipes.</Text>
          <Text style={styles.emptyText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={retryHandler}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      );
    }

    return (
      <Text style={styles.emptyText}>
        {activeTab === FAVORITES
          ? "No favorites yet. Tap the heart on a recipe to save it here."
          : "You haven't added any recipes yet."}
      </Text>
    );
  };

  const renderHeader = () => (
    <>
      <Text style={styles.kicker}>YOUR PERSONAL COLLECTION</Text>

      <Text style={styles.title}>
        My recipes <Text>📒</Text>
      </Text>

      <Text style={styles.subtitle}>
        All the lovely things you've cooked and saved.
      </Text>

      <Pressable
        style={styles.addButton}
        onPress={() => navigation.navigate("AddRecipe")}
      >
        <Text style={styles.addButtonText}>＋ Add new recipe</Text>
      </Pressable>

      <View style={styles.summary}>
        <View>
          <Text style={styles.summaryNumber}>
            {myRecipes.length}
          </Text>
          <Text style={styles.summaryLabel}>My recipes</Text>
        </View>

        <View style={styles.separator} />

        <View>
          <Text style={styles.summaryNumber}>{favoritesCount}</Text>
          <Text style={styles.summaryLabel}>Favorites</Text>
        </View>

      </View>

      <View style={styles.tabs}>
        <Pressable onPress={() => setActiveTab(MY_RECIPES)}>
          <Text style={activeTab === MY_RECIPES ? styles.activeTab : styles.tab}>
            My recipes
          </Text>
        </Pressable>
        <Pressable onPress={() => setActiveTab(FAVORITES)}>
          <Text style={activeTab === FAVORITES ? styles.activeTab : styles.tab}>
            Favorites
          </Text>
        </Pressable>
      </View>

      {activeTab === MY_RECIPES && myRecipes.length > 0 ? (
        <View style={styles.swipeHint}>
          <Ionicons name="hand-left-outline" size={14} color={colors.coralDark} />
          <Text style={styles.swipeHintText}>
            Tip: swipe a recipe to the left for quick edit or delete
          </Text>
        </View>
      ) : null}
    </>
  );




  // Unsaved recipes disappear from the list straight away
  const visibleFavorites = favoriteRecipes.filter((recipe) => isFavorite(recipe.id));

  const openRecipe = (recipeId) => navigation.navigate("RecipeDetails", { recipeId });

const renderRecipe = ({ item }) => activeTab === FAVORITES ? (
  <RecipeCard
    recipe={item}
    onPress={() => openRecipe(item.id)}
    onLongPress={() => setPlanRecipe(item)}
    horizontal
  />
) : (
  <SwipeableCard
    recipe={item}
    onPress={() =>
      navigation.navigate("RecipeDetails", {
        recipeId: item.id,
      })
    }
    onDelete={() => confirmDeleteHandler(item.id)}
    onEdit={() => navigation.navigate("AddRecipe", { recipeId: item.id, isEdit: true })}
    onLongPress={() => setPlanRecipe(item)}
    horizontal
  />
);




  return (
    <>
    <FlatList
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 35 }]}
      data={isLoading || error ? [] : activeTab === FAVORITES ? visibleFavorites : myRecipes}
      renderItem={renderRecipe}
      keyExtractor={(item) => String(item.id)}
      refreshControl={
        <RefreshControl
          refreshing={refreshing} onRefresh={refreshHandler}
           
        
        />
      }
      ListHeaderComponent={renderHeader}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={renderEmpty}
    />

    <AddToMealPlanModal
      visible={!!planRecipe}
      recipe={planRecipe}
      onClose={() => setPlanRecipe(null)}
    />
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20 },

  kicker: {
    color: colors.coralDark,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
  },

  title: {
    color: colors.text,
    fontSize: 27,
    fontWeight: "900",
    marginTop: 7,
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
    marginBottom: 19,
  },

  summary: {
    backgroundColor: colors.pinkSoft,
    borderRadius: 18,
    padding: 17,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  summaryNumber: {
    color: colors.text,
    fontSize: 21,
    fontWeight: "900",
    textAlign: "center",
  },

  summaryLabel: {
    color: colors.textSecondary,
    fontSize: 10,
    marginTop: 4,
  },

  separator: {
    width: 1,
    height: 34,
    backgroundColor: "#EACBD0",
  },

  tabs: {
    flexDirection: "row",
    marginVertical: 21,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },

  activeTab: {
    color: colors.coralDark,
    fontSize: 13,
    fontWeight: "900",
    paddingBottom: 11,
    borderBottomWidth: 2,
    borderColor: colors.coral,
    marginRight: 25,
  },

  tab: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: "700",
    paddingBottom: 11,
    marginRight: 25,
  },

  addButton: {
    backgroundColor: "#E9826B",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  stateBox: {
    alignItems: "center",
    marginTop: 25,
    gap: 8,
  },

  errorText: {
    color: "#D9534F",
    fontSize: 14,
    fontWeight: "800",
    textAlign: "center",
  },

  retryButton: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 14,
    backgroundColor: "#E9826B",
  },

  retryText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },

  swipeHint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.peachLight,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: -8,
    marginBottom: 14,
  },

  swipeHintText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: "600",
  },

  emptyText: {
    color: colors.textSecondary,
    fontSize: 13,
    textAlign: "center",
    marginTop: 25,
  },
});
