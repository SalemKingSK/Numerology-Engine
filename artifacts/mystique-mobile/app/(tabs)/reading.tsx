import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { NumberCard } from "@/components/NumberCard";
import { ReadingCard } from "@/components/ReadingCard";
import { useProfile } from "@/context/ProfileContext";
import { useColors } from "@/hooks/useColors";
import {
  LIFE_PATH_MEANINGS,
  MONTH_NAMES,
  PERSONAL_YEAR_MEANINGS,
  getCurrentYear,
} from "@/lib/numerology";

export default function ReadingScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { currentProfile, currentReading, isCalculated, saveCurrentProfile } = useProfile();

  const handleSave = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await saveCurrentProfile();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  if (!isCalculated || !currentProfile || !currentReading) {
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
        <LinearGradient
          colors={["#9b51ec11", "#d4af3711"]}
          style={styles.emptyOrb}
        />
        <Feather name="compass" size={48} color={colors.border} />
        <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
          No Reading Yet
        </Text>
        <Text style={[styles.emptyBody, { color: colors.mutedForeground }]}>
          Enter your birth information on the Calculate tab to reveal your numbers.
        </Text>
        <Pressable
          onPress={() => router.push("/(tabs)/index")}
          style={({ pressed }) => [
            styles.emptyBtn,
            {
              backgroundColor: colors.primary,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
        >
          <Text style={[styles.emptyBtnText, { color: colors.primaryForeground }]}>
            Go to Calculate
          </Text>
        </Pressable>
      </View>
    );
  }

  const { psychicNumber, lifePathNumber, personalYearNumber, personalYearCompound, personalYearCompoundData } =
    currentReading;
  const { name, birthDay, birthMonth, birthYear } = currentProfile;
  const currentYear = getCurrentYear();
  const monthName = MONTH_NAMES[birthMonth - 1] ?? "";

  const lifePathMeaning = LIFE_PATH_MEANINGS[lifePathNumber] ?? "A unique path of discovery and growth.";
  const pyMeaning = PERSONAL_YEAR_MEANINGS[personalYearNumber] ?? "";

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16),
          paddingBottom: insets.bottom + 100,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Profile Header */}
      <LinearGradient
        colors={["#1e1340", "#0d0619"]}
        style={[styles.profileHeader, { borderColor: colors.border }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.profileHeaderTop}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.profileName, { color: colors.foreground }]}>
              {name}
            </Text>
            <Text style={[styles.profileDob, { color: colors.mutedForeground }]}>
              {birthDay} {monthName} {birthYear}
            </Text>
          </View>
          <Pressable
            onPress={handleSave}
            style={({ pressed }) => [
              styles.saveBtn,
              {
                backgroundColor: pressed ? `${colors.gold}33` : `${colors.gold}18`,
                borderColor: colors.gold,
              },
            ]}
          >
            <Feather name="bookmark" size={14} color={colors.gold} />
            <Text style={[styles.saveBtnText, { color: colors.gold }]}>Save</Text>
          </Pressable>
        </View>

        {/* Number Summary Row */}
        <View style={[styles.summaryRow, { borderTopColor: colors.border }]}>
          <NumberCard
            number={psychicNumber}
            label="Psychic"
            sublabel="Day Number"
            variant="primary"
            size="small"
          />
          <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
          <NumberCard
            number={lifePathNumber}
            label="Life Path"
            sublabel="Birth Total"
            variant="primary"
            size="small"
          />
          <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
          <NumberCard
            number={personalYearNumber}
            label="Personal Year"
            sublabel={String(currentYear)}
            variant="gold"
            size="small"
          />
        </View>
      </LinearGradient>

      {/* Section Divider */}
      <View style={styles.sectionHeader}>
        <View style={[styles.sectionLine, { backgroundColor: colors.border }]} />
        <Text style={[styles.sectionTitle, { color: colors.gold }]}>
          YOUR READINGS
        </Text>
        <View style={[styles.sectionLine, { backgroundColor: colors.border }]} />
      </View>

      {/* Life Path Card */}
      <ReadingCard
        title={`Life Path ${lifePathNumber}`}
        subtitle="Your soul's primary purpose"
        badge="LIFE PATH"
        body={lifePathMeaning}
        accentColor={colors.primary}
        defaultExpanded={false}
      />

      {/* Personal Year Card */}
      <ReadingCard
        title={`Personal Year ${personalYearNumber}`}
        subtitle={`Your ${currentYear} vibration`}
        badge={`PERSONAL YEAR • ${currentYear}`}
        badgeColor={colors.gold}
        body={pyMeaning}
        accentColor={colors.gold}
        defaultExpanded
        extraContent={
          personalYearCompoundData ? (
            <CompoundSection
              compound={personalYearCompound!}
              data={personalYearCompoundData}
              colors={colors}
            />
          ) : null
        }
      />
    </ScrollView>
  );
}

function CompoundSection({
  compound,
  data,
  colors,
}: {
  compound: number;
  data: NonNullable<ReturnType<typeof useProfile>["currentReading"]>["personalYearCompoundData"];
  colors: ReturnType<typeof useColors>;
}) {
  if (!data) return null;

  return (
    <View style={{ gap: 12 }}>
      <View
        style={[
          compoundStyles.compoundHeader,
          { backgroundColor: `${colors.purpleGlow}18`, borderColor: colors.purpleMid },
        ]}
      >
        <View style={compoundStyles.compoundNumRow}>
          <Text style={[compoundStyles.compoundNum, { color: colors.gold }]}>
            {compound}
          </Text>
          <View>
            <Text style={[compoundStyles.compoundName, { color: colors.foreground }]}>
              {data.name}
            </Text>
            <Text style={[compoundStyles.compoundReduced, { color: colors.mutedForeground }]}>
              Reduces to {data.reduced}
            </Text>
          </View>
          {data.isMasterNumber ? (
            <View style={[compoundStyles.masterBadge, { borderColor: colors.primary, backgroundColor: `${colors.primary}22` }]}>
              <Text style={[compoundStyles.masterText, { color: colors.primary }]}>MASTER</Text>
            </View>
          ) : null}
          {data.isKarmicDebt ? (
            <View style={[compoundStyles.karmicBadge, { borderColor: "#ff6b35", backgroundColor: "#ff6b3522" }]}>
              <Text style={[compoundStyles.karmicText, { color: "#ff6b35" }]}>KARMIC DEBT</Text>
            </View>
          ) : null}
        </View>
        <Text style={[compoundStyles.symbolism, { color: colors.mutedForeground }]}>
          {data.symbolism}
        </Text>
      </View>

      <ReadingCard
        title="Vibrational Essence"
        body={data.vibrationalEssence}
        accentColor={colors.purpleGlow}
      />
      {data.karmicDynamics ? (
        <ReadingCard
          title="Karmic Dynamics"
          body={data.karmicDynamics}
          accentColor="#ff6b35"
        />
      ) : null}
      <ReadingCard
        title="Manifestation Patterns"
        body={data.manifestationPatterns}
        accentColor={colors.gold}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 16,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 16,
  },
  emptyOrb: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.5,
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
  profileHeader: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  profileHeaderTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 16,
    gap: 12,
  },
  profileName: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
  },
  profileDob: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  saveBtnText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    borderTopWidth: 1,
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  summaryDivider: {
    width: 1,
    height: 48,
    opacity: 0.4,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  sectionLine: {
    flex: 1,
    height: 1,
  },
  sectionTitle: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 2,
  },
});

const compoundStyles = StyleSheet.create({
  compoundHeader: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  compoundNumRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flexWrap: "wrap",
  },
  compoundNum: {
    fontSize: 40,
    fontFamily: "Inter_700Bold",
    lineHeight: 44,
  },
  compoundName: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  compoundReduced: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  masterBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
  },
  masterText: {
    fontSize: 9,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.2,
  },
  karmicBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
  },
  karmicText: {
    fontSize: 9,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.2,
  },
  symbolism: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    lineHeight: 20,
  },
});
