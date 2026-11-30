import React, { useEffect, useRef } from "react";
import { Animated, View, StyleSheet } from "react-native";
import { colors, radius, spacing, cardShadow } from "../theme";

// A single shimmering grey block.
export function Skeleton({ width, height = 14, radius: r = 8, style }) {
  const opacity = useRef(new Animated.Value(0.35)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.35, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  return (
    <Animated.View
      style={[{ width, height, borderRadius: r, backgroundColor: colors.border, opacity }, style]}
    />
  );
}

// A card-shaped placeholder that mimics a list row while data loads.
export function SkeletonCard() {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Skeleton width="55%" height={16} />
        <Skeleton width={56} height={16} />
      </View>
      <Skeleton width="80%" height={12} style={{ marginTop: spacing.md }} />
      <Skeleton width="40%" height={12} style={{ marginTop: spacing.sm }} />
    </View>
  );
}

// A list of skeleton cards.
export function SkeletonList({ count = 4 }) {
  return (
    <View style={{ padding: spacing.lg }}>
      {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...cardShadow,
  },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
});

export default Skeleton;
