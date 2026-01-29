import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useHeaderHeight } from "@react-navigation/elements";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { useAuth, UserType } from "@/contexts/AuthContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type SignupScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Signup"
>;

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<SignupScreenNavigationProp>();
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userType, setUserType] = useState<UserType>("provider");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!name.trim()) {
      newErrors.name = "Nome é obrigatório";
    }

    if (!email.trim()) {
      newErrors.email = "Email é obrigatório";
    } else if (!email.includes("@")) {
      newErrors.email = "Email inválido";
    }

    if (!password) {
      newErrors.password = "Senha é obrigatória";
    } else if (password.length < 6) {
      newErrors.password = "Senha deve ter pelo menos 6 caracteres";
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Senhas não conferem";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;

    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const success = await signup(
      name.trim(),
      email.toLowerCase().trim(),
      password,
      userType
    );

    setIsLoading(false);

    if (success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert(
        "Erro",
        "Este email já está cadastrado. Tente fazer login ou use outro email."
      );
    }
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing["2xl"],
        },
      ]}
    >
      <View style={styles.header}>
        <ThemedText type="h1">Criar Conta</ThemedText>
        <ThemedText
          type="small"
          style={[styles.subtitle, { color: theme.textSecondary }]}
        >
          Preencha seus dados para começar
        </ThemedText>
      </View>

      <View style={styles.userTypeContainer}>
        <ThemedText type="h4" style={styles.sectionTitle}>
          Eu sou:
        </ThemedText>
        <View style={styles.userTypeButtons}>
          <Pressable
            onPress={() => {
              setUserType("provider");
              Haptics.selectionAsync();
            }}
            style={[
              styles.userTypeButton,
              {
                backgroundColor:
                  userType === "provider"
                    ? theme.primaryLight
                    : theme.backgroundDefault,
                borderColor:
                  userType === "provider" ? theme.primary : theme.border,
              },
            ]}
          >
            <ThemedText
              type="body"
              style={{
                color: userType === "provider" ? theme.primary : theme.text,
                fontWeight: userType === "provider" ? "600" : "400",
              }}
            >
              Prestador de Serviço
            </ThemedText>
            <ThemedText
              type="caption"
              style={{ color: theme.textSecondary, marginTop: Spacing.xs }}
            >
              Quero oferecer meus serviços
            </ThemedText>
          </Pressable>

          <Pressable
            onPress={() => {
              setUserType("client");
              Haptics.selectionAsync();
            }}
            style={[
              styles.userTypeButton,
              {
                backgroundColor:
                  userType === "client"
                    ? theme.primaryLight
                    : theme.backgroundDefault,
                borderColor:
                  userType === "client" ? theme.primary : theme.border,
              },
            ]}
          >
            <ThemedText
              type="body"
              style={{
                color: userType === "client" ? theme.primary : theme.text,
                fontWeight: userType === "client" ? "600" : "400",
              }}
            >
              Contratante
            </ThemedText>
            <ThemedText
              type="caption"
              style={{ color: theme.textSecondary, marginTop: Spacing.xs }}
            >
              Quero contratar serviços
            </ThemedText>
          </Pressable>
        </View>
      </View>

      <View style={styles.form}>
        <Input
          label="Nome completo"
          placeholder="Seu nome"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          error={errors.name}
          icon="user"
        />

        <Input
          label="Email"
          placeholder="seu@email.com"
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
          placeholder="Mínimo 6 caracteres"
          value={password}
          onChangeText={setPassword}
          isPassword
          error={errors.password}
          icon="lock"
        />

        <Input
          label="Confirmar senha"
          placeholder="Digite a senha novamente"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          isPassword
          error={errors.confirmPassword}
          icon="lock"
        />

        <Button onPress={handleSignup} disabled={isLoading}>
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            "Cadastrar"
          )}
        </Button>
      </View>

      <View style={styles.loginContainer}>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          Já tem uma conta?{" "}
        </ThemedText>
        <Pressable onPress={() => navigation.goBack()}>
          <ThemedText type="link" style={{ color: theme.primary }}>
            Faça login
          </ThemedText>
        </Pressable>
      </View>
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
  header: {
    marginBottom: Spacing["2xl"],
  },
  subtitle: {
    marginTop: Spacing.sm,
  },
  userTypeContainer: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  userTypeButtons: {
    gap: Spacing.md,
  },
  userTypeButton: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
  },
  form: {
    marginBottom: Spacing.xl,
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
});
