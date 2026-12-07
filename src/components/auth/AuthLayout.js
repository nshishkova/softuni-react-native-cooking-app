import React from "react";
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import colors from "../../theme/colors";

export default function AuthLayout({ eyebrow = "MY FOOD DIARY", title, subtitle, children, footer }) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior="padding"
    >
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brand}>
          <View style={styles.logo}>
            <MaterialCommunityIcons name="chef-hat" size={31} color={colors.coral} />
          </View>
          <Text style={styles.brandName}>Foodie</Text>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
        </View>

        <View style={styles.heading}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>

        <View style={styles.formCard}>{children}</View>

        {footer ? <View style={styles.footer}>{footer}</View> : null}
        <Text style={styles.bottomNote}>A little joy in every bite ✨</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, paddingHorizontal: 22, justifyContent: "center" },
  brand: { alignItems: "center", marginBottom: 28 },
  logo: { width: 58, height: 58, borderRadius: 20, backgroundColor: colors.peachLight, alignItems: "center", justifyContent: "center", marginBottom: 7 },
  brandName: { color: colors.coral, fontSize: 29, fontWeight: "900", letterSpacing: -1 },
  eyebrow: { color: colors.textSecondary, fontSize: 9, letterSpacing: 1.2, marginTop: 1 },
  heading: { marginBottom: 20 },
  title: { color: colors.text, fontSize: 25, fontWeight: "900", letterSpacing: -0.5 },
  subtitle: { color: colors.textSecondary, fontSize: 12, lineHeight: 18, marginTop: 7 },
  formCard: { backgroundColor: colors.surface, borderRadius: 24, borderWidth: 1, borderColor: colors.border, padding: 18 },
  footer: { marginTop: 20, alignItems: "center" },
  bottomNote: { color: "#B5A39B", fontSize: 10, textAlign: "center", marginTop: 23 },
});
