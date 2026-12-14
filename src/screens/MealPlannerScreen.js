import { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Image,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import SectionHeader from '../components/SectionHeader';
import colors from '../theme/colors';
import { mealPlanApi, shoppingListApi } from '../api';
import { getMissingIngredients } from '../utils/shopping.utils';
import useAuth from '../contexts/auth-context/useAuth';
import { getErrorMessage } from '../utils/error.utils';
import { getImageUri } from '../utils/file.utils';
import { MEAL_TYPES, MEAL_TYPE_ICONS, MEAL_TYPE_TINTS } from '../constants/mealTypes';
import {
  addDays,
  startOfWeek,
  getWeekDays,
  getDayName,
  getMonthTitle,
  formatLongDate,
  toDateKey,
  isToday,
} from '../utils/date.utils';

export default function MealPlannerScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [isAddingToList, setIsAddingToList] = useState(false);

  const weekDays = getWeekDays(weekStart);

  // All meals of the visible week, so every day can show a dot
  const fetchMeals = async () => {
    setError(null);
    try {
      const data = await mealPlanApi.getBetween(
        user.id,
        toDateKey(weekStart),
        toDateKey(addDays(weekStart, 6))
      );
      setMeals(data);
    } catch (err) {
      console.error('Failed to fetch meal plan:', getErrorMessage(err));
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchMeals();
    }, [user?.id, weekStart])
  );

  const refreshHandler = async () => {
    setRefreshing(true);
    await fetchMeals();
    setRefreshing(false);
  };

  const retryHandler = () => {
    setIsLoading(true);
    fetchMeals();
  };

  const changeWeekHandler = (direction) => {
    const newWeekStart = addDays(weekStart, direction * 7);

    setIsLoading(true);
    setWeekStart(newWeekStart);
    // Keep the same day of the week selected
    setSelectedDate(addDays(selectedDate, direction * 7));
  };

  const todayHandler = () => {
    setIsLoading(true);
    setWeekStart(startOfWeek(new Date()));
    setSelectedDate(new Date());
  };

  const removeMealHandler = (meal) => {
    Alert.alert(
      'Remove meal',
      `Remove "${meal.recipe.name}" from your ${meal.meal_type.toLowerCase()}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              await mealPlanApi.remove(meal.id);
              setMeals((prev) => prev.filter((item) => item.id !== meal.id));
            } catch (err) {
              Alert.alert('Could not remove meal', getErrorMessage(err));
            }
          },
        },
      ]
    );
  };

  // Put the ingredients of every meal planned this week on the shopping list
  const addWeekToListHandler = async () => {
    setIsAddingToList(true);
    try {
      const currentItems = await shoppingListApi.getAll(user.id);
      const missing = getMissingIngredients(meals, currentItems);

      if (!missing.length) {
        Alert.alert('Shopping list', 'All ingredients of this week are already on your list.');
        return;
      }

      await shoppingListApi.addMany(user.id, missing);
      Alert.alert(
        'Added to shopping list',
        `${missing.length} ${missing.length === 1 ? 'ingredient was' : 'ingredients were'} added to your list.`,
        [
          { text: 'OK' },
          { text: 'Open list', onPress: () => navigation.navigate('ShoppingList') },
        ]
      );
    } catch (err) {
      Alert.alert('Could not update shopping list', getErrorMessage(err));
    } finally {
      setIsAddingToList(false);
    }
  };

  const selectedKey = toDateKey(selectedDate);
  const dayMeals = meals.filter((meal) => meal.planned_date === selectedKey);
  const daysWithMeals = new Set(meals.map((meal) => meal.planned_date));

  const renderMeals = () => {
    if (isLoading) {
      return <ActivityIndicator size="large" color={colors.coralDark} style={styles.stateBox} />;
    }

    if (error) {
      return (
        <View style={styles.stateBox}>
          <Text style={styles.errorText}>Could not load your meal plan.</Text>
          <Text style={styles.stateText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={retryHandler}>
            <Text style={styles.retryText}>Try again</Text>
          </Pressable>
        </View>
      );
    }

    // Every meal of the day has its own section, also when nothing is planned
    return (
      <>
        {!dayMeals.length ? (
          <Text style={styles.dayHint}>
            Nothing planned yet. Open a recipe and tap "Add to meal plan".
          </Text>
        ) : null}

        {MEAL_TYPES.map((type) => {
          const typeMeals = dayMeals.filter((meal) => meal.meal_type === type);

          return (
            <View key={type} style={[styles.mealSection, { backgroundColor: MEAL_TYPE_TINTS[type] }]}>
              <View style={styles.mealSectionHead}>
                <Text style={styles.mealSectionTitle}>
                  {MEAL_TYPE_ICONS[type]}  {type}
                </Text>
                <Pressable
                  onPress={() =>
                    navigation.navigate('Discover', {
                      search: '',
                      category: 'All',
                      planFor: { date: selectedKey, mealType: type },
                    })
                  }
                  hitSlop={8}
                >
                  <Text style={styles.mealSectionAdd}>＋ Add</Text>
                </Pressable>
              </View>

              {typeMeals.length ? (
                typeMeals.map(renderMeal)
              ) : (
                <Text style={styles.emptyMeal}>No {type.toLowerCase()} planned</Text>
              )}
            </View>
          );
        })}
      </>
    );
  };

  const renderMeal = (meal) => (
      <Pressable
        key={meal.id}
        style={styles.mealCard}
        onPress={() => navigation.navigate('RecipeDetails', { recipeId: meal.recipe.id })}
      >
        {meal.recipe.image_url ? (
          <Image source={{ uri: getImageUri(meal.recipe.image_url) }} style={styles.mealImage} />
        ) : (
          <View style={[styles.mealIcon, { backgroundColor: MEAL_TYPE_TINTS[meal.meal_type] }]}>
            <Text style={styles.emoji}>{MEAL_TYPE_ICONS[meal.meal_type]}</Text>
          </View>
        )}

        <View style={styles.mealInfo}>
          {meal.recipe.category ? (
            <Text style={styles.type}>{meal.recipe.category.toUpperCase()}</Text>
          ) : null}
          <Text numberOfLines={1} style={styles.mealName}>{meal.recipe.name}</Text>
          {meal.recipe.prep_time ? (
            <Text style={styles.time}>
              <Ionicons name="time-outline" size={12} /> {meal.recipe.prep_time} min
            </Text>
          ) : null}
        </View>

        <Pressable onPress={() => removeMealHandler(meal)} hitSlop={8}>
          <Ionicons name="trash-outline" size={19} color={colors.textSecondary} />
        </Pressable>
      </Pressable>
  );

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refreshHandler} />}
      showsVerticalScrollIndicator={false}
    >
      <ScreenHeader
        title="Meal Planner"
        subtitle="A DELICIOUS WEEK AHEAD"
        rightText="Today"
        onRightPress={todayHandler}
      />

      <View style={styles.weekCard}>
        <View style={styles.weekHead}>
          <Text style={styles.month}>{getMonthTitle(selectedDate)}</Text>
          <View style={styles.weekArrows}>
            <Pressable onPress={() => changeWeekHandler(-1)} hitSlop={8}>
              <Ionicons name="chevron-back" size={21} color={colors.coral} />
            </Pressable>
            <Pressable onPress={() => changeWeekHandler(1)} hitSlop={8}>
              <Ionicons name="chevron-forward" size={21} color={colors.coral} />
            </Pressable>
          </View>
        </View>

        <View style={styles.days}>
          {weekDays.map((day) => {
            const key = toDateKey(day);
            const isActive = key === selectedKey;

            return (
              <Pressable
                key={key}
                style={[styles.day, isActive && styles.activeDay]}
                onPress={() => setSelectedDate(day)}
              >
                <Text style={[styles.dayName, isActive && styles.activeText, isToday(day) && !isActive && styles.todayText]}>
                  {getDayName(day)}
                </Text>
                <Text style={[styles.dayNumber, isActive && styles.activeText]}>
                  {day.getDate()}
                </Text>
                <View style={[styles.dot, daysWithMeals.has(key) && (isActive ? styles.dotActive : styles.dotVisible)]} />
              </Pressable>
            );
          })}
        </View>
      </View>

      {!isLoading && !error && meals.length > 0 ? (
        <Pressable
          style={styles.listButton}
          onPress={addWeekToListHandler}
          disabled={isAddingToList}
        >
          {isAddingToList ? (
            <ActivityIndicator size="small" color={colors.coralDark} />
          ) : (
            <Text style={styles.listButtonText}>🛒  Add this week's ingredients to the shopping list</Text>
          )}
        </Pressable>
      ) : null}

      <SectionHeader title={isToday(selectedDate) ? "Today's meals" : formatLongDate(selectedDate)} />
      {renderMeals()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 17, paddingBottom: 30 },
  weekCard: { backgroundColor: colors.surface, borderRadius: 21, borderWidth: 1, borderColor: colors.border, padding: 15, marginBottom: 24 },
  weekHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  month: { color: colors.text, fontSize: 15, fontWeight: '800' },
  weekArrows: { flexDirection: 'row', gap: 18 },
  days: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { alignItems: 'center', paddingVertical: 8, paddingHorizontal: 7, borderRadius: 13 },
  activeDay: { backgroundColor: colors.coral },
  dayName: { color: colors.textSecondary, fontSize: 8, fontWeight: '800' },
  todayText: { color: colors.coralDark },
  dayNumber: { color: colors.text, fontSize: 14, fontWeight: '900', marginTop: 6 },
  activeText: { color: '#FFFFFF' },
  dot: { width: 5, height: 5, borderRadius: 3, marginTop: 5, backgroundColor: 'transparent' },
  dotVisible: { backgroundColor: colors.coral },
  dotActive: { backgroundColor: '#FFFFFF' },
  listButton: {
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.coral,
    backgroundColor: colors.surface,
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginTop: -10,
    marginBottom: 22,
  },
  listButtonText: { color: colors.coralDark, fontSize: 12, fontWeight: '800' },
  dayHint: { color: colors.textSecondary, fontSize: 11, marginTop: -4, marginBottom: 12 },
  mealSection: { borderRadius: 19, padding: 12, marginBottom: 12 },
  mealSectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  mealSectionTitle: { color: colors.text, fontSize: 15, fontWeight: '900' },
  mealSectionAdd: { color: colors.coralDark, fontSize: 12, fontWeight: '800' },
  emptyMeal: { color: colors.textSecondary, fontSize: 11, fontStyle: 'italic', paddingVertical: 4 },
  mealCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 16, padding: 9, marginTop: 4 },
  mealImage: { width: 52, height: 52, borderRadius: 13, backgroundColor: colors.surfaceSoft },
  mealIcon: { width: 52, height: 52, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 27 },
  mealInfo: { flex: 1, marginLeft: 12, marginRight: 8 },
  type: { color: colors.coral, fontSize: 8, fontWeight: '900', letterSpacing: 0.8 },
  mealName: { color: colors.text, fontSize: 13, fontWeight: '800', marginTop: 4 },
  time: { color: colors.textSecondary, fontSize: 10, marginTop: 5 },
  stateBox: { alignItems: 'center', paddingVertical: 20, gap: 8 },
  stateText: { color: colors.textSecondary, fontSize: 12, textAlign: 'center' },
  errorText: { color: '#D9534F', fontSize: 13, fontWeight: '800', textAlign: 'center' },
  retryButton: { backgroundColor: colors.coral, borderRadius: 14, paddingVertical: 9, paddingHorizontal: 20 },
  retryText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
});
