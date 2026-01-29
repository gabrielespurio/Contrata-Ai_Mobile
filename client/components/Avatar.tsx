import React from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface AvatarProps {
  size?: number;
  name?: string;
  imageUri?: string;
  showEditButton?: boolean;
  onEditPress?: () => void;
}

export function Avatar({
  size = 80,
  name,
  imageUri,
  showEditButton = false,
  onEditPress,
}: AvatarProps) {
  const { theme } = useTheme();

  const getInitials = (name: string) => {
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.avatarContainer,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: theme.primaryLight,
            borderColor: theme.primary,
          },
        ]}
      >
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={[
              styles.image,
              {
                width: size,
                height: size,
                borderRadius: size / 2,
              },
            ]}
          />
        ) : name ? (
          <ThemedText
            type="h2"
            style={[styles.initials, { color: theme.primary }]}
          >
            {getInitials(name)}
          </ThemedText>
        ) : (
          <Feather name="user" size={size * 0.4} color={theme.primary} />
        )}
      </View>

      {showEditButton ? (
        <Pressable
          onPress={onEditPress}
          style={[
            styles.editButton,
            {
              backgroundColor: theme.primary,
              borderColor: theme.backgroundRoot,
            },
          ]}
        >
          <Feather name="edit-2" size={14} color="#FFFFFF" />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  avatarContainer: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
  },
  image: {
    resizeMode: "cover",
  },
  initials: {
    fontWeight: "600",
  },
  editButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
  },
});
