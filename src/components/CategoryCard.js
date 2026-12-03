import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function CategoryCard({ icon, label, tint = colors.peachLight, compact = false }) {
  return (
    <View style={[styles.card, { backgroundColor: tint }, compact && styles.compact]}>
      <Text style={[styles.icon, compact && styles.smallIcon]}>{icon}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 75, borderRadius: 19, paddingVertical: 15, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  compact: { paddingVertical: 12, minWidth: 68 },
  icon: { fontSize: 29, marginBottom: 8 },
  smallIcon: { fontSize: 23, marginBottom: 5 },
  label: { color: colors.text, fontSize: 12, fontWeight: '700' },
});
