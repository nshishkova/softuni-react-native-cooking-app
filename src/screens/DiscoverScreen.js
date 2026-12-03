import React from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet } from 'react-native';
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
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ScreenHeader title="Discover" subtitle="FIND YOUR NEXT FAVORITE" rightText="♡" />
      <Text style={styles.heading}>What are you craving?</Text>
      <TextInput placeholder="⌕  Search recipes, ingredients..." placeholderTextColor={colors.textSecondary} style={styles.search} />
      <SectionHeader title="Browse categories" />
      <View style={styles.categories}>
        <CategoryCard icon="🍳" label="Breakfast" tint="#FFF2E4" compact />
        <CategoryCard icon="🥗" label="Lunch" tint={colors.greenSoft} compact />
        <CategoryCard icon="🍲" label="Dinner" tint={colors.pinkSoft} compact />
        <CategoryCard icon="🧁" label="Desserts" tint={colors.lavenderSoft} compact />
      </View>
      <View style={styles.section}><SectionHeader title="Recipes for you" action="Filter ☷" />
        {items.map((item) => <RecipeCard key={item.title} {...item} horizontal />)}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 18, paddingBottom: 35 },
  heading: { color: colors.text, fontSize: 21, fontWeight: '800', marginBottom: 13 },
  search: { height: 48, borderRadius: 24, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 17, marginBottom: 24, color: colors.text },
  categories: { flexDirection: 'row', gap: 7, marginBottom: 25, marginTop: 2 },
  section: { marginTop: 2 },
});
