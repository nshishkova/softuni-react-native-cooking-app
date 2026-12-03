import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import RecipeCard from '../components/RecipeCard';

export default function MyRecipesScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>YOUR PERSONAL COLLECTION</Text>
      <Text style={styles.title}>My recipes <Text>📒</Text></Text>
      <Text style={styles.subtitle}>All the lovely things you've cooked and saved.</Text>
      <View style={styles.summary}>
        <View><Text style={styles.summaryNumber}>12</Text><Text style={styles.summaryLabel}>My recipes</Text></View>
        <View style={styles.separator} />
        <View><Text style={styles.summaryNumber}>08</Text><Text style={styles.summaryLabel}>Favorites</Text></View>
        <View style={styles.separator} />
        <View><Text style={styles.summaryNumber}>05</Text><Text style={styles.summaryLabel}>Categories</Text></View>
      </View>
      <View style={styles.tabs}><Text style={styles.activeTab}>My recipes</Text><Text style={styles.tab}>Favorites</Text></View>
      <RecipeCard compact title="Creamy tomato pasta" category="DINNER" time="30 min" emoji="🍝" background="#FCE8D8" />
      <RecipeCard compact title="Peach overnight oats" category="BREAKFAST" time="10 min" emoji="🥣" background="#F8EBCF" />
      <RecipeCard compact title="Chocolate banana bites" category="DESSERT" time="15 min" emoji="🍌" background="#EADFD9" />
      <RecipeCard compact title="Green goddess salad" category="LUNCH" time="18 min" emoji="🥬" background="#E8F0DF" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 58, paddingBottom: 35 },
  kicker: { color: colors.primaryDark, fontSize: 10, fontWeight: '900', letterSpacing: 1.1 },
  title: { color: colors.text, fontSize: 27, fontWeight: '900', marginTop: 7 },
  subtitle: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 6, marginBottom: 19 },
  summary: { backgroundColor: colors.softPink, borderRadius: 18, padding: 17, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  summaryNumber: { color: colors.text, fontSize: 21, fontWeight: '900', textAlign: 'center' },
  summaryLabel: { color: colors.muted, fontSize: 10, marginTop: 4 },
  separator: { width: 1, height: 34, backgroundColor: '#EACBD0' },
  tabs: { flexDirection: 'row', marginVertical: 21, borderBottomWidth: 1, borderColor: colors.border },
  activeTab: { color: colors.primaryDark, fontSize: 13, fontWeight: '900', paddingBottom: 11, borderBottomWidth: 2, borderColor: colors.primary, marginRight: 25 },
  tab: { color: colors.muted, fontSize: 13, fontWeight: '700', paddingBottom: 11 },
});
