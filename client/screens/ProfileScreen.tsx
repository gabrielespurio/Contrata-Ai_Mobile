import React from "react";
import { View, StyleSheet, Alert, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Avatar } from "@/components/Avatar";
import { ProfileMenuItem } from "@/components/ProfileMenuItem";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius } from "@/constants/theme";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      "Sair da conta",
      "Tem certeza que deseja sair?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sair",
          style: "destructive",
          onPress: async () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            await logout();
          },
        },
      ]
    );
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Feather
          key={i}
          name={i <= rating ? "star" : "star"}
          size={16}
          color={i <= rating ? theme.warning : theme.border}
          style={{ marginRight: 2 }}
        />
      );
    }
    return stars;
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: tabBarHeight + Spacing.xl,
          },
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.profileHeader,
            { backgroundColor: theme.primary },
          ]}
        >
          <View style={styles.avatarSection}>
            <Avatar
              size={90}
              name={user?.name}
              showEditButton
              onEditPress={() => {}}
            />
            <View style={styles.userInfo}>
              <ThemedText type="h2" style={styles.userName}>
                {user?.name}
              </ThemedText>
              <View style={styles.roleContainer}>
                <ThemedText type="small" style={styles.roleText}>
                  Perfil{" "}
                  {user?.userType === "provider" ? "Prestador" : "Contratante"}
                </ThemedText>
                <View style={styles.ratingRow}>
                  {renderStars(user?.rating || 0)}
                </View>
              </View>
            </View>
          </View>

          <View
            style={[
              styles.profileCompletion,
              { backgroundColor: "rgba(255,255,255,0.2)" },
            ]}
          >
            <Feather name="alert-circle" size={16} color="#FFFFFF" />
            <ThemedText type="small" style={styles.completionText}>
              Perfil incompleto
            </ThemedText>
          </View>
        </View>

        <View style={styles.menuSection}>
          <ThemedText
            type="caption"
            style={[styles.sectionLabel, { color: theme.textSecondary }]}
          >
            Dados pessoais
          </ThemedText>

          <ProfileMenuItem
            icon="grid"
            title="Dashboard administrativo"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="user"
            title="Dados Pessoais"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="settings"
            title="Configurações"
            onPress={() => {}}
          />
        </View>

        <View style={styles.menuSection}>
          <ThemedText
            type="caption"
            style={[styles.sectionLabel, { color: theme.textSecondary }]}
          >
            Geral
          </ThemedText>

          <ProfileMenuItem
            icon="help-circle"
            title="Suporte"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="file-text"
            title="Termos e serviços"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="shield"
            title="Segurança"
            onPress={() => {}}
          />
        </View>

        <View style={styles.menuSection}>
          <ProfileMenuItem
            icon="log-out"
            title="Sair da conta"
            onPress={handleLogout}
            danger
          />
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    flexGrow: 1,
  },
  profileHeader: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  avatarSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  userInfo: {
    marginLeft: Spacing.lg,
    flex: 1,
  },
  userName: {
    color: "#FFFFFF",
    marginBottom: Spacing.xs,
  },
  roleContainer: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  roleText: {
    color: "rgba(255,255,255,0.9)",
  },
  ratingRow: {
    flexDirection: "row",
  },
  profileCompletion: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    alignSelf: "flex-start",
  },
  completionText: {
    color: "#FFFFFF",
    marginLeft: Spacing.sm,
  },
  menuSection: {
    marginBottom: Spacing.xl,
  },
  sectionLabel: {
    marginBottom: Spacing.sm,
    marginLeft: Spacing.sm,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
