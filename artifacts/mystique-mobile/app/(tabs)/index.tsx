import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useProfile } from "@/context/ProfileContext";
import { useColors } from "@/hooks/useColors";
import { MONTH_NAMES } from "@/lib/numerology";

export default function CalculateScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { calculate } = useProfile();

  const [name, setName] = useState("");
  const [birthDay, setBirthDay] = useState("");
  const [birthMonth, setBirthMonth] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    const n = name.trim();
    if (!n) errs.name = "Name is required";

    const d = parseInt(birthDay, 10);
    const m = parseInt(birthMonth, 10);
    const y = parseInt(birthYear, 10);

    if (!birthDay || isNaN(d) || d < 1 || d > 31) errs.day = "Enter day 1–31";
    if (!birthMonth || isNaN(m) || m < 1 || m > 12) errs.month = "Enter month 1–12";
    if (!birthYear || isNaN(y) || y < 1800 || y > 2099)
      errs.year = "Enter a valid birth year";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCalculate = () => {
    if (!validate()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    calculate({
      name: name.trim(),
      birthDay: parseInt(birthDay, 10),
      birthMonth: parseInt(birthMonth, 10),
      birthYear: parseInt(birthYear, 10),
    });
    router.push("/(tabs)/reading");
  };

  const monthLabel =
    birthMonth && !isNaN(parseInt(birthMonth, 10)) && parseInt(birthMonth, 10) >= 1 && parseInt(birthMonth, 10) <= 12
      ? MONTH_NAMES[parseInt(birthMonth, 10) - 1]
      : null;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), paddingBottom: insets.bottom + 100 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.heroSection}>
          <LinearGradient
            colors={["#9b51ec22", "#d4af3722"]}
            style={styles.glowOrb}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>
            MYSTIQUE
          </Text>
          <Text style={[styles.heroSubtitle, { color: colors.gold }]}>
            COMPASS
          </Text>
          <Text style={[styles.heroTagline, { color: colors.mutedForeground }]}>
            Reveal the numbers of your destiny
          </Text>
        </View>

        {/* Form */}
        <View style={[styles.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionLabel, { color: colors.gold }]}>
            YOUR PROFILE
          </Text>

          {/* Name */}
          <View style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>
              Full Name
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.muted,
                  borderColor: errors.name ? colors.destructive : colors.border,
                  color: colors.foreground,
                },
              ]}
              value={name}
              onChangeText={(t) => { setName(t); setErrors((e) => ({ ...e, name: "" })); }}
              placeholder="Enter your full name"
              placeholderTextColor={colors.mutedForeground}
              autoCapitalize="words"
              returnKeyType="next"
            />
            {errors.name ? (
              <Text style={[styles.errorText, { color: colors.destructive }]}>
                {errors.name}
              </Text>
            ) : null}
          </View>

          {/* Birth Date */}
          <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>
            Date of Birth
          </Text>
          <View style={styles.dateRow}>
            <View style={[styles.dateField, { flex: 1 }]}>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.muted,
                    borderColor: errors.day ? colors.destructive : colors.border,
                    color: colors.foreground,
                    textAlign: "center",
                  },
                ]}
                value={birthDay}
                onChangeText={(t) => { setBirthDay(t); setErrors((e) => ({ ...e, day: "" })); }}
                placeholder="DD"
                placeholderTextColor={colors.mutedForeground}
                keyboardType="number-pad"
                maxLength={2}
              />
              <Text style={[styles.dateHint, { color: colors.mutedForeground }]}>
                Day
              </Text>
              {errors.day ? (
                <Text style={[styles.errorText, { color: colors.destructive }]}>
                  {errors.day}
                </Text>
              ) : null}
            </View>

            <View style={[styles.dateField, { flex: 1.4 }]}>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.muted,
                    borderColor: errors.month ? colors.destructive : colors.border,
                    color: colors.foreground,
                    textAlign: "center",
                  },
                ]}
                value={birthMonth}
                onChangeText={(t) => { setBirthMonth(t); setErrors((e) => ({ ...e, month: "" })); }}
                placeholder="MM"
                placeholderTextColor={colors.mutedForeground}
                keyboardType="number-pad"
                maxLength={2}
              />
              <Text style={[styles.dateHint, { color: colors.mutedForeground }]}>
                {monthLabel ?? "Month"}
              </Text>
              {errors.month ? (
                <Text style={[styles.errorText, { color: colors.destructive }]}>
                  {errors.month}
                </Text>
              ) : null}
            </View>

            <View style={[styles.dateField, { flex: 1.6 }]}>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.muted,
                    borderColor: errors.year ? colors.destructive : colors.border,
                    color: colors.foreground,
                    textAlign: "center",
                  },
                ]}
                value={birthYear}
                onChangeText={(t) => { setBirthYear(t); setErrors((e) => ({ ...e, year: "" })); }}
                placeholder="YYYY"
                placeholderTextColor={colors.mutedForeground}
                keyboardType="number-pad"
                maxLength={4}
              />
              <Text style={[styles.dateHint, { color: colors.mutedForeground }]}>
                Year
              </Text>
              {errors.year ? (
                <Text style={[styles.errorText, { color: colors.destructive }]}>
                  {errors.year}
                </Text>
              ) : null}
            </View>
          </View>
        </View>

        {/* Calculate Button */}
        <Pressable
          onPress={handleCalculate}
          style={({ pressed }) => [{ opacity: pressed ? 0.85 : 1 }]}
        >
          <LinearGradient
            colors={["#7c3aed", "#9b51ec", "#d4af3760"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.calcButton}
          >
            <Feather name="compass" size={18} color="#fff" />
            <Text style={styles.calcButtonText}>Reveal My Numbers</Text>
          </LinearGradient>
        </Pressable>

        <Text style={[styles.footerNote, { color: colors.mutedForeground }]}>
          Based on Cheiro's Chaldean Numerology system
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    gap: 20,
  },
  heroSection: {
    alignItems: "center",
    paddingVertical: 24,
    position: "relative",
  },
  glowOrb: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    top: -40,
    opacity: 0.5,
  },
  heroTitle: {
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    letterSpacing: 8,
    textAlign: "center",
  },
  heroSubtitle: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    letterSpacing: 12,
    textAlign: "center",
    marginTop: 2,
  },
  heroTagline: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    marginTop: 12,
    letterSpacing: 0.4,
  },
  formCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    gap: 16,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 2,
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  dateRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  dateField: {
    gap: 4,
  },
  dateHint: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    letterSpacing: 0.3,
  },
  errorText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  calcButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  calcButtonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
  },
  footerNote: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    letterSpacing: 0.3,
    paddingBottom: 8,
  },
});
