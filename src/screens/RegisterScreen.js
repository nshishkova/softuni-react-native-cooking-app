import React, { useState } from "react";
import useAuth from "../contexts/auth-context/useAuth";
import { View, Text, Pressable, StyleSheet } from "react-native";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";
import AuthDivider from "../components/auth/AuthDivider";
import SocialAuthButton from "../components/auth/SocialAuthButton";
import colors from "../theme/colors";
import { validateRegister, hasErrors, PASSWORD_MIN_LENGTH } from "../utils/validation.utils";

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const changeHandler = (name, value) => {
    setValues((state) => ({
      ...state,
      [name]: value,
    }));
    // Clear the error of the field the user is editing
    setErrors((state) => ({ ...state, [name]: undefined }));
  };

  const submitHandler = async () => {
    const validationErrors = validateRegister(values);
    setErrors(validationErrors);

    if (hasErrors(validationErrors)) return;

    setIsSubmitting(true);
    await register(values.email.trim(), values.password, values.name.trim());
    setIsSubmitting(false);
  };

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
      <AuthInput
        label="Your name"
        placeholder="Alex Morgan"
        icon="person-outline"
        value={values.name}
        onChangeText={(text) => changeHandler("name", text)}
        error={errors.name}
        autoCapitalize="words"
      />
      <AuthInput
        label="Email address"
        placeholder="you@example.com"
        icon="mail-outline"
        value={values.email}
        onChangeText={(text) => changeHandler("email", text)}
        error={errors.email}
        keyboardType="email-address"
      />
      <AuthInput
        label="Password"
        placeholder="Create a password"
        icon="lock-closed-outline"
        value={values.password}
        onChangeText={(text) => changeHandler("password", text)}
        error={errors.password}
        secureTextEntry
      />
      <AuthInput
        label="Confirm Password"
        placeholder="Confirm your password"
        icon="lock-closed-outline"
        value={values.confirmPassword}
        onChangeText={(text) => changeHandler("confirmPassword", text)}
        error={errors.confirmPassword}
        secureTextEntry
      />
      <Text style={styles.hint}>
        Use at least {PASSWORD_MIN_LENGTH} characters for a stronger password.
      </Text>
      <AuthButton title="Create account" onPress={submitHandler} loading={isSubmitting} />
      {/* <AuthDivider label="or sign up with" />
      <SocialAuthButton title="Continue with Apple" onPress={() => {}} /> */}
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  hint: {
    color: colors.textSecondary,
    fontSize: 9,
    marginTop: -7,
    marginBottom: 12,
  },
  footerRow: { flexDirection: "row", justifyContent: "center" },
  footerText: { color: colors.textSecondary, fontSize: 11 },
  link: { color: colors.coralDark, fontSize: 11, fontWeight: "900" },
});
