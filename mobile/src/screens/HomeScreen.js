import React, { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";
import AnimatedScreen from "../components/AnimatedScreen";
import AnimatedCard from "../components/AnimatedCard";
import PulseDot from "../components/PulseDot";
import { SkeletonCard } from "../components/Skeleton";
import { getMe, getNearbyTaxis, getMyBookings } from "../api/client";
import { colors, radius, spacing, font, cardShadow } from "../theme";

const TYPES = [
  { key: "taxi", label: "Taxi", icon: "car" },
  { key: "safari", label: "Safari", icon: "trail-sign" },
  { key: "private_car", label: "Private car", icon: "car-sport" },
];

export default function HomeScreen({ navigation }) {
  const [firstName, setFirstName] = useState("");
  const [taxis, setTaxis] = useState([]);
  const [loadingTaxis, setLoadingTaxis] = useState(true);
  const [activeBooking, setActiveBooking] = useState(null);

  useEffect(() => {
    getMe()
      .then((m) => setFirstName((m.full_name || "").split(" ")[0] || "there"))
      .catch(() => {});

    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") { setLoadingTaxis(false); return; }
        const pos = await Location.getCurrentPositionAsync({});
        const data = await getNearbyTaxis(pos.coords.latitude, pos.coords.longitude, 5, null);
        setTaxis(data);
      } catch {
        // leave empty
      } finally {
        setLoadingTaxis(false);
      }
    })();
  }, []);

  // Keep the navy header greeting in sync with the loaded name.
  useEffect(() => {
    navigation.setOptions({ title: firstName ? `Hello, ${firstName} 👋` : "Home" });
  }, [firstName]);

  // Refresh the active-trip banner whenever the tab is focused.
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      getMyBookings()
        .then((list) => {
          if (!alive) return;
          setActiveBooking((list || []).find((b) => ["accepted", "ongoing"].includes(b.status)) || null);
        })
        .catch(() => {});
      return () => { alive = false; };
    }, [])
  );

  function openList(type) {
    navigation.navigate("NearbyTaxis", type ? { initialType: type } : undefined);
  }

  function openActiveTrip() {
    if (!activeBooking) return;
    navigation.navigate("Trip", {
      booking: activeBooking,
      taxi: { id: activeBooking.vehicle_id, plate_number: "Your taxi", driver_name: "Driver" },
    });
  }

  return (
    <AnimatedScreen style={{ backgroundColor: colors.screen }}>
      <ScrollView contentContainerStyle={styles.body}>
        {activeBooking && (
          <AnimatedCard index={0}>
            <TouchableOpacity style={styles.activeBanner} onPress={openActiveTrip} activeOpacity={0.85}>
              <View style={{ flex: 1 }}>
                <Text style={styles.activeText}>You have an active trip</Text>
                <Text style={styles.activeSub}>Tap to follow it live</Text>
              </View>
              <Text style={styles.activeAction}>View map →</Text>
            </TouchableOpacity>
          </AnimatedCard>
        )}

        {/* Where to? */}
        <AnimatedCard index={1}>
          <TouchableOpacity style={styles.whereCard} onPress={() => openList(null)} activeOpacity={0.9}>
            <View style={styles.whereIcon}>
              <Ionicons name="search" size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.whereTitle}>Where to?</Text>
              <Text style={styles.whereSub}>Find a ride near you</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        </AnimatedCard>

        {/* Choose a ride */}
        <Text style={styles.section}>Choose a ride</Text>
        <View style={styles.typeRow}>
          {TYPES.map((t, i) => (
            <AnimatedCard key={t.key} index={i + 2} style={styles.typeCardWrap}>
              <TouchableOpacity style={styles.typeCard} onPress={() => openList(t.key)} activeOpacity={0.9}>
                <View style={styles.typeIcon}>
                  <Ionicons name={t.icon} size={24} color={colors.primary} />
                </View>
                <Text style={styles.typeLabel}>{t.label}</Text>
              </TouchableOpacity>
            </AnimatedCard>
          ))}
        </View>

        {/* Taxis near you */}
        <AnimatedCard index={5}>
          <View style={styles.sectionRow}>
            <View style={styles.titleRow}>
              <Text style={styles.section}>Taxis near you</Text>
              <PulseDot size={8} color={colors.success} style={{ marginLeft: 8 }} />
            </View>
            <TouchableOpacity onPress={() => openList(null)}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {loadingTaxis ? (
            <View style={{ marginTop: spacing.sm }}>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </View>
          ) : taxis.length === 0 ? (
            <View style={styles.card}>
              <Text style={styles.muted}>No taxis nearby right now.</Text>
            </View>
          ) : (
            <>
              <Text style={styles.countText}>{taxis.length} available within 5 km</Text>
              {taxis.slice(0, 2).map((t) => (
                <View key={t.id} style={styles.card}>
                  <View style={styles.cardTop}>
                    <Text style={styles.plate}>{t.plate_number}</Text>
                    <Text style={styles.distance}>{t.distance_km} km</Text>
                  </View>
                  <Text style={styles.muted}>{t.driver_name} · {t.driver_phone}</Text>
                </View>
              ))}
            </>
          )}
        </AnimatedCard>
      </ScrollView>
    </AnimatedScreen>
  );
}

const styles = StyleSheet.create({
  body: { padding: spacing.lg, paddingBottom: spacing.xl * 2 },

  activeBanner: {
    backgroundColor: colors.header, borderRadius: radius.card, padding: spacing.lg,
    marginBottom: spacing.lg, flexDirection: "row", alignItems: "center", ...cardShadow,
  },
  activeText: { fontFamily: font.familyMedium, color: colors.white, fontSize: 15 },
  activeSub: { fontFamily: font.familyRegular, color: colors.headerLink, fontSize: 12, marginTop: 2 },
  activeAction: { fontFamily: font.family, color: colors.headerLink, fontSize: 15 },

  whereCard: {
    backgroundColor: colors.card, borderRadius: radius.card, padding: spacing.lg,
    flexDirection: "row", alignItems: "center", ...cardShadow,
  },
  whereIcon: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: colors.tintPrimary,
    alignItems: "center", justifyContent: "center", marginRight: spacing.md,
  },
  whereTitle: { fontFamily: font.familyBold, fontSize: 18, color: colors.text },
  whereSub: { fontFamily: font.familyRegular, fontSize: 13, color: colors.textMuted, marginTop: 2 },

  section: { fontFamily: font.family, fontSize: 17, color: colors.text, marginTop: spacing.xl, marginBottom: spacing.md },
  sectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: spacing.xl },
  titleRow: { flexDirection: "row", alignItems: "center" },
  seeAll: { fontFamily: font.familyMedium, fontSize: 14, color: colors.primary },

  typeRow: { flexDirection: "row", gap: spacing.md },
  typeCardWrap: { flex: 1 },
  typeCard: {
    backgroundColor: colors.card, borderRadius: radius.card, paddingVertical: spacing.lg,
    alignItems: "center", ...cardShadow,
  },
  typeIcon: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: colors.tintPrimary,
    alignItems: "center", justifyContent: "center", marginBottom: spacing.sm,
  },
  typeLabel: { fontFamily: font.familyMedium, fontSize: 13, color: colors.text },

  countText: { fontFamily: font.familyRegular, fontSize: 13, color: colors.textMuted, marginBottom: spacing.sm },
  card: {
    backgroundColor: colors.card, borderRadius: radius.card, padding: spacing.lg,
    marginBottom: spacing.md, ...cardShadow,
  },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  plate: { fontFamily: font.familyBold, fontSize: 16, color: colors.text },
  distance: { fontFamily: font.familyMedium, fontSize: 14, color: colors.primary },
  muted: { fontFamily: font.familyRegular, fontSize: 13, color: colors.textMuted, marginTop: 4 },
});
