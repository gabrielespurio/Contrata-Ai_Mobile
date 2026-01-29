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
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { Job, mockJobs } from "@/data/mockData";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ClientJob extends Job {
  applicantCount: number;
}

const mockClientJobs: ClientJob[] = mockJobs.slice(0, 2).map((job, index) => ({
  ...job,
  applicantCount: [3, 7][index],
}));

function ClientJobCard({
  job,
  onPress,
}: {
  job: ClientJob;
  onPress?: () => void;
}) {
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

  return (
    <AnimatedPressable
      onPress={onPress}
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
            {job.title}
          </ThemedText>
          <View
            style={[
              styles.applicantBadge,
              { backgroundColor: theme.primaryLight },
            ]}
          >
            <Feather name="users" size={12} color={theme.primary} />
            <ThemedText
              type="caption"
              style={[styles.applicantText, { color: theme.primary }]}
            >
              {job.applicantCount} candidatos
            </ThemedText>
          </View>
        </View>

        <View
          style={[
            styles.categoryBadge,
            { backgroundColor: theme.backgroundSecondary },
          ]}
        >
          <ThemedText
            type="caption"
            style={{ color: theme.textSecondary }}
          >
            {job.category}
          </ThemedText>
        </View>

        <ThemedText
          type="small"
          numberOfLines={2}
          style={[styles.description, { color: theme.textSecondary }]}
        >
          {job.description}
        </ThemedText>

        <View style={styles.cardFooter}>
          <View style={styles.footerInfo}>
            <Feather name="map-pin" size={14} color={theme.textSecondary} />
            <ThemedText
              type="caption"
              style={[styles.footerText, { color: theme.textSecondary }]}
            >
              {job.location}
            </ThemedText>
          </View>
          <View style={styles.footerInfo}>
            <Feather name="calendar" size={14} color={theme.textSecondary} />
            <ThemedText
              type="caption"
              style={[styles.footerText, { color: theme.textSecondary }]}
            >
              {job.createdAt}
            </ThemedText>
          </View>
        </View>
      </View>
    </AnimatedPressable>
  );
}

export default function ClientJobsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const { user } = useAuth();

  const [refreshing, setRefreshing] = useState(false);
  const [jobs] = useState<ClientJob[]>(mockClientJobs);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require("../../assets/images/empty-jobs.png")}
        style={styles.emptyImage}
        resizeMode="contain"
      />
      <ThemedText type="h4" style={styles.emptyTitle}>
        Publique sua primeira vaga
      </ThemedText>
      <ThemedText
        type="small"
        style={[styles.emptyText, { color: theme.textSecondary }]}
      >
        Comece a encontrar os melhores prestadores de serviço para suas
        necessidades.
      </ThemedText>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View>
        <ThemedText type="h2">Olá, {user?.name?.split(" ")[0]}</ThemedText>
        <ThemedText
          type="caption"
          style={[styles.subtitle, { color: theme.textSecondary }]}
        >
          Gerencie suas vagas publicadas
        </ThemedText>
      </View>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ClientJobCard job={item} onPress={() => {}} />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.lg,
            paddingBottom: tabBarHeight + Spacing.xl + 70,
          },
          jobs.length === 0 && styles.emptyList,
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

      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }}
        style={[
          styles.fab,
          {
            backgroundColor: theme.primary,
            bottom: tabBarHeight + Spacing.xl,
          },
          Shadows.lg,
        ]}
      >
        <Feather name="plus" size={24} color="#FFFFFF" />
      </Pressable>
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
  header: {
    marginBottom: Spacing.xl,
  },
  subtitle: {
    marginTop: Spacing.xs,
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
  applicantBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
  },
  applicantText: {
    fontWeight: "600",
  },
  categoryBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.sm,
  },
  description: {
    marginBottom: Spacing.md,
  },
  cardFooter: {
    flexDirection: "row",
    gap: Spacing.lg,
  },
  footerInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  footerText: {
    marginLeft: Spacing.xs,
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
  fab: {
    position: "absolute",
    right: Spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
});
