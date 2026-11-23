import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import type * as Types from '../types';
import { styles } from "@/constants/theme";
import { useSavedWords } from "@/components/SavedWordsContext";
import { lookupWord } from "@/services/dictionary";

// ---------- Search tab ----------
export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Types.Entry | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { words, saveWord } = useSavedWords();


  async function search() {
    const term = query.trim().toLowerCase();
    if (!term) return;
    setError("");
    setResult(null);

    // Already saved? Reuse it instead of spending an API call (the API has a daily limit).
    const cached = words.find((w) => w.word.toLowerCase() === term);
    if (cached) {
      setResult(cached);
      return;
    }

    setLoading(true);
    try {
      setResult(await lookupWord(term));
    } catch (e: any) {
      setError(e?.message ?? `Couldn't find "${term}".`);
    }
    setLoading(false);
  }

  const isSaved =
    result !== null && words.some((w) => w.word.toLowerCase() === result.word.toLowerCase());

  return (
    <View>
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="type a word..."
          placeholderTextColor="#8A8572"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          onSubmitEditing={search}
        />
        <Pressable style={styles.searchButton} onPress={search}>
          <Text style={styles.searchButtonText}>Go</Text>
        </Pressable>
      </View>

      {loading && <ActivityIndicator style={{ marginTop: 24 }} color={styles.searchButton.backgroundColor} />}
      {error !== "" && !loading && <Text style={styles.error}>{error}</Text>}

      {result && !loading && (
        <View style={styles.card}>
          <Text style={styles.word}>{result.word}</Text>
          {result.phonetic !== "" && <Text style={styles.phonetic}>{result.phonetic}</Text>}
          {result.partOfSpeech !== "" && (
            <Text style={styles.partOfSpeech}>{result.partOfSpeech}</Text>
          )}
          <Text style={styles.definition}>{result.definition}</Text>
          {result.otherDefinitions?.map((def, i) => (
            <Text key={i} style={styles.otherDefinition}>
              {i + 2}. {def}
            </Text>
          ))}
          {result.example !== "" && <Text style={styles.example}>"{result.example}"</Text>}
          <Text style={styles.credit}>Source: Merriam-Webster</Text>

          <Pressable
            style={[styles.saveButton, isSaved && styles.saveButtonDisabled]}
            disabled={isSaved}
            onPress={() => saveWord(result)}
          >
            <Text style={[styles.saveButtonText, isSaved && { color: "#8A8572" }]}>
              {isSaved ? "saved to my words" : "Save Word"}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}