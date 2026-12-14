import { useState } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import colors from "../theme/colors";
import { mealPlanApi } from "../api";
import useAuth from "../contexts/auth-context/useAuth";
import { getErrorMessage } from "../utils/error.utils";
import { MEAL_TYPES, MEAL_TYPE_ICONS } from "../constants/mealTypes";
import { addDays, toDateKey, getDayName, formatLongDate } from "../utils/date.utils";

const DAYS_AHEAD = 14;

const getDayLabel = (index, date) => {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  return getDayName(date);
};

export default function AddToMealPlanModal({ visible, recipe, onClose, onAdded }) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  const today = new Date();
  const days = Array.from({ length: DAYS_AHEAD }, (_, index) => addDays(today, index));

  const [dayIndex, setDayIndex] = useState(0);
  const [mealType, setMealType] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const closeHandler = () => {
    setDayIndex(0);
    setMealType(null);
    onClose();
  };

  const saveHandler = async () => {
    const date = days[dayIndex];

    setIsSaving(true);
    try {
      await mealPlanApi.add(user.id, recipe.id, toDateKey(date), mealType);
      closeHandler();
      onAdded?.();
      Alert.alert(
        "Added to meal plan",
        `"${recipe.name}" is planned for ${mealType.toLowerCase()} on ${formatLongDate(date)}.`
      );
    } catch (error) {
      Alert.alert("Could not add to meal plan", getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={closeHandler}>
      <Pressable style={styles.backdrop} onPress={closeHandler} />

      <View style={[styles.sheet, { paddingBottom: insets.bottom + 20 }]}>
        <View style={styles.handle} />
        <Text style={styles.title}>Add to meal plan</Text>
        <Text numberOfLines={1} style={styles.recipeName}>{recipe?.name}</Text>

        <Text style={styles.label}>Day</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.days}>
          {days.map((date, index) => {
            const isActive = index === dayIndex;

            return (
              <Pressable
                key={toDateKey(date)}
                style={[styles.day, isActive && styles.active]}
                onPress={() => setDayIndex(index)}
              >
                <Text style={[styles.dayName, isActive && styles.activeText]}>
                  {getDayLabel(index, date)}
                </Text>
                <Text style={[styles.dayNumber, isActive && styles.activeText]}>
                  {date.getDate()}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.label}>Meal</Text>
        <View style={styles.mealTypes}>
          {MEAL_TYPES.map((type) => {
            const isActive = type === mealType;

            return (
              <Pressable
                key={type}
                style={[styles.mealType, isActive && styles.active]}
                onPress={() => setMealType(type)}
              >
                <Text style={[styles.mealTypeText, isActive && styles.activeText]}>
                  {MEAL_TYPE_ICONS[type]} {type}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={[styles.saveButton, (!mealType || isSaving) && styles.disabled]}
          onPress={saveHandler}
          disabled={!mealType || isSaving}
        >
          {isSaving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveText}>
              {mealType ? "Add to meal plan" : "Choose a meal"}
            </Text>
          )}
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "#00000055" },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  handle: {
    alignSelf: "center",
    width: 42,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.border,
    marginBottom: 16,
  },
  title: { color: colors.text, fontSize: 20, fontWeight: "900" },
  recipeName: { color: colors.textSecondary, fontSize: 13, marginTop: 4 },
  label: { color: colors.text, fontSize: 13, fontWeight: "800", marginTop: 20, marginBottom: 10 },
  days: { gap: 8 },
  day: {
    width: 64,
    alignItems: "center",
    paddingVertical: 9,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dayName: { color: colors.textSecondary, fontSize: 9, fontWeight: "800" },
  dayNumber: { color: colors.text, fontSize: 16, fontWeight: "900", marginTop: 4 },
  mealTypes: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  mealType: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  mealTypeText: { color: colors.text, fontSize: 12, fontWeight: "700" },
  active: { backgroundColor: colors.coral, borderColor: colors.coral },
  activeText: { color: "#FFFFFF" },
  saveButton: {
    backgroundColor: colors.coral,
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 24,
  },
  disabled: { opacity: 0.5 },
  saveText: { color: "#FFFFFF", fontSize: 14, fontWeight: "900" },
});
