import React from 'react';
import { View, Text, ScrollView, TextInput, Image, StyleSheet } from 'react-native';
import ScreenHeader from '../components/ScreenHeader';
import SectionHeader from '../components/SectionHeader';
import CategoryCard from '../components/CategoryCard';
import RecipeCard from '../components/RecipeCard';
import colors from '../theme/colors';

const recipes = [
  { title: 'Grilled Herb Salmon', time: '20 min', rating: '4.8', image: 'https://images.unsplash.com/photo-1464917867415-1a1e7a7c7b1d?w=700' },
  { title: 'Creamy Alfredo', time: '15 min', rating: '4.7', image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=700' },
  { title: 'Fresh Garden Bowl', time: '10 min', rating: '4.9', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700' },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <ScreenHeader subtitle="MY FOOD DIARY" />
      <Text style={styles.greeting}>Good morning! 👋</Text>
      <Text style={styles.prompt}>What would you like to cook today?</Text>
      <View style={styles.searchRow}>
        <TextInput placeholder="⌕  Search for recipes..." placeholderTextColor={colors.textSecondary} style={styles.search} />
        <View style={styles.filter}><Text style={styles.filterText}>☷</Text></View>
      </View>
      <View style={styles.hero}>
        <View style={styles.heroText}>
          <Text style={styles.eyebrow}>A LITTLE DAILY INSPIRATION</Text>
          <Text style={styles.heroTitle}>Make every meal a happy moment.</Text>
          <Text style={styles.heroSubtitle}>Discover new recipes and cook with joy!</Text>
        </View>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=700' }} style={styles.heroImage} />
      </View>
      <View style={styles.section}><SectionHeader title="Categories" /><View style={styles.categories}>
        <CategoryCard icon="🍳" label="Breakfast" tint="#FFF2E4" />
        <CategoryCard icon="🥗" label="Lunch" tint={colors.greenSoft} />
        <CategoryCard icon="🍲" label="Dinner" tint={colors.pinkSoft} />
        <CategoryCard icon="🧁" label="Desserts" tint={colors.lavenderSoft} />
      </View></View>
      <View style={styles.section}><SectionHeader title="Popular Recipes" /><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
        {recipes.map((recipe) => <RecipeCard key={recipe.title} {...recipe} />)}
      </ScrollView></View>
      <View style={styles.section}><SectionHeader title="Your food diary" action="Today" />
        <View style={styles.diary}><Text style={styles.diaryTitle}>A lovely start to your day 🌿</Text><Text style={styles.diaryText}>Add your meals and keep track of your daily food journey.</Text></View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 18, paddingBottom: 35 },
  greeting: { color: colors.text, fontSize: 25, fontWeight: '800', marginTop: 3 },
  prompt: { color: colors.textSecondary, fontSize: 14, marginTop: 5, marginBottom: 17 },
  searchRow: { flexDirection: 'row', gap: 10, marginBottom: 19 },
  search: { flex: 1, height: 48, borderRadius: 25, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 17, color: colors.text },
  filter: { width: 49, height: 48, borderRadius: 17, backgroundColor: colors.peachLight, alignItems: 'center', justifyContent: 'center' },
  filterText: { color: colors.coralDark, fontSize: 25 },
  hero: { minHeight: 174, borderRadius: 24, backgroundColor: colors.peach, overflow: 'hidden', flexDirection: 'row', marginBottom: 25 },
  heroText: { flex: 1, padding: 17, justifyContent: 'center', zIndex: 1 },
  eyebrow: { color: colors.coralDark, fontSize: 8, fontWeight: '900', letterSpacing: 1, marginBottom: 8 },
  heroTitle: { color: colors.text, fontSize: 20, lineHeight: 24, fontWeight: '900', maxWidth: 190 },
  heroSubtitle: { color: '#76564A', fontSize: 11, lineHeight: 16, marginTop: 8, maxWidth: 165 },
  heroImage: { width: '46%', height: '100%', position: 'absolute', right: 0, bottom: 0 },
  section: { marginBottom: 25 },
  categories: { flexDirection: 'row', gap: 8 },
  diary: { padding: 17, borderRadius: 19, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  diaryTitle: { color: colors.text, fontWeight: '800', fontSize: 14 },
  diaryText: { color: colors.textSecondary, fontSize: 12, lineHeight: 18, marginTop: 6 },
});
