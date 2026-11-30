import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";

// A card wrapper that fades + scales in. In a list, pass the item index so
// each row is staggered by index × 60ms for a smooth cascade.
export default function AnimatedCard({ children, index = 0, style }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    const delay = Math.min(index, 8) * 60; // cap the stagger so long lists don't lag
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 280, delay, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, delay, friction: 7, tension: 60, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[style, { opacity, transform: [{ scale }] }]}>
      {children}
    </Animated.View>
  );
}
