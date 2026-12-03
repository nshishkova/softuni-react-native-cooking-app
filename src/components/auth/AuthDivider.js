import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../../theme/colors";

export default function AuthDivider({ label = "or continue with" }) {
  return (
    <View style={styles.row}>
      <View style={styles.line} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10, marginVertical: 17 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  label: { color: colors.textSecondary, fontSize: 10 },
});
