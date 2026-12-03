import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import ScreenHeader from '../components/ScreenHeader';
import SectionHeader from '../components/SectionHeader';
import colors from '../theme/colors';

const options = [
  ['♡', 'My favorite recipes', '12 saved recipes'],
  ['📖', 'My recipes', 'Your personal collection'],
  ['🔔', 'Notifications', 'Manage your reminders'],
  ['⚙️', 'Settings', 'Account and preferences'],
  ['❔', 'Help & support', 'We are here to help'],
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
        <View style={styles.menuIcon}><Text style={styles.iconText}>{icon}</Text></View>
        <View style={styles.menuText}><Text style={styles.menuTitle}>{title}</Text><Text style={styles.menuSub}>{subtitle}</Text></View>
        <Text style={styles.arrow}>›</Text>
      </View>)}</View>
      <Text style={styles.version}>Foodie · My Food Diary · Version 1.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 18, paddingBottom: 35 },
  profileCard: { alignItems: 'center', backgroundColor: colors.surface, borderRadius: 23, borderWidth: 1, borderColor: colors.border, padding: 21, marginBottom: 26 },
  avatar: { width: 82, height: 82, borderRadius: 41, backgroundColor: colors.peachLight, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 43 },
  name: { color: colors.text, fontSize: 19, fontWeight: '900', marginTop: 11 },
  email: { color: colors.textSecondary, fontSize: 12, marginTop: 4 },
  stats: { flexDirection: 'row', width: '100%', justifyContent: 'space-around', marginTop: 21, paddingTop: 17, borderTopWidth: 1, borderTopColor: '#F5E9E3' },
  stat: { alignItems: 'center' },
  statNumber: { color: colors.coral, fontSize: 19, fontWeight: '900' },
  statLabel: { color: colors.textSecondary, fontSize: 10, marginTop: 4 },
  statDivider: { width: 1, backgroundColor: colors.border },
  menu: { backgroundColor: colors.surface, borderRadius: 20, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 13, marginTop: 4 },
  menuItem: { flexDirection: 'row', alignItems: 'center', minHeight: 67, borderBottomWidth: 1, borderBottomColor: '#F6EAE4' },
  menuIcon: { width: 39, height: 39, borderRadius: 13, backgroundColor: colors.peachLight, alignItems: 'center', justifyContent: 'center' },
  iconText: { color: colors.coral, fontSize: 18 },
  menuText: { flex: 1, marginLeft: 12 },
  menuTitle: { color: colors.text, fontSize: 13, fontWeight: '800' },
  menuSub: { color: colors.textSecondary, fontSize: 10, marginTop: 4 },
  arrow: { color: colors.textSecondary, fontSize: 23, paddingHorizontal: 5 },
  version: { color: '#B5A39B', fontSize: 10, textAlign: 'center', marginTop: 23 },
});
