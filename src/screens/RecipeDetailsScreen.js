import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Image,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState, useEffect, useRef, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getErrorMessage } from "../utils/error.utils";
import { recipeApi, ratingApi } from "../api";
import { parseLink } from "../utils/list.utils";
import colors from "../theme/colors";
import { getImageUri } from "../utils/file.utils";
import { Ionicons } from "@expo/vector-icons";
import useFavorites from "../contexts/favorites-context/useFavorites";
import useAuth from "../contexts/auth-context/useAuth";
import AddToMealPlanModal from "../components/AddToMealPlanModal";
import { getRatingSummary, formatRating } from "../utils/rating.utils";

const STARS = [1, 2, 3, 4, 5];

const cleanStep = (step) => {
  const text =
    typeof step === "string"
      ? step
      : step.description || step.text || step.step || "";

  return String(text)
    .replace(/^\s*\d+[\.\):\-]\s*/, "")
    .trim();
};

export default function RecipeDetailsScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();

  const { recipeId } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();
  const { user } = useAuth();

  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [isPlanOpen, setIsPlanOpen] = useState(false);

  useEffect(() => {
    let isActive = true;

    const fetchRecipe = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await recipeApi.getById(recipeId);
        if (!isActive) return;
        if (data) {
          setRecipe(data);
        } else {
          setError("Recipe not found");
        }
      } catch (err) {
        if (isActive) setError(getErrorMessage(err));
      } finally {
        if (isActive) setIsLoading(false);
      }
    };

    fetchRecipe();

    return () => {
      isActive = false;
    };
  }, [recipeId, reloadKey]);

  // Load the recipe again when coming back from the edit screen
  const hasFocused = useRef(false);

  useFocusEffect(
    useCallback(() => {
      if (hasFocused.current) {
        setReloadKey((prev) => prev + 1);
      }
      hasFocused.current = true;
    }, [])
  );

  if (isLoading) {
    return (
      <View style={[styles.body, { paddingTop: insets.top + 22 }]}>
        <Text style={styles.description}>Loading recipe...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.body, { paddingTop: insets.top + 22 }]}>
        <Text style={styles.description}>{error}</Text>
        <Text
          style={styles.back}
          onPress={() => setReloadKey((prev) => prev + 1)}
        >
          Try again
        </Text>
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={[styles.body, { paddingTop: insets.top + 22 }]}>
        <Text style={styles.description}>Recipe not found.</Text>
      </View>
    );
  }

  const ingredients = parseLink(recipe.ingredients);

  const ratings = recipe.ratings ?? [];
  const rating = getRatingSummary(ratings);
  const myStars = ratings.find((item) => item.user_id === user.id)?.stars ?? 0;
  const isOwner = recipe.user_id === user.id;

  // Tap a star to rate, tap the same star again to remove the rating
  const rateHandler = async (stars) => {
    const oldRatings = ratings;
    const otherRatings = ratings.filter((item) => item.user_id !== user.id);
    const isRemoving = stars === myStars;

    setRecipe((prev) => ({
      ...prev,
      ratings: isRemoving ? otherRatings : [...otherRatings, { user_id: user.id, stars }],
    }));

    try {
      if (isRemoving) {
        await ratingApi.remove(user.id, recipe.id);
      } else {
        await ratingApi.rate(user.id, recipe.id, stars);
      }
    } catch (err) {
      setRecipe((prev) => ({ ...prev, ratings: oldRatings }));
      Alert.alert("Could not save your rating", getErrorMessage(err));
    }
  };

  const instructions = parseLink(recipe.instructions);

  const editHandler = () => {
    navigation.navigate("AddRecipe", { recipeId: recipe.id, isEdit: true });
  };

  const deleteHandler = () => {
    Alert.alert(
      "Delete recipe",
      `Are you sure you want to delete "${recipe.name}"? This cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await recipeApi.remove(recipe.id);
              navigation.goBack();
              Alert.alert("Recipe deleted", `"${recipe.name}" was deleted successfully.`);
            } catch (err) {
              Alert.alert("Delete failed", getErrorMessage(err));
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingBottom: insets.bottom }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.cover}>
        <Pressable
          style={[styles.backButton, { top: insets.top + 8 }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>‹</Text>
        </Pressable>
        {/* <Text style={{ color: colors.text, fontSize: 34 }}>‹</Text>
        </Pressable> */}
        {recipe.image_url ? (
          <Image
            source={{ uri: getImageUri(recipe.image_url) }}
            style={styles.coverImage}
            resizeMode="cover"
          />
        ) : (
          <Text style={styles.coverEmoji}>🥞</Text>
        )}
        <View style={[styles.coverActions, { top: insets.top + 8 }]}>
          <Pressable style={styles.coverButton} onPress={() => toggleFavorite(recipe.id)}>
            <Ionicons
              name={isFavorite(recipe.id) ? "heart" : "heart-outline"}
              size={24}
              color={colors.coralDark}
            />
          </Pressable>
        </View>
      </View>
      <View style={styles.body}>
        {recipe.category ? (
          <Text style={styles.category}>
            {recipe.category.toUpperCase()}
            {recipe.is_shared ? " · COMMUNITY RECIPE" : ""}
          </Text>
        ) : null}
        <Text style={styles.title}>{recipe?.name}</Text>
        <Text style={styles.description}>{recipe?.description}</Text>

        {/* Only the owner can edit or delete the recipe */}
        {isOwner ? (
          <View style={styles.ownerActions}>
            <Pressable style={styles.ownerButton} onPress={editHandler}>
              <Ionicons name="create-outline" size={17} color={colors.text} />
              <Text style={styles.ownerButtonText}>Edit</Text>
            </Pressable>
            <Pressable style={[styles.ownerButton, styles.deleteButton]} onPress={deleteHandler}>
              <Ionicons name="trash-outline" size={17} color={colors.coralDark} />
              <Text style={[styles.ownerButtonText, styles.deleteButtonText]}>Delete</Text>
            </Pressable>
          </View>
        ) : null}
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statEmoji}>⏱</Text>
            <Text style={styles.statValue}>{recipe?.prep_time} min</Text>
            <Text style={styles.statLabel}>Time</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statEmoji}>🍽</Text>
            <Text style={styles.statValue}>{recipe?.servings}</Text>
            <Text style={styles.statLabel}>Servings</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statEmoji}>★</Text>
            <Text style={styles.statValue}>
              {rating.count ? formatRating(rating.average) : "–"}
            </Text>
            <Text style={styles.statLabel}>
              {rating.count === 0
                ? "No ratings yet"
                : rating.count === 1
                  ? "1 rating"
                  : `${rating.count} ratings`}
            </Text>
          </View>
        </View>

        {!isOwner ? (
          <View style={styles.rateBox}>
            <Text style={styles.rateTitle}>
              {myStars ? "Your rating" : "Rate this recipe"}
            </Text>
            <View style={styles.rateStars}>
              {STARS.map((stars) => (
                <Pressable key={stars} onPress={() => rateHandler(stars)} hitSlop={6}>
                  <Ionicons
                    name={stars <= myStars ? "star" : "star-outline"}
                    size={30}
                    color={colors.yellow}
                  />
                </Pressable>
              ))}
            </View>
            {myStars ? (
              <Text style={styles.rateHint}>Tap the same star again to remove your rating</Text>
            ) : null}
          </View>
        ) : null}
        <Text style={styles.section}>
          Ingredients{" "}
          <Text style={styles.small}>({ingredients.length} items)</Text>
        </Text>

        {ingredients.map((item, index) => {
          const ingredient =
            typeof item === "string"
              ? item
              : item?.name || item?.ingredient || item?.item || "";

          return (
            <View key={index} style={styles.ingredient}>
              <View style={styles.dot} />
              <Text style={styles.ingredientText}>{ingredient}</Text>
            </View>
          );
        })}

        <Text style={styles.section}>Cooking instructions</Text>

        {instructions.map((step, index) => (
          <View key={index} style={styles.step}>
            <Text style={styles.stepNumber}>
              {String(index + 1).padStart(2, "0")}
            </Text>
            <Text style={styles.stepText}>{cleanStep(step)}</Text>
          </View>
        ))}

        <Pressable style={styles.addButton} onPress={() => setIsPlanOpen(true)}>
          <Text style={styles.addButtonText}>＋ Add to meal plan</Text>
        </Pressable>

        <AddToMealPlanModal
          visible={isPlanOpen}
          recipe={recipe}
          onClose={() => setIsPlanOpen(false)}
          // Go back to the list the recipe was opened from
          onAdded={() => navigation.goBack()}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  cover: {
    height: 285,
    backgroundColor: "#F8E2D6",
    alignItems: "center",
    justifyContent: "center",
  },
  coverImage: {
  width: "100%",
  height: "100%",
},
  backButton: {
    position: "absolute",
    top: 48,
    left: 20,
    zIndex: 10,
    elevation: 10,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  backButtonText: {
    color: colors.text,
    fontSize: 32,
    lineHeight: 36,
    marginTop: -3,
  },
  coverEmoji: { fontSize: 130 },
  ownerActions: { flexDirection: "row", gap: 10, marginTop: 14 },
  ownerButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  ownerButtonText: { color: colors.text, fontSize: 13, fontWeight: "800" },
  deleteButton: { borderColor: "#F3C4BB", backgroundColor: colors.pinkSoft },
  deleteButtonText: { color: colors.coralDark },
  coverActions: {
    position: "absolute",
    right: 20,
    flexDirection: "row",
    gap: 10,
    zIndex: 1,
  },
  coverButton: {
    backgroundColor: "#FFFFFF",
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    padding: 22,
    paddingBottom: 40,
    marginTop: -18,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  category: {
    color: colors.coralDark,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
  },
  title: { color: colors.text, fontSize: 27, fontWeight: "900", marginTop: 8 },
  description: {
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
  },
  stats: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 15,
    justifyContent: "space-around",
    marginVertical: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  stat: { alignItems: "center" },
  rateBox: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 15,
    marginTop: -8,
    marginBottom: 22,
  },
  rateTitle: { color: colors.text, fontSize: 13, fontWeight: "800", marginBottom: 9 },
  rateStars: { flexDirection: "row", gap: 10 },
  rateHint: { color: colors.textSecondary, fontSize: 10, marginTop: 8 },
  statEmoji: { fontSize: 19, color: colors.coralDark },
  statValue: {
    color: colors.text,
    fontWeight: "900",
    fontSize: 13,
    marginTop: 5,
  },
  statLabel: { color: colors.textSecondary, fontSize: 10, marginTop: 2 },
  section: {
    color: colors.text,
    fontSize: 19,
    fontWeight: "900",
    marginTop: 8,
    marginBottom: 13,
  },
  small: { color: colors.textSecondary, fontSize: 11, fontWeight: "500" },
  ingredient: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.peach,
    marginRight: 12,
  },
  ingredientText: { color: colors.text, fontSize: 13 },
  step: { flexDirection: "row", paddingVertical: 12 },
  stepNumber: {
    color: colors.coralDark,
    fontWeight: "900",
    fontSize: 14,
    marginRight: 14,
  },
  stepText: { color: colors.textSecondary, fontSize: 13, lineHeight: 19, flex: 1 },
addButton: {
  backgroundColor: "#C96F55",
  borderRadius: 16,
  paddingVertical: 18,
  paddingHorizontal: 20,
  alignItems: "center",
  justifyContent: "center",
  marginTop: 24,
  marginBottom: 30,
  minHeight: 58,
  width: "100%",
},

addButtonText: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "900",
  letterSpacing: 0.3,
},
});
