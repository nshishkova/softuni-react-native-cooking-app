import React from "react";
import { Pressable, Text, StyleSheet, ActivityIndicator } from "react-native";
import colors from "../../theme/colors";

export default function AuthButton({ title, onPress, loading = false, variant = "primary" }) {
  const secondary = variant === "secondary";
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        pressed && !loading && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={secondary ? colors.coral : "#FFFFFF"} />
      ) : (
        <Text style={[styles.text, secondary && styles.secondaryText]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 50, borderRadius: 16, backgroundColor: colors.coral, alignItems: "center", justifyContent: "center", marginTop: 5 },
  secondary: { backgroundColor: colors.peachLight, borderWidth: 1, borderColor: colors.border },
  text: { color: "#FFFFFF", fontSize: 13, fontWeight: "900" },
  secondaryText: { color: colors.coralDark },
  pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] },
});
