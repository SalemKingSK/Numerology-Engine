import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  NumerologyProfile,
  NumerologyReading,
  calculateReading,
} from "@/lib/numerology";

const PROFILES_KEY = "@mystique_profiles";

export interface SavedProfile {
  id: string;
  profile: NumerologyProfile;
  reading: NumerologyReading;
  savedAt: number;
}

interface ProfileContextValue {
  currentProfile: NumerologyProfile | null;
  currentReading: NumerologyReading | null;
  savedProfiles: SavedProfile[];
  setCurrentProfile: (p: NumerologyProfile) => void;
  calculate: (p: NumerologyProfile) => void;
  saveCurrentProfile: () => Promise<void>;
  deleteProfile: (id: string) => Promise<void>;
  loadProfile: (saved: SavedProfile) => void;
  isCalculated: boolean;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [currentProfile, setCurrentProfileState] =
    useState<NumerologyProfile | null>(null);
  const [currentReading, setCurrentReading] =
    useState<NumerologyReading | null>(null);
  const [savedProfiles, setSavedProfiles] = useState<SavedProfile[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);

  useEffect(() => {
    loadSavedProfiles();
  }, []);

  const loadSavedProfiles = async () => {
    try {
      const raw = await AsyncStorage.getItem(PROFILES_KEY);
      if (raw) {
        setSavedProfiles(JSON.parse(raw) as SavedProfile[]);
      }
    } catch {
      // ignore storage errors
    }
  };

  const setCurrentProfile = useCallback((p: NumerologyProfile) => {
    setCurrentProfileState(p);
    setCurrentReading(null);
    setIsCalculated(false);
  }, []);

  const calculate = useCallback((p: NumerologyProfile) => {
    const reading = calculateReading(p);
    setCurrentProfileState(p);
    setCurrentReading(reading);
    setIsCalculated(true);
  }, []);

  const saveCurrentProfile = useCallback(async () => {
    if (!currentProfile || !currentReading) return;
    const newEntry: SavedProfile = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 9),
      profile: currentProfile,
      reading: currentReading,
      savedAt: Date.now(),
    };
    const updated = [newEntry, ...savedProfiles];
    setSavedProfiles(updated);
    await AsyncStorage.setItem(PROFILES_KEY, JSON.stringify(updated));
  }, [currentProfile, currentReading, savedProfiles]);

  const deleteProfile = useCallback(
    async (id: string) => {
      const updated = savedProfiles.filter((p) => p.id !== id);
      setSavedProfiles(updated);
      await AsyncStorage.setItem(PROFILES_KEY, JSON.stringify(updated));
    },
    [savedProfiles]
  );

  const loadProfile = useCallback((saved: SavedProfile) => {
    setCurrentProfileState(saved.profile);
    setCurrentReading(saved.reading);
    setIsCalculated(true);
  }, []);

  return (
    <ProfileContext.Provider
      value={{
        currentProfile,
        currentReading,
        savedProfiles,
        setCurrentProfile,
        calculate,
        saveCurrentProfile,
        deleteProfile,
        loadProfile,
        isCalculated,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
}
