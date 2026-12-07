import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Image,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import { getErrorMessage } from "../utils/error.utils";
import { recipeApi } from "../api";
import colors from "../theme/colors";

const parseList = (value) => {
  if (!value) return [];

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);

      if (Array.isArray(parsed)) {
        return parsed.flat(Infinity);
      }
    } catch {
    }

    return value.split("\n").filter(Boolean);
  }

  return Array.isArray(value) ? value.flat(Infinity) : [];
};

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

  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    const fetchRecipe = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await recipeApi.getOne(recipeId);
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

  const ingredients = parseList(recipe.ingredients);

  const instructions = parseList(recipe.instructions);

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
            source={{ uri: recipe.image_url }}
            style={styles.coverImage}
            resizeMode="cover"
          />
        ) : (
          <Text style={styles.coverEmoji}>🥞</Text>
        )}
        {/* TODO: favorites are not implemented yet */}
        {/* <View style={[styles.coverHeart, { top: insets.top + 8 }]}>
          <Text style={styles.heart}>♡</Text>
        </View> */}
      </View>
      <View style={styles.body}>
        {recipe.category ? (
          <Text style={styles.category}>
            {recipe.category.toUpperCase()}
            {/* TODO: show when "Share with community" is saved to the database */}
            {/* {recipe.is_shared ? " · COMMUNITY RECIPE" : ""} */}
          </Text>
        ) : null}
        <Text style={styles.title}>{recipe?.name}</Text>
        <Text style={styles.description}>{recipe?.description}</Text>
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
          {/* TODO: show when recipes have a rating */}
          {/* <View style={styles.stat}>
            <Text style={styles.statEmoji}>★</Text>
            <Text style={styles.statValue}>{recipe?.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View> */}
        </View>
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

{/* TODO: enable when the meal planner is implemented */}
{/* <Pressable
  style={styles.addButton}
  onPress={() => {
    // Meal Planner
  }}
>
  <Text style={styles.addButtonText}>＋ Add to meal plan</Text>
</Pressable> */}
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
  coverHeart: {
    position: "absolute",
    right: 20,
    top: 48,
    backgroundColor: "#FFFFFF",
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  heart: { color: colors.primaryDark, fontSize: 26 },
  body: {
    padding: 22,
    paddingBottom: 40,
    marginTop: -18,
    backgroundColor: colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  category: {
    color: colors.primaryDark,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
  },
  title: { color: colors.text, fontSize: 27, fontWeight: "900", marginTop: 8 },
  description: {
    color: colors.muted,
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
  statEmoji: { fontSize: 19, color: colors.primaryDark },
  statValue: {
    color: colors.text,
    fontWeight: "900",
    fontSize: 13,
    marginTop: 5,
  },
  statLabel: { color: colors.muted, fontSize: 10, marginTop: 2 },
  section: {
    color: colors.text,
    fontSize: 19,
    fontWeight: "900",
    marginTop: 8,
    marginBottom: 13,
  },
  small: { color: colors.muted, fontSize: 11, fontWeight: "500" },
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
    color: colors.primaryDark,
    fontWeight: "900",
    fontSize: 14,
    marginRight: 14,
  },
  stepText: { color: colors.muted, fontSize: 13, lineHeight: 19, flex: 1 },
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
