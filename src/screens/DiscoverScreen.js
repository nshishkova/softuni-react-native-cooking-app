import { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import RecipeCard from '../components/RecipeCard';
import colors from '../theme/colors';
import { recipeApi } from '../api';
import { getErrorMessage } from '../utils/error.utils';
import { CATEGORIES, CATEGORY_ICONS } from '../constants/categories';

const ALL = 'All';

export default function DiscoverScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();

  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(ALL);

  // Search text or category sent from the Home screen
  useEffect(() => {
    if (!route.params) return;

    setSearch(route.params.search ?? '');
    setCategory(route.params.category ?? ALL);
  }, [route.params]);

  const fetchRecipes = async () => {
    setError(null);
    try {
      // All recipes shared with the community
      const data = await recipeApi.getShared();
      setRecipes(data);
    } catch (err) {
      console.error('Failed to fetch recipes:', getErrorMessage(err));
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchRecipes();
    }, [])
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

  // Filter by recipe name and by category
  const searchText = search.trim().toLowerCase();
  const filteredRecipes = recipes.filter((recipe) => {
    const matchesCategory = category === ALL || recipe.category === category;
    const matchesSearch =
      !searchText || recipe.name?.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  const renderHeader = () => (
    <>
      <ScreenHeader title="Discover" subtitle="FIND YOUR NEXT FAVORITE" />
      <Text style={styles.heading}>What are you craving?</Text>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color={colors.textSecondary} />
        <TextInput
          placeholder="Search recipes..."
          placeholderTextColor={colors.textSecondary}
          style={styles.search}
          value={search}
          onChangeText={setSearch}
          autoCorrect={false}
          returnKeyType="search"
        />
        {search ? (
          <Pressable onPress={() => setSearch('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
        keyboardShouldPersistTaps="handled"
      >
        {[ALL, ...CATEGORIES].map((item) => {
          const isActive = item === category;

          return (
            <Pressable
              key={item}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => setCategory(item)}
            >
              <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                {CATEGORY_ICONS[item] ? `${CATEGORY_ICONS[item]} ` : ''}
                {item}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {!isLoading && !error ? (
        <Text style={styles.resultsText}>
          {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
        </Text>
      ) : null}
    </>
  );

  const renderEmpty = () => {
    if (isLoading) {
      return <ActivityIndicator size="large" color={colors.coralDark} style={styles.stateBox} />;
    }

    if (error) {
      return (
        <View style={styles.stateBox}>
          <Text style={styles.errorText}>Could not load recipes.</Text>
          <Text style={styles.stateText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={retryHandler}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      );
    }

    return (
      <Text style={[styles.stateText, styles.stateBox]}>
        {recipes.length ? 'No recipes match your search.' : 'No shared recipes yet.'}
      </Text>
    );
  };

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
      data={isLoading || error ? [] : filteredRecipes}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <RecipeCard
          recipe={item}
          horizontal
          onPress={() => navigation.navigate('RecipeDetails', { recipeId: item.id })}
        />
      )}
      ListHeaderComponent={renderHeader()}
      ListEmptyComponent={renderEmpty}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refreshHandler} />}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 17, paddingBottom: 30 },
  heading: { color: colors.text, fontSize: 20, fontWeight: '900', marginBottom: 12 },
  searchBox: {
    height: 45,
    borderRadius: 23,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 13,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  search: { flex: 1, paddingLeft: 8, color: colors.text, fontSize: 12 },
  categories: { gap: 8, paddingBottom: 4, marginBottom: 14 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.coral, borderColor: colors.coral },
  chipText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  chipTextActive: { color: '#FFFFFF' },
  resultsText: { color: colors.textSecondary, fontSize: 11, marginBottom: 10 },
  stateBox: { alignItems: 'center', paddingVertical: 25, gap: 8 },
  stateText: { color: colors.textSecondary, fontSize: 12, textAlign: 'center' },
  errorText: { color: '#D9534F', fontSize: 13, fontWeight: '800', textAlign: 'center' },
  retryButton: {
    backgroundColor: colors.coral,
    borderRadius: 14,
    paddingVertical: 9,
    paddingHorizontal: 20,
  },
  retryText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
});
