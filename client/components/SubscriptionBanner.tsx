import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useAuth, SubscriptionPlan } from "@/contexts/AuthContext";

interface SubscriptionBannerProps {
  onUpgrade?: () => void;
}

export function SubscriptionBanner({ onUpgrade }: SubscriptionBannerProps) {
  const { theme } = useTheme();
  const { user, getApplicationsRemaining, getMaxApplications } = useAuth();

  if (!user || user.userType !== "provider") return null;

  const remaining = getApplicationsRemaining();
  const max = getMaxApplications();
  const isLow = remaining <= 1 && user.plan !== "premium";

  const getPlanColor = (plan: SubscriptionPlan) => {
    switch (plan) {
      case "free":
        return theme.tierFree;
      case "starter":
        return theme.tierStarter;
      case "premium":
        return theme.tierPremium;
      default:
        return theme.tierFree;
    }
  };

  const getPlanName = (plan: SubscriptionPlan) => {
    switch (plan) {
      case "free":
        return "Gratuito";
      case "starter":
        return "Starter";
      case "premium":
        return "Premium";
      default:
        return "Gratuito";
    }
  };

  const planColor = getPlanColor(user.plan);

  const handleUpgrade = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onUpgrade?.();
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isLow ? theme.warning + "15" : planColor + "15",
          borderColor: isLow ? theme.warning : planColor,
        },
      ]}
    >
      <View style={styles.leftContent}>
        <View style={styles.planRow}>
          <View
            style={[styles.planBadge, { backgroundColor: planColor }]}
          >
            <ThemedText type="caption" style={styles.planText}>
              {getPlanName(user.plan)}
            </ThemedText>
          </View>
          {isLow ? (
            <Feather
              name="alert-circle"
              size={16}
              color={theme.warning}
              style={styles.alertIcon}
            />
          ) : null}
        </View>
        <ThemedText type="small" style={{ color: theme.text }}>
          {user.plan === "premium"
            ? "Candidaturas ilimitadas"
            : `${remaining} de ${max} candidaturas restantes`}
        </ThemedText>
      </View>

      {user.plan !== "premium" ? (
        <Pressable
          onPress={handleUpgrade}
          style={[styles.upgradeButton, { backgroundColor: theme.primary }]}
        >
          <ThemedText type="caption" style={styles.upgradeText}>
            Fazer upgrade
          </ThemedText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  leftContent: {
    flex: 1,
  },
  planRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  planBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  planText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  alertIcon: {
    marginLeft: Spacing.sm,
  },
  upgradeButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  upgradeText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
