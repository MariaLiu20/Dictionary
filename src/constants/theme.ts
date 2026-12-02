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
const BORDER = "#D8D0BA";
const RED = "#8B3A3A";
const GREEN = "#3F6659";

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#fdfdfb" },
  scrollContent: { paddingHorizontal: 22, paddingTop: 15, paddingBottom: 30 },
  topbar: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 },
  title: { maxWidth: 280, fontSize: 28, lineHeight: 31, fontWeight: "700", letterSpacing: -1.2, color: INK },
  headerAction: { width: 42, height: 42, borderRadius: 12, borderWidth: 1, borderColor: BORDER, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
  searchRow: { height: 56, flexDirection: "row", alignItems: "center", gap: 11, borderRadius: 15, borderWidth: 1.5, borderColor: INK, backgroundColor: "#fff", paddingHorizontal: 15, shadowColor: INK, shadowOpacity: 1, shadowRadius: 0, shadowOffset: { width: 3, height: 3 }, elevation: 3 },
  input: { flex: 1, minWidth: 0, fontSize: 14, color: INK },
  keyHint: { borderWidth: 1, borderColor: BORDER, borderRadius: 5, paddingHorizontal: 6, paddingVertical: 4, color: "#7c8580", fontSize: 9, fontWeight: "600" },
  sectionHeading: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: 27, marginBottom: 13 },
  sectionTitle: { fontSize: 17, fontWeight: "700", letterSpacing: -0.3, color: INK },
  sectionSub: { marginTop: 2, color: "#68736c", fontSize: 11 },
  clearButton: { borderBottomWidth: 1, borderBottomColor: INK, paddingVertical: 4, color: INK, fontSize: 11, fontWeight: "600" },
  card: { marginBottom: 10, borderRadius: 15, borderWidth: 1, borderColor: BORDER, backgroundColor: "#fff", padding: 17, paddingBottom: 18 },
  cardRow: { flexDirection: "row", gap: 12 },
  wordNumber: { paddingTop: 4, color: "#8b948e", fontSize: 9, fontWeight: "700", letterSpacing: 0.8 },
  wordMain: { flex: 1, minWidth: 0 },
  wordTitleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  word: { fontSize: 19, lineHeight: 24, fontWeight: "700", letterSpacing: -0.7, color: INK },
  iconButton: { width: 33, height: 33, borderRadius: 9, borderWidth: 1, borderColor: BORDER, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  iconButtonSaved: { borderColor: INK, backgroundColor: "#d9f35b" },
  phonetic: { marginTop: 3, color: "#68736c", fontSize: 10 },
  wordMeta: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 3, marginBottom: 10 },
  partOfSpeech: { color: GREEN, fontSize: 10, fontWeight: "700", fontStyle: "italic" },
  definition: { color: "#3d4942", fontSize: 12, lineHeight: 19 },
  example: { color: "#66716a", fontSize: 10, lineHeight: 15, fontStyle: "italic" },
  credit: { color: "#8A8572", fontSize: 10, marginTop: 10 },
  error: { marginTop: 20, color: RED, textAlign: "center" },
  empty: { alignItems: "center", paddingVertical: 48 },
  emptyTitle: { marginTop: 10, color: INK, fontSize: 15, fontWeight: "700" },
  emptySub: { marginTop: 4, color: "#68736c", fontSize: 11, textAlign: "center" },
});
