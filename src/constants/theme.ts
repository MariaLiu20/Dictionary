/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform, StyleSheet } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

const INK = "#17211B";
const PAPER = "#FDFDFB";
const CREAM = "#F5F4EF";
const CARD = "#FFFFFF";
const BORDER = "#DFE4DF";
const MUTED = "#68736C";
const LIME = "#D9F35B";
const GREEN = "#274D3B";
const RED = "#8B3A3A";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAPER },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 22, paddingTop: 8, paddingBottom: 32 },
  header: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 16, marginBottom: 22 },
  title: { maxWidth: 270, fontSize: 28, lineHeight: 32, fontWeight: "800", letterSpacing: -1.2, color: INK },
  headerButton: { width: 42, height: 42, alignItems: "center", justifyContent: "center", borderRadius: 12, borderWidth: 1, borderColor: BORDER, backgroundColor: CARD },

  searchRow: { height: 56, flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 15, borderRadius: 15, borderWidth: 1.5, borderColor: INK, backgroundColor: CARD, shadowColor: INK, shadowOffset: { width: 3, height: 3 }, shadowOpacity: 1, shadowRadius: 0, elevation: 3 },
  input: { flex: 1, minWidth: 0, fontSize: 14, color: INK },
  searchButton: { width: 34, height: 34, alignItems: "center", justifyContent: "center", borderRadius: 9, backgroundColor: LIME },
  searchButtonText: { color: INK, fontWeight: "800" },
  error: { marginTop: 18, color: RED, fontSize: 13 },

  sectionHeading: { marginTop: 26, marginBottom: 12, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" },
  sectionTitle: { fontSize: 17, fontWeight: "800", letterSpacing: -0.3, color: INK },
  sectionSub: { marginTop: 2, fontSize: 11, color: MUTED },

  card: { marginTop: 20, padding: 17, borderRadius: 16, borderWidth: 1, borderColor: BORDER, backgroundColor: CARD },
  wordTop: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  word: { flexShrink: 1, fontSize: 22, lineHeight: 26, fontWeight: "800", letterSpacing: -0.8, color: INK },
  phonetic: { fontSize: 12, color: MUTED, marginTop: 3 },
  partOfSpeech: { marginTop: 12, fontSize: 10, color: GREEN, textTransform: "uppercase", letterSpacing: 1.2, fontWeight: "800" },
  definition: { fontSize: 15, lineHeight: 22, color: INK, marginTop: 6 },
  otherDefinition: { fontSize: 13, lineHeight: 19, color: MUTED, marginTop: 6 },
  example: { marginTop: 12, padding: 10, borderRadius: 8, backgroundColor: CREAM, fontSize: 12, lineHeight: 17, color: MUTED, fontStyle: "italic" },
  credit: { marginTop: 10, fontSize: 10, color: "#87908A" },
  saveButton: { height: 48, marginTop: 16, alignItems: "center", justifyContent: "center", borderRadius: 12, backgroundColor: GREEN },
  saveButtonDisabled: { borderWidth: 1, borderColor: INK, backgroundColor: LIME },
  saveButtonText: { color: CARD, fontSize: 13, fontWeight: "800" },

  empty: { flex: 1, minHeight: 300, alignItems: "center", justifyContent: "center", paddingHorizontal: 24 },
  emptyIcon: { width: 48, height: 48, alignItems: "center", justifyContent: "center", borderRadius: 24, backgroundColor: CREAM, marginBottom: 12 },
  emptyTitle: { fontSize: 16, fontWeight: "800", color: INK },
  emptySub: { maxWidth: 260, marginTop: 5, fontSize: 12, lineHeight: 18, color: MUTED, textAlign: "center" },

  listItem: { flexDirection: "row", alignItems: "flex-start", padding: 17, borderRadius: 4, borderWidth: 1, borderLeftWidth: 3, borderLeftColor: GREEN, borderColor: BORDER, backgroundColor: CARD, gap: 12 },
  listIndex: { paddingTop: 3, color: "#8B948E", fontSize: 9, fontWeight: "800", letterSpacing: 0.8 },
  listWord: { fontSize: 18, fontWeight: "800", letterSpacing: -0.5, color: INK },
  listMeta: { marginTop: 3, fontSize: 10, color: GREEN, fontWeight: "700" },
  listDef: { marginTop: 8, fontSize: 12, lineHeight: 18, color: "#3D4942" },
  deleteButton: { width: 34, height: 34, alignItems: "center", justifyContent: "center", borderRadius: 9, borderWidth: 1, borderColor: BORDER },

  score: { fontSize: 13, color: MUTED },
  quizHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 18 },
  quizScore: { alignItems: "center" },
  quizScoreNumber: { fontSize: 18, fontWeight: "800", color: INK },
  quizScoreLabel: { fontSize: 9, color: MUTED },
  progressTrack: { height: 5, overflow: "hidden", borderRadius: 999, backgroundColor: "#E2E6E2", marginBottom: 22 },
  progressFill: { height: "100%", borderRadius: 999, backgroundColor: GREEN },
  flashcard: { minHeight: 340, alignItems: "center", padding: 24, borderRadius: 21, borderWidth: 1.5, borderColor: INK, backgroundColor: CARD, shadowColor: INK, shadowOffset: { width: 7, height: 7 }, shadowOpacity: 1, shadowRadius: 0, elevation: 4 },
  cardLabel: { color: "#7A847E", fontSize: 9, lineHeight: 12, fontWeight: "800", letterSpacing: 1.5 },
  flashWordRow: { marginTop: 70, flexDirection: "row", alignItems: "center", gap: 10 },
  flashWord: { fontSize: 34, lineHeight: 40, fontWeight: "800", letterSpacing: -1.5, color: INK },
  flashPronunciation: { marginTop: 8, fontSize: 12, color: MUTED },
  partPill: { marginTop: 14, borderRadius: 999, paddingHorizontal: 11, paddingVertical: 6, backgroundColor: CREAM, color: GREEN, fontSize: 10, fontWeight: "800" },
  tapHint: { marginTop: "auto", fontSize: 10, color: "#7D8680" },

  option: { minHeight: 52, justifyContent: "center", paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: BORDER, backgroundColor: CARD },
  optionRight: { borderColor: GREEN, backgroundColor: "#EAF1EC" },
  optionWrong: { borderColor: RED, backgroundColor: "#F3E4E4" },
  optionText: { fontSize: 14, color: INK },
  nextButton: { height: 49, marginTop: 16, alignItems: "center", justifyContent: "center", borderRadius: 12, backgroundColor: LIME },
  nextButtonText: { color: INK, fontSize: 13, fontWeight: "800" },
});
