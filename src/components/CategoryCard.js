import { Text, StyleSheet, Pressable } from 'react-native';
import colors from '../theme/colors';

export default function CategoryCard({ icon, label, tint = colors.peachLight, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, { backgroundColor: tint }, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Text style={styles.icon}>{icon}</Text>
      <Text numberOfLines={1} style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: 74, borderRadius: 17, paddingVertical: 13, paddingHorizontal: 3, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.7 },
  icon: { fontSize: 25, marginBottom: 7 },
  label: { color: colors.text, fontSize: 10, fontWeight: '700' },
});
