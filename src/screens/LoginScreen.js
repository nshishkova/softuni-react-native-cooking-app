import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import useAuth from "../contexts/auth-context/useAuth";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";
import AuthDivider from "../components/auth/AuthDivider";
import SocialAuthButton from "../components/auth/SocialAuthButton";
import colors from "../theme/colors";
import { validateLogin, hasErrors } from "../utils/validation.utils";

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
    
    const [values, setValues] = useState({
      email: "",
      password: "",
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
  
    const changeHandler = (name, value) => {
      setValues((state) => ({
        ...state,
        [name]: value,
      }));
      setErrors((state) => ({ ...state, [name]: undefined }));
    };
  
    const submitHandler = async () => {
      const validationErrors = validateLogin(values);
      setErrors(validationErrors);

      if (hasErrors(validationErrors)) return;

      setIsSubmitting(true);
      await login(values.email.trim(), values.password);
      setIsSubmitting(false);
    };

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
      <AuthInput label="Email address" placeholder="you@example.com" icon="mail-outline" value={values.email} onChangeText={(text) => changeHandler("email", text)} keyboardType="email-address" error={errors.email} />
      <AuthInput label="Password" placeholder="Enter your password" icon="lock-closed-outline" value={values.password} onChangeText={(text) => changeHandler("password", text)} secureTextEntry error={errors.password} />
      {/* <Pressable style={styles.forgot} onPress={() => {}}>
        <Text style={styles.link}>Forgot password?</Text>
      </Pressable> */}
      <AuthButton title="Sign in" onPress={submitHandler} loading={isSubmitting} />
      {/* <AuthDivider /> */}
      {/* <SocialAuthButton onPress={() => {}} /> */}
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  forgot: { alignSelf: "flex-end", marginTop: -4, marginBottom: 14 },
  link: { color: colors.coralDark, fontSize: 11, fontWeight: "900" },
  footerRow: { flexDirection: "row", justifyContent: "center" },
  footerText: { color: colors.textSecondary, fontSize: 11 },
});
