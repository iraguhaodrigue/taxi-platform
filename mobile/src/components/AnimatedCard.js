import React, { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

export default function AnimatedCard({ children, index = 0, delay = 0, style }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(24)).current;
  useEffect(() => {
    const startAt = delay + index * 100;
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 420, delay: startAt, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 420, delay: startAt, useNativeDriver: true }),
    ]).start();
  }, []);
  return (
    <Animated.View style={[{ opacity, transform: [{ translateY }] }, style]}>
      {children}
    </Animated.View>
  );
}
