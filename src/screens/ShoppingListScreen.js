import React from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet } from 'react-native';
import ScreenHeader from '../components/ScreenHeader';
import SectionHeader from '../components/SectionHeader';
import colors from '../theme/colors';

const groups = [
  { title: 'Fruits & Vegetables', items: [['🥑', 'Avocados', '2 pcs'], ['🍓', 'Strawberries', '1 box'], ['🥬', 'Baby spinach', '1 bag']] },
  { title: 'Dairy & Eggs', items: [['🥛', 'Milk', '1 bottle'], ['🧀', 'Parmesan cheese', '200 g'], ['🥚', 'Eggs', '6 pcs']] },
  { title: 'Pantry', items: [['🍝', 'Pasta', '1 pack'], ['🫒', 'Olive oil', '1 bottle']] },
];

export default function ShoppingListScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ScreenHeader title="Shopping List" subtitle="YOUR LITTLE MARKET LIST" rightText="＋ Add" />
      <View style={styles.summary}>
        <View><Text style={styles.summaryLabel}>THIS WEEK</Text><Text style={styles.summaryTitle}>Your shopping basket</Text><Text style={styles.summarySub}>0 of 8 items completed</Text></View>
        <Text style={styles.basket}>🛒</Text>
      </View>
      <View style={styles.progress}><View style={styles.progressFill} /></View>
      <TextInput placeholder="＋  Add an item to your list..." placeholderTextColor={colors.textSecondary} style={styles.input} />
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
  content: { padding: 20, paddingTop: 18, paddingBottom: 35 },
  summary: { backgroundColor: colors.peachLight, borderRadius: 22, padding: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  summaryLabel: { color: colors.coral, fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  summaryTitle: { color: colors.text, fontSize: 18, fontWeight: '800', marginTop: 5 },
  summarySub: { color: colors.textSecondary, fontSize: 11, marginTop: 5 },
  basket: { fontSize: 39 },
  progress: { height: 7, borderRadius: 8, backgroundColor: '#F1DED5', marginBottom: 17, overflow: 'hidden' },
  progressFill: { width: '8%', height: '100%', backgroundColor: colors.coral, borderRadius: 8 },
  input: { height: 48, borderRadius: 17, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 15, marginBottom: 24, color: colors.text },
  group: { marginBottom: 21 },
  groupCard: { backgroundColor: colors.surface, borderRadius: 19, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 14 },
  item: { minHeight: 57, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  divider: { borderTopWidth: 1, borderTopColor: '#F6EAE4' },
  itemLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  itemIcon: { fontSize: 21, marginRight: 11 },
  itemName: { color: colors.text, fontSize: 13, fontWeight: '700' },
  amount: { color: colors.textSecondary, fontSize: 11, marginRight: 12 },
  check: { width: 20, height: 20, borderRadius: 7, borderWidth: 1.5, borderColor: '#E8CFC4' },
});
