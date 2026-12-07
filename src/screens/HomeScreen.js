import {
  View,
  Text,
  ScrollView,
  TextInput,
  Image,
  StyleSheet,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import ScreenHeader from "../components/ScreenHeader";
import SectionHeader from "../components/SectionHeader";
import CategoryCard from "../components/CategoryCard";
import RecipeCard from "../components/RecipeCard";
import colors from "../theme/colors";

const recipes = [
  {
    title: "Grilled Herb Salmon",
    time: "20 min",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1464917867415-1a1e7a7c7b1d?w=700",
  },
  {
    title: "Creamy Alfredo",
    time: "15 min",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=700",
  },
  {
    title: "Fresh Garden Bowl",
    time: "10 min",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
  },
];

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader />
      <Text style={styles.greeting}>Good morning! ☀️</Text>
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
          />
        </View>
        <Pressable style={styles.filter}>
          <Ionicons name="options-outline" size={21} color={colors.coralDark} />
        </Pressable>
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
        <View style={styles.categories}>
          <CategoryCard icon="🍳" label="Breakfast" tint="#FFF2E4" />
          <CategoryCard icon="🥗" label="Lunch" tint={colors.greenSoft} />
          <CategoryCard icon="🍲" label="Dinner" tint={colors.pinkSoft} />
          <CategoryCard icon="🧁" label="Desserts" tint={colors.lavenderSoft} />
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Popular Recipes" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.recipeList}
        >
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.title} {...recipe} />
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Your food diary" action="Today" />
        <View style={styles.diary}>
          <Text style={styles.diaryTitle}>A lovely start to your day 🌿</Text>
          <Text style={styles.diaryText}>
            Add your meals and keep track of your daily food journey.
          </Text>
        </View>
      </View>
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
  searchRow: { flexDirection: "row", gap: 9, marginBottom: 16 },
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
  filter: {
    width: 45,
    height: 44,
    borderRadius: 16,
    backgroundColor: colors.peachLight,
    alignItems: "center",
    justifyContent: "center",
  },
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
  diary: {
    padding: 15,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  diaryTitle: { color: colors.text, fontWeight: "800", fontSize: 13 },
  diaryText: {
    color: colors.textSecondary,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
});
