import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function LoginScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.logo}><Text style={styles.logoEmoji}>🍓</Text></View>
      <Text style={styles.brand}>foodie<span> </span></Text>
      <Text style={styles.title}>Welcome back!</Text>
      <Text style={styles.subtitle}>Your little kitchen corner has missed you.</Text>
      <Text style={styles.label}>Email address</Text>
      <View style={styles.input}><Text style={styles.placeholder}>hello@example.com</Text></View>
      <Text style={styles.label}>Password</Text>
      <View style={styles.input}><Text style={styles.placeholder}>••••••••••</Text><Text style={styles.eye}>◉</Text></View>
      <Text style={styles.forgot}>Forgot password?</Text>
      <View style={styles.button}><Text style={styles.buttonText}>Log in  →</Text></View>
      <Text style={styles.or}>or continue with</Text>
      <View style={styles.social}><Text style={styles.socialText}>G  Continue with Google</Text></View>
      <Text style={styles.bottom}>New to Foodie?  <Text style={styles.link}>Create an account</Text></Text>
      <Text style={styles.footer}>MADE WITH LOVE & A PINCH OF SUGAR ♡</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 25, paddingTop: 75, paddingBottom: 40, alignItems: 'stretch' },
  logo: { width: 76, height: 76, borderRadius: 27, backgroundColor: colors.softPink, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' },
  logoEmoji: { fontSize: 40 },
  brand: { color: colors.primaryDark, fontSize: 25, fontWeight: '900', textAlign: 'center', marginTop: 9, letterSpacing: -1 },
  title: { color: colors.text, fontSize: 27, fontWeight: '900', textAlign: 'center', marginTop: 35 },
  subtitle: { color: colors.muted, fontSize: 12, textAlign: 'center', marginTop: 7, marginBottom: 27 },
  label: { color: colors.text, fontSize: 12, fontWeight: '800', marginBottom: 8, marginTop: 14 },
  input: { height: 51, borderRadius: 15, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  placeholder: { color: '#B6A9A8', fontSize: 12 },
  eye: { color: colors.muted },
  forgot: { color: colors.primaryDark, fontSize: 11, fontWeight: '800', textAlign: 'right', marginTop: 12 },
  button: { backgroundColor: colors.primary, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 23 },
  buttonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '900' },
  or: { color: colors.muted, textAlign: 'center', fontSize: 11, marginVertical: 20 },
  social: { height: 50, borderRadius: 15, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  socialText: { color: colors.text, fontSize: 12, fontWeight: '800' },
  bottom: { color: colors.muted, fontSize: 11, textAlign: 'center', marginTop: 25 },
  link: { color: colors.primaryDark, fontWeight: '900' },
  footer: { color: colors.muted, fontSize: 8, letterSpacing: 1.2, textAlign: 'center', marginTop: 35 },
});
