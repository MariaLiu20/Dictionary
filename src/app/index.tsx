import { useMemo, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type * as Types from '../types';
import { styles } from "@/constants/theme";
import { useSavedWords } from "@/components/SavedWordsContext";
import { lookupWord } from "@/services/dictionary";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const featuredWords: Types.Entry[] = [
  { word: "Serendipity", partOfSpeech: "noun", phonetic: "/ˌser.ənˈdɪp.ə.ti/", definition: "The chance occurrence of a happy or useful discovery.", example: "Finding that tiny bookstore was pure serendipity.", otherDefinitions: [] },
  { word: "Eloquent", partOfSpeech: "adjective", phonetic: "/ˈel.ə.kwənt/", definition: "Fluent or persuasive in speaking or writing.", example: "Her eloquent speech moved everyone in the room.", otherDefinitions: [] },
  { word: "Resilient", partOfSpeech: "adjective", phonetic: "/rɪˈzɪl.i.ənt/", definition: "Able to recover quickly from difficult conditions.", example: "The resilient team returned stronger after the setback.", otherDefinitions: [] },
  { word: "Ephemeral", partOfSpeech: "adjective", phonetic: "/ɪˈfem.ər.əl/", definition: "Lasting for only a very short time.", example: "The beauty of the cherry blossoms is ephemeral.", otherDefinitions: [] },
];

// ---------- Search tab ----------
export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Types.Entry | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { words, saveWord } = useSavedWords();

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return featuredWords;
    return featuredWords.filter((item) =>
      item.word.toLowerCase().includes(term) ||
      item.definition.toLowerCase().includes(term)
    );
  }, [query]);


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
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 15 }]}
    >
      <View style={styles.topbar}>
        <Text style={styles.title}>Find your next word.</Text>
        <Pressable style={styles.headerAction}><Ionicons name="time-outline" size={21} color="#17211b" /></Pressable>
      </View>

      <View style={styles.searchRow}>
        <Ionicons name="search-outline" size={21} color="#17211b" />
        <TextInput style={styles.input} value={query} onChangeText={setQuery} placeholder="Search a word or definition" placeholderTextColor="#8b938e" autoCapitalize="none" returnKeyType="search" onSubmitEditing={search} />
      </View>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>{query ? "Search results" : "Words for you"}</Text>
          <Text style={styles.sectionSub}>{result ? "1 definition" : `${filtered.length} definitions`}</Text>
        </View>
        {query !== "" && <Pressable onPress={() => { setQuery(""); setResult(null); setError(""); }}><Text style={styles.clearButton}>Clear</Text></Pressable>}
      </View>

      {loading && <ActivityIndicator style={{ marginTop: 24 }} color="#274d3b" />}
      {error !== "" && !loading && <Text style={styles.error}>{error}</Text>}

      {result && !loading ? (
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <Text style={styles.wordNumber}>01</Text>
            <View style={styles.wordMain}>
              <View style={styles.wordTitleRow}><Text style={styles.word}>{result.word}</Text><Pressable disabled={isSaved} onPress={() => saveWord(result)} style={[styles.iconButton, isSaved && styles.iconButtonSaved]}><Ionicons name="bookmark" size={19} color={isSaved ? "#17211b" : "#78817b"} /></Pressable></View>
              <View style={styles.wordMeta}><Text style={styles.partOfSpeech}>{result.partOfSpeech}</Text>{result.phonetic !== "" && <Text style={styles.phonetic}>{result.phonetic}</Text>}</View>
              <Text style={styles.definition}>{result.definition}</Text>
              {result.example !== "" && <Text style={[styles.example, { marginTop: 10 }]}>“{result.example}”</Text>}
            </View>
          </View>
        </View>
      ) : (
        filtered.map((item, index) => {
          const savedItem = words.some((word) => word.word.toLowerCase() === item.word.toLowerCase());
          return (
            <View key={item.word} style={styles.card}>
              <View style={styles.cardRow}>
                <Text style={styles.wordNumber}>{String(index + 1).padStart(2, "0")}</Text>
                <View style={styles.wordMain}>
                  <View style={styles.wordTitleRow}><Text style={styles.word}>{item.word}</Text><Pressable disabled={savedItem} onPress={() => saveWord(item)} style={[styles.iconButton, savedItem && styles.iconButtonSaved]}><Ionicons name="bookmark" size={19} color={savedItem ? "#17211b" : "#78817b"} /></Pressable></View>
                  <View style={styles.wordMeta}><Text style={styles.partOfSpeech}>{item.partOfSpeech}</Text><Text style={styles.phonetic}>{item.phonetic}</Text></View>
                  <Text style={styles.definition}>{item.definition}</Text>
                </View>
              </View>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}