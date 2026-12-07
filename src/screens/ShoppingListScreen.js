import React from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import SectionHeader from '../components/SectionHeader';
import colors from '../theme/colors';

const groups = [
  { title: 'Fruits & Vegetables', items: [['🥑', 'Avocados', '2 pcs'], ['🍓', 'Strawberries', '1 box'], ['🥬', 'Baby spinach', '1 bag']] },
  { title: 'Dairy & Eggs', items: [['🥛', 'Milk', '1 bottle'], ['🧀', 'Parmesan cheese', '200 g'], ['🥚', 'Eggs', '6 pcs']] },
  { title: 'Pantry', items: [['🍝', 'Pasta', '1 pack'], ['🫒', 'Olive oil', '1 bottle']] },
];

export default function ShoppingListScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}>
      <ScreenHeader title="Shopping List" subtitle="YOUR LITTLE MARKET LIST" rightText="+ Add" />
      <View style={styles.summary}>
        <View><Text style={styles.summaryLabel}>THIS WEEK</Text><Text style={styles.summaryTitle}>Your shopping basket</Text><Text style={styles.summarySub}>0 of 8 items completed</Text></View>
        <Ionicons name="basket-outline" size={39} color={colors.coral} />
      </View>
      <View style={styles.progress}><View style={styles.progressFill} /></View>
      <View style={styles.input}><Ionicons name="add" size={18} color={colors.coral} /><TextInput placeholder="Add an item to your list..." placeholderTextColor={colors.textSecondary} style={styles.inputText} /></View>
      {groups.map((group) => <View key={group.title} style={styles.group}>
        <SectionHeader title={group.title} action={`${group.items.length} items`} />
        <View style={styles.groupCard}>{group.items.map(([icon, name, amount], index) => <View key={name} style={[styles.item, index > 0 && styles.divider]}>
          <View style={styles.itemLeft}><Text style={styles.itemIcon}>{icon}</Text><Text style={styles.itemName}>{name}</Text></View><Text style={styles.amount}>{amount}</Text><View style={styles.check} />
        </View>)}</View>
      </View>)}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 17, paddingTop: 12, paddingBottom: 30 },
  summary: { backgroundColor: colors.peachLight, borderRadius: 21, padding: 17, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 11 },
  summaryLabel: { color: colors.coral, fontSize: 8, fontWeight: '900', letterSpacing: 1 },
  summaryTitle: { color: colors.text, fontSize: 17, fontWeight: '900', marginTop: 5 },
  summarySub: { color: colors.textSecondary, fontSize: 10, marginTop: 5 },
  progress: { height: 6, borderRadius: 8, backgroundColor: '#F1DED5', marginBottom: 16, overflow: 'hidden' },
  progressFill: { width: '8%', height: '100%', backgroundColor: colors.coral, borderRadius: 8 },
  input: { height: 46, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 13, marginBottom: 22, flexDirection: 'row', alignItems: 'center' },
  inputText: { flex: 1, paddingLeft: 7, color: colors.text, fontSize: 12 },
  group: { marginBottom: 19 },
  groupCard: { backgroundColor: colors.surface, borderRadius: 18, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 13 },
  item: { minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  divider: { borderTopWidth: 1, borderTopColor: '#F6EAE4' },
  itemLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  itemIcon: { fontSize: 20, marginRight: 10 },
  itemName: { color: colors.text, fontSize: 12, fontWeight: '700' },
  amount: { color: colors.textSecondary, fontSize: 10, marginRight: 11 },
  check: { width: 19, height: 19, borderRadius: 7, borderWidth: 1.5, borderColor: '#E8CFC4' },
});
