import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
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
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ScreenHeader title="Meal Planner" subtitle="A DELICIOUS WEEK AHEAD" rightText="＋ Add" />
      <View style={styles.weekCard}>
        <View style={styles.weekHead}><Text style={styles.month}>December 2026</Text><Text style={styles.weekAction}>‹     ›</Text></View>
        <View style={styles.days}>{days.map((day, i) => <View key={day} style={[styles.day, i === 2 && styles.activeDay]}><Text style={[styles.dayName, i === 2 && styles.activeText]}>{day}</Text><Text style={[styles.dayNumber, i === 2 && styles.activeText]}>{1 + i}</Text></View>)}</View>
      </View>
      <SectionHeader title="Wednesday's meals" action="＋ Add meal" />
      {meals.map((meal) => <View key={meal.type} style={styles.mealCard}>
        <View style={[styles.mealIcon, { backgroundColor: meal.tint }]}><Text style={styles.emoji}>{meal.icon}</Text></View>
        <View style={styles.mealInfo}><Text style={styles.type}>{meal.type}</Text><Text style={styles.mealName}>{meal.name}</Text><Text style={styles.time}>◷ {meal.time}</Text></View>
        <Text style={styles.more}>•••</Text>
      </View>)}
      <View style={styles.tip}><Text style={styles.tipTitle}>A little planning goes a long way ✨</Text><Text style={styles.tipText}>Plan your meals ahead and make everyday cooking easier.</Text></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 18, paddingBottom: 35 },
  weekCard: { backgroundColor: colors.surface, borderRadius: 22, borderWidth: 1, borderColor: colors.border, padding: 16, marginBottom: 25 },
  weekHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 17 },
  month: { color: colors.text, fontSize: 16, fontWeight: '800' },
  weekAction: { color: colors.coral, fontSize: 17, fontWeight: '800' },
  days: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { alignItems: 'center', paddingVertical: 9, paddingHorizontal: 8, borderRadius: 14 },
  activeDay: { backgroundColor: colors.coral },
  dayName: { color: colors.textSecondary, fontSize: 9, fontWeight: '700' },
  dayNumber: { color: colors.text, fontSize: 15, fontWeight: '800', marginTop: 7 },
  activeText: { color: '#FFFFFF' },
  mealCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 20, borderWidth: 1, borderColor: colors.border, padding: 12, marginBottom: 11 },
  mealIcon: { width: 66, height: 66, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 29 },
  mealInfo: { flex: 1, marginLeft: 13 },
  type: { color: colors.coral, fontSize: 9, fontWeight: '900', letterSpacing: 0.8 },
  mealName: { color: colors.text, fontSize: 14, fontWeight: '800', marginTop: 4 },
  time: { color: colors.textSecondary, fontSize: 11, marginTop: 5 },
  more: { color: colors.textSecondary, paddingHorizontal: 5 },
  tip: { backgroundColor: colors.peachLight, borderRadius: 20, padding: 17, marginTop: 13 },
  tipTitle: { color: colors.text, fontWeight: '800', fontSize: 14 },
  tipText: { color: colors.textSecondary, fontSize: 12, lineHeight: 18, marginTop: 6 },
});
