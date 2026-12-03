import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function RecipeCard({ title, image, time = '20 min', rating = '4.8', category, horizontal = false }) {
  return (
    <View style={[styles.card, horizontal && styles.horizontal]}>
      <Image source={{ uri: image }} style={[styles.image, horizontal && styles.horizontalImage]} />
      <View style={styles.info}>
        {category ? <Text style={styles.category}>{category.toUpperCase()}</Text> : null}
        <Text numberOfLines={1} style={styles.title}>{title}</Text>
        <View style={styles.meta}>
          <Text style={styles.metaText}>◷ {time}</Text>
          <Text style={styles.rating}>★ {rating}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: 218, backgroundColor: colors.surface, borderRadius: 20, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  horizontal: { width: '100%', flexDirection: 'row', alignItems: 'center', padding: 9, marginBottom: 11 },
  image: { width: '100%', height: 128, backgroundColor: colors.surfaceSoft },
  horizontalImage: { width: 104, height: 100, borderRadius: 14 },
  info: { padding: 11, flex: 1 },
  category: { color: colors.coral, fontSize: 9, fontWeight: '800', letterSpacing: 0.8, marginBottom: 4 },
  title: { color: colors.text, fontSize: 14, fontWeight: '800' },
  meta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  metaText: { color: colors.textSecondary, fontSize: 12 },
  rating: { color: colors.text, backgroundColor: '#FFF5E3', overflow: 'hidden', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4, fontSize: 11, fontWeight: '700' },
});
