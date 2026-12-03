import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../components/ScreenHeader';
import SectionHeader from '../components/SectionHeader';
import colors from '../theme/colors';

const options = [
  ['heart-outline', 'My favorite recipes', '12 saved recipes'],
  ['book-outline', 'My recipes', 'Your personal collection'],
  ['notifications-outline', 'Notifications', 'Manage your reminders'],
  ['settings-outline', 'Settings', 'Account and preferences'],
  ['help-circle-outline', 'Help & support', 'We are here to help'],
];

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ScreenHeader title="My Profile" subtitle="YOUR FOODIE SPACE" rightText="Edit" />
      <View style={styles.profileCard}>
        <View style={styles.avatar}><Text style={styles.avatarText}>👩🏻‍🍳</Text></View>
        <Text style={styles.name}>Alex Morgan</Text>
        <Text style={styles.email}>alex.morgan@email.com</Text>
        <View style={styles.stats}>
          <View style={styles.stat}><Text style={styles.statNumber}>12</Text><Text style={styles.statLabel}>Recipes</Text></View>
          <View style={styles.statDivider} />
          <View style={styles.stat}><Text style={styles.statNumber}>8</Text><Text style={styles.statLabel}>Favorites</Text></View>
          <View style={styles.statDivider} />
          <View style={styles.stat}><Text style={styles.statNumber}>5</Text><Text style={styles.statLabel}>Meal plans</Text></View>
        </View>
      </View>
      <SectionHeader title="Your account" action="" />
      <View style={styles.menu}>{options.map(([icon, title, subtitle]) => <View key={title} style={styles.menuItem}>
        <View style={styles.menuIcon}><Ionicons name={icon} size={19} color={colors.coral} /></View>
        <View style={styles.menuText}><Text style={styles.menuTitle}>{title}</Text><Text style={styles.menuSub}>{subtitle}</Text></View>
        <Ionicons name="chevron-forward" size={17} color={colors.textSecondary} />
      </View>)}</View>
      <Text style={styles.version}>Foodie · My Food Diary · Version 1.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 17, paddingTop: 12, paddingBottom: 30 },
  profileCard: { alignItems: 'center', backgroundColor: colors.surface, borderRadius: 22, borderWidth: 1, borderColor: colors.border, padding: 20, marginBottom: 24 },
  avatar: { width: 78, height: 78, borderRadius: 39, backgroundColor: colors.peachLight, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 40 },
  name: { color: colors.text, fontSize: 18, fontWeight: '900', marginTop: 10 },
  email: { color: colors.textSecondary, fontSize: 11, marginTop: 4 },
  stats: { flexDirection: 'row', width: '100%', justifyContent: 'space-around', marginTop: 19, paddingTop: 15, borderTopWidth: 1, borderTopColor: '#F5E9E3' },
  stat: { alignItems: 'center' },
  statNumber: { color: colors.coral, fontSize: 18, fontWeight: '900' },
  statLabel: { color: colors.textSecondary, fontSize: 9, marginTop: 4 },
  statDivider: { width: 1, backgroundColor: colors.border },
  menu: { backgroundColor: colors.surface, borderRadius: 19, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 12, marginTop: 4 },
  menuItem: { flexDirection: 'row', alignItems: 'center', minHeight: 63, borderBottomWidth: 1, borderBottomColor: '#F6EAE4' },
  menuIcon: { width: 37, height: 37, borderRadius: 12, backgroundColor: colors.peachLight, alignItems: 'center', justifyContent: 'center' },
  menuText: { flex: 1, marginLeft: 11 },
  menuTitle: { color: colors.text, fontSize: 12, fontWeight: '800' },
  menuSub: { color: colors.textSecondary, fontSize: 9, marginTop: 4 },
  version: { color: '#B5A39B', fontSize: 9, textAlign: 'center', marginTop: 21 },
});
