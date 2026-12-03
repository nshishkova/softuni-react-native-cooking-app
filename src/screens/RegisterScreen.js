import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function RegisterScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.logo}><Text style={styles.logoEmoji}>🧁</Text></View>
      <Text style={styles.title}>Join the Foodie family!</Text>
      <Text style={styles.subtitle}>A fresh start to your delicious little journey.</Text>
      {['Your name', 'Email address', 'Password', 'Confirm password'].map((label, index) => (
        <View key={label}>
          <Text style={styles.label}>{label}</Text>
          <View style={styles.input}><Text style={styles.placeholder}>{['Alex Morgan', 'hello@example.com', 'At least 6 characters', 'Enter password again'][index]}</Text></View>
        </View>
      ))}
      <View style={styles.button}><Text style={styles.buttonText}>Create account  ♡</Text></View>
      <Text style={styles.bottom}>Already have an account?  <Text style={styles.link}>Log in</Text></Text>
      <Text style={styles.footer}>GOOD FOOD, GOOD MOOD ✨</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 25, paddingTop: 65, paddingBottom: 40 },
  logo: { width: 72, height: 72, borderRadius: 25, backgroundColor: colors.softYellow, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' },
  logoEmoji: { fontSize: 38 },
  title: { color: colors.text, fontSize: 25, fontWeight: '900', textAlign: 'center', marginTop: 24 },
  subtitle: { color: colors.muted, fontSize: 12, textAlign: 'center', marginTop: 7, marginBottom: 18 },
  label: { color: colors.text, fontSize: 12, fontWeight: '800', marginBottom: 8, marginTop: 14 },
  input: { height: 51, borderRadius: 15, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 14, justifyContent: 'center' },
  placeholder: { color: '#B6A9A8', fontSize: 12 },
  button: { backgroundColor: colors.primary, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 25 },
  buttonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '900' },
  bottom: { color: colors.muted, fontSize: 11, textAlign: 'center', marginTop: 24 },
  link: { color: colors.primaryDark, fontWeight: '900' },
  footer: { color: colors.muted, fontSize: 9, letterSpacing: 1.2, textAlign: 'center', marginTop: 35 },
});
