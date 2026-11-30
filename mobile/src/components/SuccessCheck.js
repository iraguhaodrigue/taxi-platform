import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme";

// A checkmark that springs in — shown when a booking is confirmed.
export default function SuccessCheck({ size = 72, color = colors.success }) {
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, { toValue: 1, friction: 5, tension: 90, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={{ alignItems: "center", transform: [{ scale }] }}>
      <Ionicons name="checkmark-circle" size={size} color={color} />
    </Animated.View>
  );
}
