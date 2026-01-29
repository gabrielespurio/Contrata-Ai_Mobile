import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";

interface ScheduledServiceCardProps {
  title: string;
  date: string;
  time: string;
  onPress?: () => void;
}

export function ScheduledServiceCard({
  title,
  date,
  time,
  onPress,
}: ScheduledServiceCardProps) {
  const { theme } = useTheme();

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <LinearGradient
        colors={[theme.primary, theme.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Image
              source={require("../../assets/images/icon.png")}
              style={styles.icon}
              resizeMode="contain"
            />
          </View>
          <View style={styles.textContainer}>
            <ThemedText type="h4" style={styles.title}>
              {title}
            </ThemedText>
            <View style={styles.dateRow}>
              <ThemedText type="small" style={styles.dateText}>
                {date}
              </ThemedText>
              <View style={styles.timeBadge}>
                <Feather name="clock" size={12} color="#FFFFFF" />
                <ThemedText type="caption" style={styles.timeText}>
                  {time}
                </ThemedText>
              </View>
            </View>
            <Pressable style={styles.detailsButton}>
              <ThemedText type="caption" style={styles.detailsText}>
                Ver detalhes
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: Spacing.lg,
    borderRadius: BorderRadius.md,
    ...Shadows.md,
  },
  gradient: {
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    width: 280,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  icon: {
    width: 30,
    height: 30,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: "#FFFFFF",
    marginBottom: Spacing.xs,
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  dateText: {
    color: "rgba(255,255,255,0.8)",
  },
  timeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    marginLeft: Spacing.sm,
  },
  timeText: {
    color: "#FFFFFF",
    marginLeft: 4,
  },
  detailsButton: {
    alignSelf: "flex-start",
  },
  detailsText: {
    color: "#FFFFFF",
    textDecorationLine: "underline",
  },
});
