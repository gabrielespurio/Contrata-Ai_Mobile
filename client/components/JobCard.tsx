import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows, Typography } from "@/constants/theme";
import { Job } from "@/data/mockData";

interface JobCardProps {
  job: Job;
  onPress?: () => void;
  onApply?: () => void;
  showApplyButton?: boolean;
  disabled?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function JobCard({
  job,
  onPress,
  onApply,
  showApplyButton = true,
  disabled = false,
}: JobCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const handleApply = () => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onApply?.();
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
        },
        Shadows.sm,
        animatedStyle,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <ThemedText type="h4" numberOfLines={1} style={styles.title}>
            {job.title}
          </ThemedText>
          {job.urgent ? (
            <View
              style={[
                styles.urgentBadge,
                { backgroundColor: theme.error + "20" },
              ]}
            >
              <Feather name="zap" size={12} color={theme.error} />
            </View>
          ) : null}
        </View>
        <View
          style={[
            styles.categoryBadge,
            { backgroundColor: theme.primaryLight },
          ]}
        >
          <ThemedText
            type="caption"
            style={[styles.categoryText, { color: theme.primary }]}
          >
            {job.category}
          </ThemedText>
        </View>
      </View>

      <ThemedText
        type="small"
        numberOfLines={2}
        style={[styles.description, { color: theme.textSecondary }]}
      >
        {job.description}
      </ThemedText>

      <View style={styles.footer}>
        <View style={styles.infoRow}>
          {job.price ? (
            <View style={styles.infoItem}>
              <ThemedText
                type="body"
                style={[styles.price, { color: theme.primary }]}
              >
                {job.price}
              </ThemedText>
            </View>
          ) : null}
          <View style={styles.infoItem}>
            <Feather name="map-pin" size={14} color={theme.textSecondary} />
            <ThemedText
              type="caption"
              style={[styles.infoText, { color: theme.textSecondary }]}
            >
              {job.location}
            </ThemedText>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <ThemedText
            type="caption"
            style={{ color: theme.textSecondary }}
          >
            Criado em {job.createdAt}
          </ThemedText>

          {showApplyButton ? (
            <Pressable
              onPress={handleApply}
              disabled={disabled}
              style={[
                styles.applyButton,
                {
                  backgroundColor: disabled
                    ? theme.textSecondary
                    : theme.primary,
                },
              ]}
            >
              <ThemedText
                type="small"
                style={[styles.applyButtonText, { color: "#FFFFFF" }]}
              >
                Candidatar-se
              </ThemedText>
            </Pressable>
          ) : null}
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  title: {
    flex: 1,
  },
  urgentBadge: {
    marginLeft: Spacing.sm,
    padding: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginLeft: Spacing.sm,
  },
  categoryText: {
    fontWeight: "500",
  },
  description: {
    marginBottom: Spacing.md,
  },
  footer: {
    gap: Spacing.sm,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  infoText: {
    marginLeft: Spacing.xs,
  },
  price: {
    fontWeight: "600",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  applyButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  applyButtonText: {
    fontWeight: "600",
  },
});
