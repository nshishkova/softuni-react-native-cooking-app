import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import SectionHeader from '../components/SectionHeader';
import colors from '../theme/colors';

const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const meals = [
  { type: 'BREAKFAST', name: 'Berry breakfast bowl', time: '8:30 AM', icon: '🥞', tint: '#FFF0E8' },
  { type: 'LUNCH', name: 'Green goddess salad', time: '12:30 PM', icon: '🥗', tint: '#EAF2E6' },
  { type: 'DINNER', name: 'Grilled herb salmon', time: '7:00 PM', icon: '🍣', tint: '#FCE9E6' },
];

export default function MealPlannerScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}>
      <ScreenHeader title="Meal Planner" subtitle="A DELICIOUS WEEK AHEAD" rightText="+ Add" />
      <View style={styles.weekCard}>
        <View style={styles.weekHead}><Text style={styles.month}>December 2026</Text><Text style={styles.weekAction}>‹     ›</Text></View>
        <View style={styles.days}>{days.map((day, i) => <View key={day} style={[styles.day, i === 2 && styles.activeDay]}><Text style={[styles.dayName, i === 2 && styles.activeText]}>{day}</Text><Text style={[styles.dayNumber, i === 2 && styles.activeText]}>{1 + i}</Text></View>)}</View>
      </View>
      <SectionHeader title="Wednesday's meals" action="+ Add meal" />
      {meals.map((meal) => <View key={meal.type} style={styles.mealCard}>
        <View style={[styles.mealIcon, { backgroundColor: meal.tint }]}><Text style={styles.emoji}>{meal.icon}</Text></View>
        <View style={styles.mealInfo}><Text style={styles.type}>{meal.type}</Text><Text style={styles.mealName}>{meal.name}</Text><Text style={styles.time}><Ionicons name="time-outline" size={12} /> {meal.time}</Text></View>
        <Ionicons name="ellipsis-horizontal" size={19} color={colors.textSecondary} />
      </View>)}
      <View style={styles.tip}><Text style={styles.tipTitle}>A little planning goes a long way ✨</Text><Text style={styles.tipText}>Plan your meals ahead and make everyday cooking easier.</Text></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 17, paddingTop: 12, paddingBottom: 30 },
  weekCard: { backgroundColor: colors.surface, borderRadius: 21, borderWidth: 1, borderColor: colors.border, padding: 15, marginBottom: 24 },
  weekHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  month: { color: colors.text, fontSize: 15, fontWeight: '800' },
  weekAction: { color: colors.coral, fontSize: 17, fontWeight: '800' },
  days: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { alignItems: 'center', paddingVertical: 8, paddingHorizontal: 7, borderRadius: 13 },
  activeDay: { backgroundColor: colors.coral },
  dayName: { color: colors.textSecondary, fontSize: 8, fontWeight: '800' },
  dayNumber: { color: colors.text, fontSize: 14, fontWeight: '900', marginTop: 6 },
  activeText: { color: '#FFFFFF' },
  mealCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 19, borderWidth: 1, borderColor: colors.border, padding: 11, marginBottom: 10 },
  mealIcon: { width: 62, height: 62, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 27 },
  mealInfo: { flex: 1, marginLeft: 12 },
  type: { color: colors.coral, fontSize: 8, fontWeight: '900', letterSpacing: 0.8 },
  mealName: { color: colors.text, fontSize: 13, fontWeight: '800', marginTop: 4 },
  time: { color: colors.textSecondary, fontSize: 10, marginTop: 5 },
  tip: { backgroundColor: colors.peachLight, borderRadius: 19, padding: 16, marginTop: 12 },
  tipTitle: { color: colors.text, fontWeight: '800', fontSize: 13 },
  tipText: { color: colors.textSecondary, fontSize: 11, lineHeight: 17, marginTop: 6 },
});
