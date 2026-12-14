import { View, Text, Image, StyleSheet, TouchableOpacity, Pressable, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";
import { getImageUri } from "../utils/file.utils";
import Animated from "react-native-reanimated";
import useFavorites from "../contexts/favorites-context/useFavorites";
import { getRatingSummary, formatRating } from "../utils/rating.utils";

export default function RecipeCard({
  recipe,
  onPress,
  onLongPress,
  // Meal planner "choose a recipe" mode: a button that adds the recipe
  onAdd,
  isAdding = false,
  horizontal = false,
  style,
}) {

  const { isFavorite, toggleFavorite } = useFavorites();

  if (!recipe) return null;

  const favorite = isFavorite(recipe.id);
  const rating = getRatingSummary(recipe.ratings);

  const heart = (
    <Pressable
      style={[styles.favorite, horizontal && styles.favoriteInline]}
      onPress={() => toggleFavorite(recipe.id)}
      hitSlop={8}
    >
      <Ionicons
        name={favorite ? "heart" : "heart-outline"}
        size={17}
        color={favorite ? colors.coralDark : colors.text}
      />
    </Pressable>
  );

return (
  <Animated.View style={style}>
    <TouchableOpacity
      style={{ flex: 1 }}
      activeOpacity={0.85}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={350}
    >
      <View style={[styles.card, horizontal && styles.horizontal]}>
        <View style={styles.imageWrap}>
          <Image
            source={{ uri: getImageUri(recipe.image_url) }}
            style={[styles.image, horizontal && styles.horizontalImage]}
          />

          {!horizontal && heart}
        </View>

        <View style={styles.info}>
          {recipe.category ? (
            <Text style={styles.category}>
              {recipe.category.toUpperCase()}
            </Text>
          ) : null}

          <Text numberOfLines={1} style={styles.title}>
            {recipe.title || recipe.name}
          </Text>

          <View style={styles.meta}>
            <Text style={styles.metaText}>
              <Ionicons name="time-outline" size={12} />{" "}
              {recipe.time || (recipe.prep_time ? `${recipe.prep_time} min` : "")}
            </Text>
            {rating.count > 0 ? (
              <Text style={styles.rating}>★ {formatRating(rating.average)}</Text>
            ) : (
              <Text style={styles.noRating}>No ratings</Text>
            )}
          </View>
        </View>

        {horizontal && !onAdd && heart}

        {onAdd ? (
          <Pressable
            style={styles.addButton}
            onPress={onAdd}
            disabled={isAdding}
            hitSlop={8}
            accessibilityLabel="Add to meal plan"
          >
            {isAdding ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Ionicons name="add" size={20} color="#FFFFFF" />
            )}
          </Pressable>
        ) : null}
      </View>
    </TouchableOpacity>
  </Animated.View>
);

}

const styles = StyleSheet.create({
  card: {
    width: 174,
    backgroundColor: colors.surface,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  imageWrap: { position: "relative" },
  image: { width: "100%", height: 112, backgroundColor: colors.surfaceSoft },
  favorite: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: "#FFFFFFE8",
    alignItems: "center",
    justifyContent: "center",
  },
  favoriteInline: {
    position: "relative",
    top: 0,
    right: 0,
    marginRight: 6,
    backgroundColor: colors.surfaceSoft,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.coral,
    marginRight: 6,
  },
  horizontal: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    marginBottom: 10,
  },
  horizontalImage: { width: 102, height: 94, borderRadius: 13 },
  info: { padding: 9, flex: 1 },
  category: {
    color: colors.coral,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.7,
    marginBottom: 4,
  },
  title: { color: colors.text, fontSize: 12, fontWeight: "800" },
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 7,
  },
  metaText: { color: colors.textSecondary, fontSize: 10 },
  noRating: { color: colors.textSecondary, fontSize: 9, fontStyle: "italic" },
  rating: {
    color: colors.text,
    backgroundColor: "#FFF5E3",
    overflow: "hidden",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 3,
    fontSize: 10,
    fontWeight: "800",
  },
});
