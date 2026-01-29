import React, { useState, useCallback } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  ScrollView,
  RefreshControl,
  Pressable,
  Image,
  Modal,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { JobCard } from "@/components/JobCard";
import { CategoryCard } from "@/components/CategoryCard";
import { ScheduledServiceCard } from "@/components/ScheduledServiceCard";
import { SubscriptionBanner } from "@/components/SubscriptionBanner";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import { mockJobs, categories, mockScheduledServices, Job } from "@/data/mockData";

type ModalType = "success" | "limit" | null;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const { user, canApply, applyToJob, getApplicationsRemaining } = useAuth();

  const [refreshing, setRefreshing] = useState(false);
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [appliedJobTitle, setAppliedJobTitle] = useState("");

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleApply = async (job: Job) => {
    if (!canApply()) {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
      setModalType("limit");
      return;
    }

    const success = await applyToJob();
    if (success) {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      setAppliedJobTitle(job.title);
      setModalType("success");
    }
  };

  const filteredJobs = selectedCategory
    ? jobs.filter((job) => job.category === selectedCategory)
    : jobs;

  const renderHeader = () => (
    <View>
      <View style={styles.greetingContainer}>
        <View style={styles.greetingRow}>
          <View>
            <View style={styles.greetingTextRow}>
              <ThemedText type="h2">Olá, {user?.name?.split(" ")[0]}</ThemedText>
              <Pressable style={styles.searchIcon}>
                <Feather name="search" size={22} color={theme.text} />
              </Pressable>
            </View>
            <ThemedText
              type="caption"
              style={[styles.modeText, { color: theme.textSecondary }]}
            >
              O que você está buscando hoje?
            </ThemedText>
          </View>
        </View>

        <View
          style={[
            styles.modeBadge,
            { backgroundColor: theme.primaryLight },
          ]}
        >
          <ThemedText type="caption" style={{ color: theme.primary }}>
            Você está no modo:{" "}
            <ThemedText type="caption" style={{ color: theme.primary, fontWeight: "600" }}>
              {user?.userType === "provider" ? "Prestador" : "Contratante"}
            </ThemedText>
          </ThemedText>
        </View>
      </View>

      {user?.userType === "provider" ? (
        <SubscriptionBanner onUpgrade={() => {}} />
      ) : null}

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="h3">Serviços agendados</ThemedText>
          <Pressable>
            <ThemedText type="link" style={{ color: theme.primary }}>
              Ver mais
            </ThemedText>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {mockScheduledServices.length > 0 ? (
            mockScheduledServices.map((service) => (
              <ScheduledServiceCard
                key={service.id}
                title={service.title}
                date={service.date}
                time={service.time}
              />
            ))
          ) : (
            <View
              style={[
                styles.emptyServiceCard,
                { backgroundColor: theme.backgroundDefault },
              ]}
            >
              <Feather name="calendar" size={24} color={theme.textSecondary} />
              <ThemedText
                type="small"
                style={{ color: theme.textSecondary, marginTop: Spacing.sm }}
              >
                Nenhum serviço agendado
              </ThemedText>
            </View>
          )}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="h3">Categorias</ThemedText>
          <Pressable>
            <ThemedText type="link" style={{ color: theme.primary }}>
              Ver mais
            </ThemedText>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={() => {
                setSelectedCategory(
                  selectedCategory === category.name ? null : category.name
                );
                Haptics.selectionAsync();
              }}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="h3">Top vagas de serviço</ThemedText>
          <Pressable>
            <ThemedText type="link" style={{ color: theme.primary }}>
              Ver mais
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require("../../assets/images/empty-jobs.png")}
        style={styles.emptyImage}
        resizeMode="contain"
      />
      <ThemedText type="h4" style={styles.emptyTitle}>
        Nenhuma vaga disponível
      </ThemedText>
      <ThemedText
        type="small"
        style={[styles.emptyText, { color: theme.textSecondary }]}
      >
        {selectedCategory
          ? `Não encontramos vagas para ${selectedCategory}. Tente outra categoria.`
          : "Não há vagas disponíveis no momento. Volte mais tarde!"}
      </ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={filteredJobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <JobCard
            job={item}
            onApply={() => handleApply(item)}
            showApplyButton={user?.userType === "provider"}
            disabled={user?.userType === "provider" && !canApply()}
          />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.lg,
            paddingBottom: tabBarHeight + Spacing.xl,
          },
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

      <Modal
        visible={modalType === "success"}
        transparent
        animationType="fade"
        onRequestClose={() => setModalType(null)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalType(null)}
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
                { backgroundColor: theme.success + "15" },
              ]}
            >
              <Feather name="check-circle" size={40} color={theme.success} />
            </View>
            <ThemedText type="h3" style={styles.modalTitle}>
              Candidatura enviada!
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.modalMessage, { color: theme.textSecondary }]}
            >
              Você se candidatou para "{appliedJobTitle}". Boa sorte!
            </ThemedText>
            <Button onPress={() => setModalType(null)} style={styles.modalButton}>
              Entendi
            </Button>
          </View>
        </Pressable>
      </Modal>

      <Modal
        visible={modalType === "limit"}
        transparent
        animationType="fade"
        onRequestClose={() => setModalType(null)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalType(null)}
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
                { backgroundColor: theme.warning + "15" },
              ]}
            >
              <Feather name="alert-triangle" size={40} color={theme.warning} />
            </View>
            <ThemedText type="h3" style={styles.modalTitle}>
              Limite atingido
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.modalMessage, { color: theme.textSecondary }]}
            >
              Você atingiu o limite de candidaturas semanais do seu plano. Faça upgrade para continuar se candidatando!
            </ThemedText>
            <View style={styles.modalButtonsRow}>
              <Button
                variant="outline"
                onPress={() => setModalType(null)}
                style={styles.modalButtonHalf}
              >
                Fechar
              </Button>
              <Button onPress={() => setModalType(null)} style={styles.modalButtonHalf}>
                Ver planos
              </Button>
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
  listContent: {
    paddingHorizontal: Spacing.lg,
    flexGrow: 1,
  },
  greetingContainer: {
    marginBottom: Spacing.xl,
  },
  greetingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  greetingTextRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  searchIcon: {
    marginLeft: Spacing.md,
  },
  modeText: {
    marginTop: Spacing.xs,
  },
  modeBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginTop: Spacing.md,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  horizontalScroll: {
    paddingRight: Spacing.lg,
  },
  emptyServiceCard: {
    width: 280,
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: Spacing["3xl"],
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
    paddingHorizontal: Spacing.xl,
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
    width: 80,
    height: 80,
    borderRadius: 40,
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
  modalButton: {
    width: "100%",
  },
  modalButtonsRow: {
    flexDirection: "row",
    gap: Spacing.md,
    width: "100%",
  },
  modalButtonHalf: {
    flex: 1,
  },
});
