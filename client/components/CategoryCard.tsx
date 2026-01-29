import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Category } from "@/data/mockData";

interface CategoryCardProps {
  category: Category;
  onPress?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const categoryImages: { [key: string]: any } = {
  "1": require("../../assets/images/icon.png"),
  "2": require("../../assets/images/icon.png"),
  "3": require("../../assets/images/icon.png"),
  "4": require("../../assets/images/icon.png"),
  "5": require("../../assets/images/icon.png"),
  "6": require("../../assets/images/icon.png"),
  "7": require("../../assets/images/icon.png"),
  "8": require("../../assets/images/icon.png"),
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.container, animatedStyle]}
    >
      <View
        style={[
          styles.avatarContainer,
          { backgroundColor: theme.backgroundSecondary },
        ]}
      >
        <Feather
          name={category.icon as keyof typeof Feather.glyphMap}
          size={28}
          color={theme.primary}
        />
      </View>
      <ThemedText
        type="caption"
        numberOfLines={1}
        style={[styles.name, { color: theme.textSecondary }]}
      >
        {category.name}
      </ThemedText>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginRight: Spacing.lg,
    width: 70,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  name: {
    textAlign: "center",
  },
});
