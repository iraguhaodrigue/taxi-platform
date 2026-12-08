import React, { useRef } from "react";
import { Animated, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getToken, getMe, routeForRole } from "../api/client";
import { colors } from "../theme";

// Floating back button for screens without a header (iOS has no system back).
// Goes back when possible; otherwise to `fallback` if given, else the user's home.
export default function BackButton({ fallback }) {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (v) =>
    Animated.spring(scale, { toValue: v, useNativeDriver: true, friction: 7, tension: 120 }).start();

  async function handlePress() {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    if (fallback) {
      navigation.navigate(fallback);
      return;
    }
    if (!getToken()) {
      navigation.navigate("Welcome");
      return;
    }
    try {
      const me = await getMe();
      const home = routeForRole(me.role);
      if (home === "Main") navigation.navigate("Main", { screen: "Home" });
      else navigation.navigate(home);
    } catch {
      navigation.navigate("Welcome");
    }
  }

  return (
    <Animated.View
      style={[styles.wrap, { top: insets.top + 8, transform: [{ scale }] }]}
    >
      <Pressable
        onPress={handlePress}
        onPressIn={() => animateTo(0.9)}
        onPressOut={() => animateTo(1)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        style={styles.circle}
      >
        <Ionicons name="chevron-back" size={24} color={colors.text} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 16,
    zIndex: 100,
    elevation: 10,
  },
  circle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0D1B4C",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },
});
