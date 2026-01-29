import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Image,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Login"
>;

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = "Email é obrigatório";
    } else if (!email.includes("@")) {
      newErrors.email = "Email inválido";
    }

    if (!password) {
      newErrors.password = "Senha é obrigatória";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const success = await login(email.toLowerCase().trim(), password);

    setIsLoading(false);

    if (success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert(
        "Erro",
        "Email ou senha incorretos. Verifique seus dados e tente novamente."
      );
    }
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + Spacing["4xl"],
          paddingBottom: insets.bottom + Spacing["2xl"],
        },
      ]}
    >
      <View style={styles.logoContainer}>
        <View
          style={[
            styles.logoBorder,
            { borderColor: theme.primary },
          ]}
        >
          <Image
            source={require("../../assets/images/icon.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <ThemedText type="h1" style={styles.appName}>
          Contrata AI
        </ThemedText>
        <ThemedText
          type="small"
          style={[styles.subtitle, { color: theme.textSecondary }]}
        >
          Insira suas credenciais abaixo
        </ThemedText>
      </View>

      <View style={styles.form}>
        <Input
          label="Email"
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          error={errors.email}
          icon="mail"
        />

        <Input
          label="Senha"
          placeholder="Senha"
          value={password}
          onChangeText={setPassword}
          isPassword
          error={errors.password}
          icon="lock"
        />

        <Button onPress={handleLogin} disabled={isLoading}>
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            "Entrar"
          )}
        </Button>

        <Pressable style={styles.forgotPassword}>
          <ThemedText
            type="small"
            style={[styles.link, { color: theme.textSecondary }]}
          >
            Esqueci minha senha
          </ThemedText>
        </Pressable>
      </View>

      <View style={styles.signupContainer}>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          Não tem uma conta?{" "}
        </ThemedText>
        <Pressable onPress={() => navigation.navigate("Signup")}>
          <ThemedText type="link" style={{ color: theme.primary }}>
            Crie uma agora
          </ThemedText>
        </Pressable>
      </View>

      <View style={styles.dividerContainer}>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <ThemedText
          type="caption"
          style={[styles.dividerText, { color: theme.textSecondary }]}
        >
          Ou entre com
        </ThemedText>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
      </View>

      <View style={styles.socialButtons}>
        <Pressable
          style={[
            styles.socialButton,
            { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
          ]}
        >
          <Image
            source={{ uri: "https://www.google.com/favicon.ico" }}
            style={styles.socialIcon}
          />
          <ThemedText type="body">Continue with Google</ThemedText>
        </Pressable>

        <Pressable
          style={[
            styles.socialButton,
            { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
          ]}
        >
          <ThemedText type="h4" style={styles.appleIcon}>
            
          </ThemedText>
          <ThemedText type="body">Continue with Apple</ThemedText>
        </Pressable>
      </View>

      <Pressable style={styles.aboutLink}>
        <ThemedText
          type="small"
          style={[styles.aboutText, { color: theme.textSecondary }]}
        >
          Quero conhecer o Contrata AI
        </ThemedText>
      </Pressable>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: Spacing["2xl"],
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  logoBorder: {
    borderWidth: 3,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
  },
  logo: {
    width: 60,
    height: 60,
  },
  appName: {
    marginBottom: Spacing.sm,
  },
  subtitle: {
    textAlign: "center",
  },
  form: {
    marginBottom: Spacing.xl,
  },
  forgotPassword: {
    alignItems: "center",
    marginTop: Spacing.lg,
  },
  link: {
    textDecorationLine: "underline",
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: Spacing["2xl"],
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: Spacing.lg,
  },
  socialButtons: {
    gap: Spacing.md,
    marginBottom: Spacing["2xl"],
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    gap: Spacing.md,
  },
  socialIcon: {
    width: 20,
    height: 20,
  },
  appleIcon: {
    fontSize: 20,
  },
  aboutLink: {
    alignItems: "center",
    marginTop: "auto",
  },
  aboutText: {
    textDecorationLine: "underline",
  },
});
