---
name: Mystique Mobile App Architecture
description: Key decisions for the mystique-mobile Expo rebuild with full feature parity to the web app
---

# Mystique Mobile Architecture

## Context shape (ProfileContext.tsx)
- `currentInput`: `AstroInsightInput` (name/day/month/year/gender)
- `numerologyData`: `NumerologyData` (from `lib/numerology-engine.ts`)
- `astrologyData`: `AstroInsightOutput` (from `lib/astrology.ts`)
- `savedProfiles`: `SavedProfile[]` persisted in AsyncStorage under `@mystique_profiles_v2`
- `calculate(input)` runs both `generateNumerologyData` + `getAstroInsight` synchronously

## Lib structure (all in `artifacts/mystique-mobile/lib/`)
- `types.ts` — standalone interfaces (AstroInsightInput, NumerologyData, AstroInsightOutput, FamousPerson, FullProfile)
- `numerology-engine.ts` — calculatePsyche, calculateDestiny, calculateKua, generateNumerologyData, calculatePersonalYear, calculatePersonalMonth
- `astrology.ts` — getAstroInsight, ZODIAC_SYMBOLS, ZODIAC_ELEMENTS, ZODIAC_MODALITY, CHINESE_ANIMAL_EMOJI
- `numerology.ts` — OLD file kept; contains calculatePinnacles, lookupCompound, LIFE_PATH_MEANINGS (used in reading.tsx)
- `numerology-data/psychomatrixData.ts` — calculatePsychomatrix, SCALE_COLORS, SCALE_LABELS (imports from `./psychomatrix/` submodules)
- `cosmic-fate/oracle.ts` — YD (Record<number, any>, keys 1-9)
- `ai-service.ts` — generateTransitionAdvisoryAI(prompt), fetchWikipediaBiography(name)

## Tab screens
- `index.tsx` — Calculate form: Famous Birthdays modal, Wikipedia search, gender pills, DOB, routes to reading after calculate()
- `reading.tsx` — Full results: all sections including Zodiac, Numerology, Cosmic Fate Map (oracle), Lo Shu Grid, Arrows, Psychomatrix, Pinnacles, AI Advisory, Read Aloud
- `profiles.tsx` — Archive: saved profiles with pills (Psyche/Destiny/Kua/Sign/Animal)

**Why:** Web parity requirement — all sections use same data sources and meanings, no alterations.

## Oracle `pr` property
YD oracle entries do NOT have a `pr` property by default in the mobile copy — the reading.tsx defensively checks `oracle.pr?.length > 0` so this is safe.

## Key imports in reading.tsx
- Pinnacles: `import { calculatePinnacles } from "@/lib/numerology"`  (old numerology.ts)
- Psychomatrix: `import { calculatePsychomatrix, SCALE_COLORS, SCALE_LABELS } from "@/lib/numerology-data/psychomatrixData"`
- Oracle: `import { YD } from "@/lib/cosmic-fate/oracle"`
- Zodiac helpers: `import { ZODIAC_SYMBOLS, ZODIAC_ELEMENTS, ZODIAC_MODALITY, CHINESE_ANIMAL_EMOJI } from "@/lib/astrology"`
- Personal Year/Month: `import { calculatePersonalYear, calculatePersonalMonth } from "@/lib/numerology-engine"`
