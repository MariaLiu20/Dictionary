import { useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, Text, View } from "react-native";

import { useSavedWords } from "@/components/SavedWordsContext";
import { styles } from "@/constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function WordsScreen() {
  const insets = useSafeAreaInsets();
  const { words, deleteWord } = useSavedWords();
  const [sortBy, setSortBy] = useState<"date" | "az" | "za">("date");
  const sortedWords = useMemo(() => {
    if (sortBy === "az") return [...words].sort((a, b) => a.word.localeCompare(b.word));
    if (sortBy === "za") return [...words].sort((a, b) => b.word.localeCompare(a.word));
    return [...words].reverse();
  }, [words, sortBy]);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 15 }]}
    >
      <View style={styles.topbar}>
        <Text style={styles.title}>Saved words</Text>
        <View style={{ width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center", backgroundColor: "#d9f35b" }}>
          <Text style={{ color: "#17211b", fontSize: 14, fontWeight: "800" }}>{words.length}</Text>
        </View>
      </View>

      {words.length > 0 ? (
        <>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>All saved words</Text>
              <Text style={styles.sectionSub}>{words.length} words in your library</Text>
            </View>
            <Pressable onPress={() => setSortBy(sortBy === "date" ? "az" : sortBy === "az" ? "za" : "date")} style={{ alignItems: "flex-end" }}>
              <Text style={{ color: "#68736c", fontSize: 9, fontWeight: "700", marginBottom: 4 }}>Sort by</Text>
              <Text style={{ borderWidth: 1, borderColor: "#dfe4df", borderRadius: 8, backgroundColor: "#fff", paddingHorizontal: 9, paddingVertical: 7, color: "#17211b", fontSize: 10, fontWeight: "700" }}>
                {sortBy === "date" ? "Date added" : sortBy === "az" ? "A-Z" : "Z-A"}
              </Text>
            </Pressable>
          </View>

          {sortedWords.map((item, index) => (
            <View key={item.word} style={[styles.card, { borderLeftWidth: 3, borderLeftColor: "#274d3b", borderRadius: 4 }]}>
              <View style={styles.cardRow}>
                <Text style={styles.wordNumber}>{String(index + 1).padStart(2, "0")}</Text>
                <View style={styles.wordMain}>
                  <View style={styles.wordTitleRow}>
                    <Text style={styles.word}>{item.word}</Text>
                    <Pressable onPress={() => deleteWord(item.word)} style={[styles.iconButton, styles.iconButtonSaved]}>
                      <Ionicons name="bookmark" size={19} color="#17211b" />
                    </Pressable>
                  </View>
                  <View style={styles.wordMeta}>
                    <Text style={styles.partOfSpeech}>{item.partOfSpeech}</Text>
                    {item.phonetic !== "" && <Text style={styles.phonetic}>{item.phonetic}</Text>}
                  </View>
                  <Text style={styles.definition}>{item.definition}</Text>
                  {item.example !== "" && (
                    <View style={{ marginTop: 11, borderRadius: 7, backgroundColor: "#f5f4ef", paddingHorizontal: 11, paddingVertical: 9 }}>
                      <Text style={styles.example}>“{item.example}”</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>
          ))}
        </>
      ) : (
        <View style={styles.empty}>
          <View style={{ width: 45, height: 45, borderRadius: 23, backgroundColor: "#f5f4ef", alignItems: "center", justifyContent: "center" }}>
            <Ionicons name="bookmark-outline" size={26} color="#68736c" />
          </View>
          <Text style={styles.emptyTitle}>Your library is empty</Text>
          <Text style={styles.emptySub}>Save words from Search to find them here.</Text>
        </View>
      )}
    </ScrollView>
  );
}
