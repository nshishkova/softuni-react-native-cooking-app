import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";
import AuthDivider from "../components/auth/AuthDivider";
import SocialAuthButton from "../components/auth/SocialAuthButton";
import colors from "../theme/colors";

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <AuthLayout
      title="Create your account ✨"
      subtitle="Join Foodie and make every meal a happy moment."
      footer={
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <Pressable onPress={() => navigation?.navigate("Login")}>
            <Text style={styles.link}>Sign in</Text>
          </Pressable>
        </View>
      }
    >
      <AuthInput label="Your name" placeholder="Alex Morgan" icon="person-outline" value={name} onChangeText={setName} autoCapitalize="words" />
      <AuthInput label="Email address" placeholder="you@example.com" icon="mail-outline" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <AuthInput label="Password" placeholder="Create a password" icon="lock-closed-outline" value={password} onChangeText={setPassword} secureTextEntry />
      <Text style={styles.hint}>Use at least 8 characters for a stronger password.</Text>
      <AuthButton title="Create account" onPress={() => {}} />
      <AuthDivider label="or sign up with" />
      <SocialAuthButton title="Continue with Apple" onPress={() => {}} />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  hint: { color: colors.textSecondary, fontSize: 9, marginTop: -7, marginBottom: 12 },
  footerRow: { flexDirection: "row", justifyContent: "center" },
  footerText: { color: colors.textSecondary, fontSize: 11 },
  link: { color: colors.coralDark, fontSize: 11, fontWeight: "900" },
});
