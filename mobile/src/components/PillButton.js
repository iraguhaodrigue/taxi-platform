import React, { useRef } from "react";
import { Text, Pressable, Animated, ActivityIndicator, StyleSheet } from "react-native";
import { colors, radius, font } from "../theme";

// A blue pill button. Same onPress semantics as the old <Button>, plus a
// subtle scale-down (0.96) on press-in and spring back on release.
export default function PillButton({
  title,
  onPress,
  color = colors.primary,
  textColor = colors.white,
  disabled = false,
  loading = false,
  style,
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const animateTo = (v) =>
    Animated.spring(scale, { toValue: v, useNativeDriver: true, friction: 7, tension: 120 }).start();

  const bg = disabled ? colors.border : color;

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={() => animateTo(0.96)}
        onPressOut={() => animateTo(1)}
        disabled={disabled || loading}
        style={[styles.btn, { backgroundColor: bg }, style]}
      >
        {loading ? (
          <ActivityIndicator color={textColor} />
        ) : (
          <Text style={[styles.text, { color: disabled ? colors.textMuted : textColor }]}>
            {title}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: radius.button,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontFamily: font.family,
    fontSize: 16,
  },
});
