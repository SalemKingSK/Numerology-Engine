import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SavedProfile, useProfile } from "@/context/ProfileContext";
import { useColors } from "@/hooks/useColors";
import { MONTH_NAMES } from "@/lib/numerology";

export default function ProfilesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { savedProfiles, deleteProfile, loadProfile } = useProfile();

  const handleLoad = (saved: SavedProfile) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    loadProfile(saved);
    router.push("/(tabs)/reading");
  };

  const handleDelete = (id: string, name: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    if (Platform.OS === "web") {
      deleteProfile(id);
      return;
    }
    Alert.alert(
      "Delete Profile",
      `Remove the reading for ${name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteProfile(id),
        },
      ]
    );
  };

  const formatDate = (ms: number) => {
    const d = new Date(ms);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  if (savedProfiles.length === 0) {
    return (
      <View
        style={[
          styles.emptyState,
          {
            backgroundColor: colors.background,
            paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16),
          },
        ]}
      >
        <Feather name="users" size={48} color={colors.border} />
        <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
          No Saved Profiles
        </Text>
        <Text style={[styles.emptyBody, { color: colors.mutedForeground }]}>
          After calculating a reading, tap the Save button on the Reading tab to store it here.
        </Text>
        <Pressable
          onPress={() => router.push("/(tabs)/index")}
          style={({ pressed }) => [
            styles.emptyBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 },
          ]}
        >
          <Text style={[styles.emptyBtnText, { color: colors.primaryForeground }]}>
            Create a Reading
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList<SavedProfile>
        data={savedProfiles}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16),
            paddingBottom: insets.bottom + 100,
          },
        ]}
        ListHeaderComponent={
          <Text style={[styles.listHeader, { color: colors.mutedForeground }]}>
            {savedProfiles.length} saved {savedProfiles.length === 1 ? "profile" : "profiles"}
          </Text>
        }
        renderItem={({ item }) => (
          <ProfileCard
            saved={item}
            colors={colors}
            onLoad={() => handleLoad(item)}
            onDelete={() => handleDelete(item.id, item.profile.name)}
            formatDate={formatDate}
          />
        )}
        showsVerticalScrollIndicator={false}
        scrollEnabled
      />
    </View>
  );
}

function ProfileCard({
  saved,
  colors,
  onLoad,
  onDelete,
  formatDate,
}: {
  saved: SavedProfile;
  colors: ReturnType<typeof import("@/hooks/useColors").useColors>;
  onLoad: () => void;
  onDelete: () => void;
  formatDate: (ms: number) => string;
}) {
  const { profile, reading, savedAt } = saved;
  const monthName = MONTH_NAMES[profile.birthMonth - 1] ?? "";

  return (
    <Pressable
      onPress={onLoad}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.cardContent}>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={[styles.cardName, { color: colors.foreground }]}>
            {profile.name}
          </Text>
          <Text style={[styles.cardDob, { color: colors.mutedForeground }]}>
            {profile.birthDay} {monthName} {profile.birthYear}
          </Text>
          <Text style={[styles.cardSaved, { color: colors.mutedForeground }]}>
            Saved {formatDate(savedAt)}
          </Text>
        </View>

        <View style={styles.cardNumbers}>
          <NumberPill label="LP" value={reading.lifePathNumber} color={colors.primary} />
          <NumberPill label="PY" value={reading.personalYearNumber} color={colors.gold} />
        </View>

        <Pressable
          onPress={onDelete}
          hitSlop={8}
          style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1, padding: 4 }]}
        >
          <Feather name="trash-2" size={16} color={colors.mutedForeground} />
        </Pressable>
      </View>
    </Pressable>
  );
}

function NumberPill({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <View
      style={[
        pillStyles.pill,
        { backgroundColor: `${color}18`, borderColor: `${color}55` },
      ]}
    >
      <Text style={[pillStyles.pillLabel, { color }]}>{label}</Text>
      <Text style={[pillStyles.pillValue, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontFamily: "Inter_600SemiBold",
    textAlign: "center",
    marginTop: 8,
  },
  emptyBody: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 22,
  },
  emptyBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  emptyBtnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  listContent: {
    paddingHorizontal: 16,
    gap: 10,
  },
  listHeader: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.5,
    marginBottom: 4,
    paddingBottom: 6,
  },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardName: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  cardDob: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  cardSaved: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  cardNumbers: {
    gap: 6,
    alignItems: "flex-end",
  },
});

const pillStyles = StyleSheet.create({
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  pillLabel: {
    fontSize: 9,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.8,
  },
  pillValue: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
});
