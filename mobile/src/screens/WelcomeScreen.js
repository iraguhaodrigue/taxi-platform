import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PillButton from "../components/PillButton";
import AnimatedScreen from "../components/AnimatedScreen";
import { colors, radius, spacing, font } from "../theme";

// Landing page shown before login. Navy backdrop (layered translucent circles
// stand in for a gradient — no native gradient module needed).
export default function WelcomeScreen({ navigation }) {
  return (
    <AnimatedScreen style={{ backgroundColor: colors.header }}>
      <View style={styles.screen}>
        <View style={styles.circleTop} />
        <View style={styles.circleBottom} />

        <View style={styles.center}>
          <View style={styles.logoCircle}>
            <Ionicons name="car-sport" size={64} color={colors.primary} />
          </View>
          <Text style={styles.name}>Taxi Booking</Text>
          <Text style={styles.tag}>Your ride, anywhere in the city</Text>
        </View>

        <View style={styles.actions}>
          <PillButton title="Login" onPress={() => navigation.navigate("Login")} />
          <PillButton
            title="Create Account"
            color={colors.white}
            textColor={colors.header}
            onPress={() => navigation.navigate("Register")}
            style={{ marginTop: spacing.md }}
          />
        </View>
      </View>
    </AnimatedScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.header,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl * 3,
    paddingBottom: spacing.xl * 2,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  circleTop: {
    position: "absolute", top: -90, right: -70,
    width: 240, height: 240, borderRadius: 120,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  circleBottom: {
    position: "absolute", bottom: -60, left: -80,
    width: 220, height: 220, borderRadius: 110,
    backgroundColor: "rgba(30,111,255,0.18)",
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  logoCircle: {
    width: 120, height: 120, borderRadius: 60, backgroundColor: colors.white,
    alignItems: "center", justifyContent: "center", marginBottom: spacing.xl,
  },
  name: { fontFamily: font.familyBold, fontSize: 32, color: colors.white },
  tag: { fontFamily: font.familyRegular, fontSize: 15, color: colors.headerLink, marginTop: spacing.sm, textAlign: "center" },
  actions: {},
});
