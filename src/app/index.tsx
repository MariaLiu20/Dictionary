import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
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
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Expand your vocabulary</Text>
          <Pressable style={styles.headerButton} onPress={() => setQuery("")}>
            <Ionicons name="time-outline" size={18} color="#17211B" />
          </Pressable>
        </View>

        <View style={styles.searchRow}>
          <Ionicons name="search-outline" size={18} color="#68736C" />
          <TextInput
            style={styles.input}
            value={query}
            onChangeText={setQuery}
            placeholder="Search dictionary"
            placeholderTextColor="#8B938E"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            onSubmitEditing={search}
          />
          <Pressable style={styles.searchButton} onPress={search}>
            <Ionicons name="arrow-forward" size={16} color="#17211B" />
          </Pressable>
        </View>

        {loading && <ActivityIndicator style={{ marginTop: 24 }} color="#274D3B" />}
        {error !== "" && !loading && <Text style={styles.error}>{error}</Text>}

        {result && !loading && (
          <>
            <View style={styles.sectionHeading}>
              <View>
                <Text style={styles.sectionTitle}>Word of the moment</Text>
                <Text style={styles.sectionSub}>Dictionary result</Text>
              </View>
            </View>
            <View style={styles.card}>
              <View style={styles.wordTop}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.word}>{result.word}</Text>
                  {result.phonetic !== "" && <Text style={styles.phonetic}>{result.phonetic}</Text>}
                </View>
                <Pressable
                  style={[styles.headerButton, isSaved && { backgroundColor: "#D9F35B", borderColor: "#17211B" }]}
                  disabled={isSaved}
                  onPress={() => saveWord(result)}
                >
                  <Ionicons name={isSaved ? "checkmark" : "bookmark-outline"} size={18} color="#17211B" />
                </Pressable>
              </View>
              {result.partOfSpeech !== "" && <Text style={styles.partOfSpeech}>{result.partOfSpeech}</Text>}
              <Text style={styles.definition}>{result.definition}</Text>
              {result.otherDefinitions?.map((def, i) => (
                <Text key={i} style={styles.otherDefinition}>{i + 2}. {def}</Text>
              ))}
              {result.example !== "" && <Text style={styles.example}>&ldquo;{result.example}&rdquo;</Text>}
              <Text style={styles.credit}>Source: Merriam-Webster</Text>
              <Pressable
                style={[styles.saveButton, isSaved && styles.saveButtonDisabled]}
                disabled={isSaved}
                onPress={() => saveWord(result)}
              >
                <Text style={[styles.saveButtonText, isSaved && { color: "#17211B" }]}>{isSaved ? "Saved to my words" : "Save word"}</Text>
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}