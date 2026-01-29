import React, { useState, useCallback } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Image,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { Application } from "@/data/mockData";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const mockApplications: Application[] = [
  {
    id: "1",
    jobId: "1",
    jobTitle: "Garçom no Sábado",
    jobCategory: "Atendimento",
    status: "pending",
    appliedAt: "2025-01-28",
  },
  {
    id: "2",
    jobId: "3",
    jobTitle: "Eletricista Residencial",
    jobCategory: "Eletricista",
    status: "accepted",
    appliedAt: "2025-01-26",
  },
  {
    id: "3",
    jobId: "4",
    jobTitle: "Jardineiro para Condomínio",
    jobCategory: "Jardinagem",
    status: "rejected",
    appliedAt: "2025-01-24",
  },
];

function ApplicationCard({ application }: { application: Application }) {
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

  const getStatusColor = (status: Application["status"]) => {
    switch (status) {
      case "pending":
        return theme.warning;
      case "accepted":
        return theme.success;
      case "rejected":
        return theme.error;
      default:
        return theme.textSecondary;
    }
  };

  const getStatusText = (status: Application["status"]) => {
    switch (status) {
      case "pending":
        return "Em análise";
      case "accepted":
        return "Aprovada";
      case "rejected":
        return "Recusada";
      default:
        return status;
    }
  };

  const statusColor = getStatusColor(application.status);

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
        },
        Shadows.sm,
        animatedStyle,
      ]}
    >
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <ThemedText type="h4" numberOfLines={1} style={styles.jobTitle}>
            {application.jobTitle}
          </ThemedText>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: statusColor + "20" },
            ]}
          >
            <View
              style={[styles.statusDot, { backgroundColor: statusColor }]}
            />
            <ThemedText
              type="caption"
              style={[styles.statusText, { color: statusColor }]}
            >
              {getStatusText(application.status)}
            </ThemedText>
          </View>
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
            {application.jobCategory}
          </ThemedText>
        </View>

        <View style={styles.cardFooter}>
          <Feather name="calendar" size={14} color={theme.textSecondary} />
          <ThemedText
            type="caption"
            style={[styles.dateText, { color: theme.textSecondary }]}
          >
            Candidatura em {application.appliedAt}
          </ThemedText>
        </View>
      </View>
    </AnimatedPressable>
  );
}

export default function ApplicationsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();

  const [refreshing, setRefreshing] = useState(false);
  const [applications] = useState<Application[]>(mockApplications);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require("../../assets/images/empty-applications.png")}
        style={styles.emptyImage}
        resizeMode="contain"
      />
      <ThemedText type="h4" style={styles.emptyTitle}>
        Nenhuma candidatura ainda
      </ThemedText>
      <ThemedText
        type="small"
        style={[styles.emptyText, { color: theme.textSecondary }]}
      >
        Quando você se candidatar a uma vaga, ela aparecerá aqui para você
        acompanhar o status.
      </ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={applications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ApplicationCard application={item} />}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.lg,
            paddingBottom: tabBarHeight + Spacing.xl,
          },
          applications.length === 0 && styles.emptyList,
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    flexGrow: 1,
  },
  emptyList: {
    justifyContent: "center",
  },
  card: {
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
    overflow: "hidden",
  },
  cardContent: {
    padding: Spacing.lg,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
  },
  jobTitle: {
    flex: 1,
    marginRight: Spacing.md,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: Spacing.xs,
  },
  statusText: {
    fontWeight: "500",
  },
  categoryBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
  },
  categoryText: {
    fontWeight: "500",
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
  },
  dateText: {
    marginLeft: Spacing.sm,
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: Spacing["3xl"],
    paddingHorizontal: Spacing.xl,
  },
  emptyImage: {
    width: 150,
    height: 150,
    marginBottom: Spacing.xl,
  },
  emptyTitle: {
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  emptyText: {
    textAlign: "center",
  },
});
