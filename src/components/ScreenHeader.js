import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function ScreenHeader({ title = 'Foodie', subtitle, rightText }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.brand}>Foodie</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {title !== 'Foodie' ? <Text style={styles.title}>{title}</Text> : null}
      </View>
      {rightText ? <Text style={styles.right}>{rightText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  brand: { color: colors.coral, fontSize: 28, fontWeight: '800', letterSpacing: -0.8 },
  subtitle: { color: colors.textSecondary, fontSize: 12, marginTop: 1 },
  title: { color: colors.text, fontSize: 25, fontWeight: '800', marginTop: 8 },
  right: { color: colors.coral, fontSize: 14, fontWeight: '700' },
});
