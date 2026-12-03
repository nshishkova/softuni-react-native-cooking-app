import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function RecipeDetailsScreen() {
  return (
    <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
      <View style={styles.cover}>
        <Text style={styles.back}>‹</Text>
        <Text style={styles.coverEmoji}>🥞</Text>
        <View style={styles.coverHeart}><Text style={styles.heart}>♡</Text></View>
      </View>
      <View style={styles.body}>
        <Text style={styles.category}>BREAKFAST · COMMUNITY RECIPE</Text>
        <Text style={styles.title}>Fluffy berry pancakes</Text>
        <Text style={styles.description}>Soft, fluffy pancakes topped with fresh berries and a drizzle of maple syrup. A little weekend happiness on a plate.</Text>
        <View style={styles.stats}>
          <View style={styles.stat}><Text style={styles.statEmoji}>⏱</Text><Text style={styles.statValue}>20 min</Text><Text style={styles.statLabel}>Time</Text></View>
          <View style={styles.stat}><Text style={styles.statEmoji}>🍽</Text><Text style={styles.statValue}>2</Text><Text style={styles.statLabel}>Servings</Text></View>
          <View style={styles.stat}><Text style={styles.statEmoji}>★</Text><Text style={styles.statValue}>4.9</Text><Text style={styles.statLabel}>Rating</Text></View>
        </View>
        <Text style={styles.section}>Ingredients <Text style={styles.small}>(6 items)</Text></Text>
        {['1 cup all-purpose flour', '1 egg', '¾ cup milk', '1 tbsp sugar', '1 tsp baking powder', 'Fresh berries'].map((item, index) => (
          <View key={index} style={styles.ingredient}><View style={styles.dot} /><Text style={styles.ingredientText}>{item}</Text></View>
        ))}
        <Text style={styles.section}>Cooking instructions</Text>
        <View style={styles.step}><Text style={styles.stepNumber}>01</Text><Text style={styles.stepText}>Mix the dry ingredients in a large bowl until combined.</Text></View>
        <View style={styles.step}><Text style={styles.stepNumber}>02</Text><Text style={styles.stepText}>Whisk the egg and milk together, then gently combine with the dry mix.</Text></View>
        <View style={styles.step}><Text style={styles.stepNumber}>03</Text><Text style={styles.stepText}>Cook small portions in a warm pan until golden on both sides.</Text></View>
        <View style={styles.addButton}><Text style={styles.addButtonText}>＋  Add to meal plan</Text></View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  cover: { height: 285, backgroundColor: '#F8E2D6', alignItems: 'center', justifyContent: 'center' },
  back: { position: 'absolute', top: 48, left: 20, color: colors.text, fontSize: 34 },
  coverEmoji: { fontSize: 130 },
  coverHeart: { position: 'absolute', right: 20, top: 48, backgroundColor: '#FFFFFF', width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  heart: { color: colors.primaryDark, fontSize: 26 },
  body: { padding: 22, paddingBottom: 40, marginTop: -18, backgroundColor: colors.background, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  category: { color: colors.primaryDark, fontSize: 10, fontWeight: '900', letterSpacing: 1.1 },
  title: { color: colors.text, fontSize: 27, fontWeight: '900', marginTop: 8 },
  description: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 9 },
  stats: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 18, padding: 15, justifyContent: 'space-around', marginVertical: 22, borderWidth: 1, borderColor: colors.border },
  stat: { alignItems: 'center' },
  statEmoji: { fontSize: 19, color: colors.primaryDark },
  statValue: { color: colors.text, fontWeight: '900', fontSize: 13, marginTop: 5 },
  statLabel: { color: colors.muted, fontSize: 10, marginTop: 2 },
  statLabel: { color: colors.muted, fontSize: 10, marginTop: 2 },
  section: { color: colors.text, fontSize: 19, fontWeight: '900', marginTop: 8, marginBottom: 13 },
  small: { color: colors.muted, fontSize: 11, fontWeight: '500' },
  ingredient: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.peach, marginRight: 12 },
  ingredientText: { color: colors.text, fontSize: 13 },
  step: { flexDirection: 'row', paddingVertical: 12 },
  stepNumber: { color: colors.primaryDark, fontWeight: '900', fontSize: 14, marginRight: 14 },
  stepText: { color: colors.muted, fontSize: 13, lineHeight: 19, flex: 1 },
  addButton: { backgroundColor: colors.primary, borderRadius: 16, padding: 16, alignItems: 'center', marginTop: 20 },
  addButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '900' },
});
