import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function ScreenHeader({ title = 'Foodie', subtitle = 'MY FOOD DIARY', rightText, onRightPress }) {
  const isHome = title === 'Foodie';
  return (
    <View style={styles.container}>
      <View style={styles.brandWrap}>
        {isHome ? (
          <View style={styles.brandRow}>
            <MaterialCommunityIcons name="chef-hat" size={31} color={colors.coral} />
            <View>
              <Text style={styles.brand}>Foodie</Text>
              <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
          </View>
        ) : (
          <View>
            <Text style={styles.brandSmall}>Foodie</Text>
            <Text style={styles.title}>{title}</Text>
            {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>
        )}
      </View>
      {rightText ? (
        <Pressable onPress={onRightPress} style={styles.action}>
          <Text style={styles.actionText}>{rightText}</Text>
        </Pressable>
      ) : null}
      {/* TODO: show when notifications are implemented */}
      {/* <View style={styles.notification}>
        <Ionicons name="notifications-outline" size={20} color={colors.coralDark} />
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 },
  brandWrap: { flex: 1 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brand: { color: colors.coral, fontSize: 26, fontWeight: '900', letterSpacing: -0.8 },
  brandSmall: { color: colors.coral, fontSize: 17, fontWeight: '900' },
  title: { color: colors.text, fontSize: 23, fontWeight: '800', marginTop: 2 },
  subtitle: { color: colors.textSecondary, fontSize: 10, letterSpacing: 0.6, marginTop: 1 },
  notification: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.peachLight, alignItems: 'center', justifyContent: 'center' },
  action: { paddingHorizontal: 13, paddingVertical: 9, backgroundColor: colors.peachLight, borderRadius: 16 },
  actionText: { color: colors.coralDark, fontWeight: '800', fontSize: 12 },
});
