import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function CategoryCard({ icon, label, tint = colors.peachLight }) {
  return (
    <View style={[styles.card, { backgroundColor: tint }]}>
      <Text style={styles.icon}>{icon}</Text>
      <Text numberOfLines={1} style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 0, borderRadius: 17, paddingVertical: 13, paddingHorizontal: 3, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 25, marginBottom: 7 },
  label: { color: colors.text, fontSize: 10, fontWeight: '700' },
});
