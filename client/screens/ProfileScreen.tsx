import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Modal, Pressable, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Avatar } from "@/components/Avatar";
import { ProfileMenuItem } from "@/components/ProfileMenuItem";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius } from "@/constants/theme";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const { user, logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = async () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    setShowLogoutModal(false);
    await logout();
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

      <Modal
        visible={showLogoutModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowLogoutModal(false)}
        >
          <View
            style={[
              styles.modalContent,
              { backgroundColor: theme.backgroundRoot },
            ]}
          >
            <View
              style={[
                styles.modalIconContainer,
                { backgroundColor: theme.error + "15" },
              ]}
            >
              <Feather name="log-out" size={32} color={theme.error} />
            </View>
            <ThemedText type="h3" style={styles.modalTitle}>
              Sair da conta
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.modalMessage, { color: theme.textSecondary }]}
            >
              Tem certeza que deseja sair da sua conta?
            </ThemedText>
            <View style={styles.modalButtons}>
              <Button
                variant="outline"
                onPress={() => setShowLogoutModal(false)}
                style={styles.modalButton}
              >
                Cancelar
              </Button>
              <Pressable
                onPress={confirmLogout}
                style={[
                  styles.modalButton,
                  styles.logoutButton,
                  { backgroundColor: theme.error },
                ]}
              >
                <ThemedText type="body" style={{ color: "#FFFFFF", fontWeight: "600" }}>
                  Sair
                </ThemedText>
              </Pressable>
            </View>
          </View>
        </Pressable>
      </Modal>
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  modalContent: {
    width: "100%",
    maxWidth: 340,
    borderRadius: BorderRadius.lg,
    padding: Spacing["2xl"],
    alignItems: "center",
  },
  modalIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  modalMessage: {
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  modalButtons: {
    flexDirection: "row",
    gap: Spacing.md,
    width: "100%",
  },
  modalButton: {
    flex: 1,
  },
  logoutButton: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
});
