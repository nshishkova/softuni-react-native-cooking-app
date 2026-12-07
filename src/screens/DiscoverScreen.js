import React from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import SectionHeader from '../components/SectionHeader';
import CategoryCard from '../components/CategoryCard';
import RecipeCard from '../components/RecipeCard';
import colors from '../theme/colors';

const items = [
  { title: 'Grilled Herb Salmon', category: 'Dinner', time: '20 min', rating: '4.8', image: 'https://images.unsplash.com/photo-1464917867415-1a1e7a7c7b1d?w=700' },
  { title: 'Creamy Alfredo', category: 'Pasta', time: '15 min', rating: '4.7', image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=700' },
  { title: 'Fresh Garden Bowl', category: 'Lunch', time: '10 min', rating: '4.9', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700' },
  { title: 'Berry Pancakes', category: 'Breakfast', time: '15 min', rating: '4.9', image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700' },
];

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}>
      <ScreenHeader title="Discover" subtitle="FIND YOUR NEXT FAVORITE" rightText="♡" />
      <Text style={styles.heading}>What are you craving?</Text>
      <View style={styles.searchBox}><Ionicons name="search-outline" size={18} color={colors.textSecondary} /><TextInput placeholder="Search recipes, ingredients..." placeholderTextColor={colors.textSecondary} style={styles.search} /></View>
      <SectionHeader title="Browse categories" />
      <View style={styles.categories}>
        <CategoryCard icon="🍳" label="Breakfast" tint="#FFF2E4" />
        <CategoryCard icon="🥗" label="Lunch" tint={colors.greenSoft} />
        <CategoryCard icon="🍲" label="Dinner" tint={colors.pinkSoft} />
        <CategoryCard icon="🧁" label="Desserts" tint={colors.lavenderSoft} />
      </View>
      <View style={styles.section}>
        <SectionHeader title="Recipes for you" action="Filter" />
        {items.map((item) => <RecipeCard key={item.title} {...item} horizontal />)}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 17, paddingTop: 12, paddingBottom: 30 },
  heading: { color: colors.text, fontSize: 20, fontWeight: '900', marginBottom: 12 },
  searchBox: { height: 45, borderRadius: 23, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 13, marginBottom: 23, flexDirection: 'row', alignItems: 'center' },
  search: { flex: 1, paddingLeft: 8, color: colors.text, fontSize: 12 },
  categories: { flexDirection: 'row', gap: 7, marginBottom: 24, marginTop: 2 },
  section: { marginTop: 2 },
});
