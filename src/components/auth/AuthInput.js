import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../../theme/colors";

export default function AuthInput({
  label,
  placeholder,
  value,
  onChangeText,
  icon,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "none",
  error,
}) {
  const [visible, setVisible] = useState(false);
  const isPassword = secureTextEntry;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputShell, error && styles.inputShellError]}>
        {icon ? <Ionicons name={icon} size={18} color={colors.textSecondary} /> : null}
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#B6A49C"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isPassword && !visible}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />
        {isPassword ? (
          <Pressable onPress={() => setVisible((current) => !current)} hitSlop={8}>
            <Ionicons name={visible ? "eye-off-outline" : "eye-outline"} size={18} color={colors.textSecondary} />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 15 },
  label: { color: colors.text, fontSize: 11, fontWeight: "800", marginBottom: 7 },
  inputShell: { minHeight: 49, borderRadius: 15, borderWidth: 1, borderColor: colors.border, backgroundColor: "#FFFCFA", paddingHorizontal: 13, flexDirection: "row", alignItems: "center", gap: 9 },
  inputShellError: { borderColor: "#D9534F" },
  error: { color: "#D9534F", fontSize: 10, marginTop: 5 },
  input: { flex: 1, color: colors.text, fontSize: 12, paddingVertical: 11 },
});
