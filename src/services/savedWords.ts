import AsyncStorage from "@react-native-async-storage/async-storage";
import type * as Types from '../types';
// ---------- Storage helpers ----------
// AsyncStorage is a simple key-value store. We keep ALL saved words
// as one JSON array under a single key.

const STORAGE_KEY = "saved-words";

export async function loadWords(): Promise<Types.SavedWord[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Types.SavedWord[]) : [];
  } catch {
    return [];
  }
}

export async function persistWords(words: Types.SavedWord[]) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(words));
  } catch {
    // non-fatal for a prototype
  }
}