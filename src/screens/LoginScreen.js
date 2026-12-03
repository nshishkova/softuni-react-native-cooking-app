import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";
import AuthDivider from "../components/auth/AuthDivider";
import SocialAuthButton from "../components/auth/SocialAuthButton";
import colors from "../theme/colors";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <AuthLayout
      title="Welcome back! 👋"
      subtitle="Sign in to save your favorite recipes and keep your food diary close."
      footer={
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>New to Foodie? </Text>
          <Pressable onPress={() => navigation?.navigate("Register")}>
            <Text style={styles.link}>Create account</Text>
          </Pressable>
        </View>
      }
    >
      <AuthInput label="Email address" placeholder="you@example.com" icon="mail-outline" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <AuthInput label="Password" placeholder="Enter your password" icon="lock-closed-outline" value={password} onChangeText={setPassword} secureTextEntry />
      <Pressable style={styles.forgot} onPress={() => {}}>
        <Text style={styles.link}>Forgot password?</Text>
      </Pressable>
      <AuthButton title="Sign in" onPress={() => {}} />
      <AuthDivider />
      <SocialAuthButton onPress={() => {}} />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  forgot: { alignSelf: "flex-end", marginTop: -4, marginBottom: 14 },
  link: { color: colors.coralDark, fontSize: 11, fontWeight: "900" },
  footerRow: { flexDirection: "row", justifyContent: "center" },
  footerText: { color: colors.textSecondary, fontSize: 11 },
});
