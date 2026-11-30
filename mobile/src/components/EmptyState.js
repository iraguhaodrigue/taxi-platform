import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, font } from "../theme";

// A friendly, centered empty state: icon + title + one line of helper text.
export default function EmptyState({ icon = "information-circle-outline", title, text }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={40} color={colors.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {text ? <Text style={styles.text}>{text}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", justifyContent: "center", paddingVertical: spacing.xl * 2, paddingHorizontal: spacing.xl },
  iconCircle: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: colors.tintPrimary,
    alignItems: "center", justifyContent: "center", marginBottom: spacing.lg,
  },
  title: { fontFamily: font.family, fontSize: 17, color: colors.text, textAlign: "center", marginBottom: spacing.xs },
  text: { fontFamily: font.familyRegular, fontSize: 14, color: colors.textMuted, textAlign: "center", lineHeight: 20 },
});
