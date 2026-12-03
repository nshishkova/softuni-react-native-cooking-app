import React from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet } from 'react-native';
import colors from '../theme/colors';

function Field({ label, placeholder, multiline = false }) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.input, multiline && styles.textArea]}>
        <Text style={styles.placeholder}>{placeholder}</Text>
      </View>
    </View>
  );
}

export default function AddRecipeScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>SHARE SOMETHING DELICIOUS</Text>
      <Text style={styles.title}>Create a recipe <Text>🍒</Text></Text>
      <Text style={styles.subtitle}>Every good recipe has a story. Let's add yours!</Text>
      <Text style={styles.label}>Recipe photo</Text>
      <View style={styles.upload}><Text style={styles.uploadEmoji}>📷</Text><Text style={styles.uploadTitle}>Add a beautiful photo</Text><Text style={styles.uploadHint}>Take a photo or choose from gallery</Text></View>
      <Field label="Recipe name" placeholder="e.g. Creamy tomato pasta" />
      <Field label="Description" placeholder="Tell us a little about your dish..." multiline />
      <Text style={styles.label}>Category</Text>
      <View style={styles.select}><Text style={styles.placeholder}>Choose a category</Text><Text style={styles.chevron}>⌄</Text></View>
      <View style={styles.twoColumns}>
        <View style={styles.half}><Field label="Prep time" placeholder="25 min" /></View>
        <View style={styles.half}><Field label="Servings" placeholder="2 people" /></View>
      </View>
      <Text style={styles.label}>Ingredients</Text>
      <View style={styles.input}><Text style={styles.placeholder}>Add ingredients...</Text></View>
      <View style={styles.addLine}><Text style={styles.addLineText}>＋ Add another ingredient</Text></View>
      <Field label="Cooking instructions" placeholder="Step by step, how do we make it?" multiline />
      <View style={styles.switchRow}><View><Text style={styles.switchTitle}>Share with community</Text><Text style={styles.switchSubtitle}>Let everyone discover your recipe</Text></View><View style={styles.switch}><View style={styles.switchKnob} /></View></View>
      <View style={styles.saveButton}><Text style={styles.saveText}>Save recipe  ♥</Text></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 58, paddingBottom: 40 },
  kicker: { color: colors.primaryDark, fontSize: 10, fontWeight: '900', letterSpacing: 1.2 },
  title: { color: colors.text, fontSize: 27, fontWeight: '900', marginTop: 7 },
  subtitle: { color: colors.muted, fontSize: 13, marginTop: 6, marginBottom: 23 },
  label: { color: colors.text, fontSize: 13, fontWeight: '800', marginBottom: 9, marginTop: 15 },
  upload: { height: 145, borderRadius: 20, borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.primary, backgroundColor: colors.softPink, alignItems: 'center', justifyContent: 'center' },
  uploadEmoji: { fontSize: 30, marginBottom: 7 },
  uploadTitle: { color: colors.text, fontSize: 13, fontWeight: '800' },
  uploadHint: { color: colors.muted, fontSize: 11, marginTop: 5 },
  fieldWrap: { marginTop: 4 },
  input: { minHeight: 49, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 14, justifyContent: 'center' },
  textArea: { minHeight: 95, justifyContent: 'flex-start', paddingTop: 14 },
  placeholder: { color: '#B6A9A8', fontSize: 12 },
  select: { height: 49, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  chevron: { color: colors.primaryDark, fontSize: 20 },
  twoColumns: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  addLine: { alignSelf: 'flex-start', paddingVertical: 12 },
  addLineText: { color: colors.primaryDark, fontSize: 12, fontWeight: '800' },
  switchRow: { backgroundColor: colors.softGreen, borderRadius: 16, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 },
  switchTitle: { color: colors.text, fontWeight: '800', fontSize: 13 },
  switchSubtitle: { color: colors.muted, fontSize: 10, marginTop: 4 },
  switch: { width: 43, height: 25, backgroundColor: colors.sage, borderRadius: 15, padding: 3, justifyContent: 'center', alignItems: 'flex-end' },
  switchKnob: { width: 19, height: 19, borderRadius: 10, backgroundColor: '#FFFFFF' },
  saveButton: { backgroundColor: colors.primary, borderRadius: 16, padding: 16, alignItems: 'center', marginTop: 22 },
  saveText: { color: '#FFFFFF', fontSize: 14, fontWeight: '900' },
});
