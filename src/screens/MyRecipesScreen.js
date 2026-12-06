
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  RefreshControl,
} from "react-native";
import { useState, useEffect, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { FlatList } from "react-native-gesture-handler";
import colors from "../theme/colors";
import { recipeApi } from "../api";
import SwipeableCard from "../components/SwipeableCard";

// Temporary example data
const recipes = [
  {
    id: "1",
    title: "Creamy tomato pasta",
    category: "DINNER",
    time: "30 min",
    emoji: "🍝",
    background: "#FCE8D8",
  },
  {
    id: "2",
    title: "Peach overnight oats",
    category: "BREAKFAST",
    time: "10 min",
    emoji: "🥣",
    background: "#F8EBCF",
  },
  {
    id: "3",
    title: "Chocolate banana bites",
    category: "DESSERT",
    time: "15 min",
    emoji: "🍌",
    background: "#EADFD9",
  },
  {
    id: "4",
    title: "Green goddess salad",
    category: "LUNCH",
    time: "18 min",
    emoji: "🥬",
    background: "#E8F0DF",
  },
];

export default function MyRecipesScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const [myRecipes, setMyRecipes] = useState(recipes);

  useEffect(() => {
    refreshHandler();
  }, []);

  useFocusEffect(
    useCallback(() => {
      refreshHandler();
    }, [])
  );

  const refreshHandler = async () => {
    setRefreshing(true);
    try {
      const data = await recipeApi.getAll();
      setMyRecipes(data);
    } catch (error) {
      console.error("Failed to fetch recipes:", error);
    } 
      setRefreshing(false);
  };

  const deleteRecipeHandler = async (recipeId) => {
    try {
      await recipeApi.remove(recipeId);
      setMyRecipes((prevRecipes) => prevRecipes.filter((recipe) => recipe.id !== recipeId)); 
    } catch (error) {
      console.error("Failed to delete recipe:", error);
    }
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
          <Text style={styles.summaryNumber}>08</Text>
          <Text style={styles.summaryLabel}>Favorites</Text>
        </View>

        <View style={styles.separator} />

        <View>
          <Text style={styles.summaryNumber}>05</Text>
          <Text style={styles.summaryLabel}>Categories</Text>
        </View>
      </View>

      <View style={styles.tabs}>
        <Text style={styles.activeTab}>My recipes</Text>
        <Text style={styles.tab}>Favorites</Text>
      </View>
    </>
  );




const renderRecipe = ({ item }) => (
  <SwipeableCard
    recipe={item}
    onPress={() =>
      navigation.navigate("RecipeDetails", {
        recipeId: item.id,
      })
    }
    onDelete={() => deleteRecipeHandler(item.id)}
    onEdit={() => navigation.navigate("AddRecipe", { recipeId: item.id, isEdit: true })}
    horizontal
  />
);




  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={myRecipes}
      renderItem={renderRecipe}
      keyExtractor={(item) => String(item.id)}
      refreshControl={
        <RefreshControl
          refreshing={refreshing} onRefresh={refreshHandler}
           
        
        />
      }
      ListHeaderComponent={renderHeader}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={
        <Text style={styles.emptyText}>
          You haven't added any recipes yet.
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 58, paddingBottom: 35 },

  kicker: {
    color: colors.primaryDark,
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
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
    marginBottom: 19,
  },

  summary: {
    backgroundColor: colors.softPink,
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
    color: colors.muted,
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
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: "900",
    paddingBottom: 11,
    borderBottomWidth: 2,
    borderColor: colors.primary,
    marginRight: 25,
  },

  tab: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    paddingBottom: 11,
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

  emptyText: {
    color: colors.muted,
    fontSize: 13,
    textAlign: "center",
    marginTop: 25,
  },
});
