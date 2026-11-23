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

const INK = "#23261F";
const PAPER = "#F1ECDE";
const CARD = "#FFFDF7";
const BORDER = "#D8D0BA";
const BRASS = "#A9813F";
const RED = "#8B3A3A";
const GREEN = "#3F6659";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAPER },
  header: { paddingHorizontal: 20, paddingTop: 12, borderBottomWidth: 1, borderColor: BORDER },
  title: { fontSize: 26, fontWeight: "600", color: INK },
  tagline: { fontSize: 13, color: "#6B6754", marginTop: 2 },
  tabRow: { flexDirection: "row", marginTop: 12 },
  tab: { paddingVertical: 10, paddingHorizontal: 12, borderBottomWidth: 2, borderColor: "transparent" },
  tabActive: { borderColor: BRASS },
  tabText: { fontSize: 12, color: "#8A8572", letterSpacing: 0.5 },
  tabTextActive: { color: INK, fontWeight: "600" },
  body: { flex: 1, padding: 20 },

  searchRow: { flexDirection: "row", gap: 8 },
  input: {
    flex: 1,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: INK,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: INK,
  },
  searchButton: { backgroundColor: INK, paddingHorizontal: 18, justifyContent: "center" },
  searchButtonText: { color: PAPER, fontWeight: "600" },
  error: { marginTop: 24, color: RED },

  card: { marginTop: 20, padding: 18, backgroundColor: CARD, borderWidth: 1, borderColor: BORDER },
  word: { fontSize: 30, fontWeight: "600", color: INK },
  phonetic: { fontSize: 14, color: "#6B6754", marginTop: 2 },
  partOfSpeech: { fontSize: 12, color: BRASS, textTransform: "uppercase", marginTop: 10, letterSpacing: 0.5 },
  definition: { fontSize: 16, color: INK, marginTop: 6, lineHeight: 22 },
  otherDefinition: { fontSize: 14, color: "#6B6754", marginTop: 6, lineHeight: 20 },
  example: { fontSize: 14, color: "#6B6754", fontStyle: "italic", marginTop: 8 },
  credit: { fontSize: 11, color: "#8A8572", marginTop: 12 },
  saveButton: { marginTop: 16, backgroundColor: GREEN, paddingVertical: 10, alignItems: "center" },
  saveButtonDisabled: { backgroundColor: "#E4DFCC" },
  saveButtonText: { color: PAPER, fontWeight: "600" },

  empty: { alignItems: "center", paddingVertical: 60 },
  emptyTitle: { fontSize: 18, color: INK },
  emptySub: { fontSize: 13, color: "#6B6754", marginTop: 6, textAlign: "center" },

  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 12,
    backgroundColor: CARD,
    borderWidth: 1,
    borderColor: BORDER,
    gap: 12,
  },
  listWord: { fontSize: 18, fontWeight: "600", color: INK },
  listDef: { fontSize: 14, color: "#6B6754", marginTop: 2 },
  deleteText: { color: RED, fontSize: 13 },

  score: { fontSize: 13, color: "#6B6754" },
  option: { padding: 14, backgroundColor: CARD, borderWidth: 1, borderColor: BORDER },
  optionRight: { backgroundColor: "#E7EFEA", borderColor: GREEN },
  optionWrong: { backgroundColor: "#F3E4E4", borderColor: RED },
  optionText: { fontSize: 17, color: INK },
  nextButton: { marginTop: 16, backgroundColor: INK, paddingVertical: 12, alignItems: "center" },
  nextButtonText: { color: PAPER, fontWeight: "600" },
});
