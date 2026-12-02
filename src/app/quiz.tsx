import { useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, Text, View } from "react-native";

import { useSavedWords } from "@/components/SavedWordsContext";
import { buildQuestion } from "@/services/quiz";
import { styles } from "@/constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function QuizTab() {
  const insets = useSafeAreaInsets();
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [revealed, setRevealed] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const { words } = useSavedWords();
  const question = useMemo(() => buildQuestion(words), [words]);

  function next(didKnow: boolean) {
    if (didKnow) setScore((s) => ({ right: s.right + 1, total: s.total + 1 }));
    setCardIndex((value) => (words.length ? (value + 1) % words.length : 0));
    setRevealed(false);
  }

  if (words.length < 2) {
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 15 }]}
      >
        <View style={styles.topbar}><Text style={styles.title}>Quiz time</Text></View>
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Need at least 2 saved words</Text>
          <Text style={styles.emptySub}>Save a few more words, then come back to quiz yourself.</Text>
        </View>
      </ScrollView>
    );
  }

  if (!question) return null;
  const progress = words.length ? ((cardIndex + 1) / words.length) * 100 : 0;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.scrollContent,
        { backgroundColor: "#fdfdfb", paddingTop: insets.top + 15 },
      ]}
    >
      <View style={[styles.topbar, { alignItems: "center", marginBottom: 19 }]}>
        <Text style={styles.title}>Quiz time</Text>
        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 18, fontWeight: "800", color: "#17211b" }}>{score.right}</Text>
          <Text style={{ color: "#68736c", fontSize: 9 }}>known</Text>
        </View>
      </View>

      <View style={{ marginBottom: 22 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 7 }}>
          <Text style={{ color: "#68736c", fontSize: 10, fontWeight: "600" }}>Card {cardIndex + 1} of {words.length}</Text>
          <Text style={{ color: "#68736c", fontSize: 10, fontWeight: "600" }}>{Math.round(progress)}%</Text>
        </View>
        <View style={{ height: 5, borderRadius: 999, backgroundColor: "#e2e6e2", overflow: "hidden" }}>
          <View style={{ height: "100%", width: `${progress}%`, borderRadius: 999, backgroundColor: "#274d3b" }} />
        </View>
      </View>

      <Pressable onPress={() => setRevealed(true)} style={{ minHeight: 375, borderWidth: 1.5, borderColor: "#17211b", borderRadius: 21, backgroundColor: "#fff", alignItems: "center", paddingHorizontal: 26, paddingVertical: 29, shadowColor: "#17211b", shadowOpacity: 1, shadowRadius: 0, shadowOffset: { width: 7, height: 7 }, elevation: 6 }}>
        <Text style={{ color: "#7a847e", fontSize: 9, fontWeight: "800", letterSpacing: 1.5 }}>{revealed ? "DEFINITION" : "WHAT DOES THIS MEAN?"}</Text>
        {!revealed ? (
          <>
            <View style={{ marginTop: 86, flexDirection: "row", alignItems: "center", gap: 11 }}>
              <Text style={{ color: "#17211b", fontSize: 34, fontWeight: "700", letterSpacing: -1.7 }}>{question.correct.word}</Text>
              <View style={{ width: 37, height: 37, borderRadius: 19, borderWidth: 1, borderColor: "#dfe4df", alignItems: "center", justifyContent: "center" }}><Ionicons name="volume-medium-outline" size={20} color="#274d3b" /></View>
            </View>
            {question.correct.phonetic !== "" && <Text style={{ marginTop: 8, color: "#68736c", fontSize: 12 }}>{question.correct.phonetic}</Text>}
            <Text style={{ marginTop: 15, borderRadius: 999, backgroundColor: "#eef1ed", color: "#274d3b", paddingHorizontal: 11, paddingVertical: 6, fontSize: 10, fontWeight: "700" }}>{question.correct.partOfSpeech}</Text>
            <Text style={{ marginTop: "auto", color: "#7d8680", fontSize: 10 }}>Tap card to reveal</Text>
          </>
        ) : (
          <>
            <Text style={{ marginTop: 63, marginBottom: 28, color: "#17211b", fontSize: 22, lineHeight: 30, fontWeight: "600", letterSpacing: -0.7, textAlign: "center" }}>{question.correct.definition}</Text>
            {question.correct.example !== "" && (
              <View style={{ width: "100%", borderRadius: 11, backgroundColor: "#f5f4ef", padding: 15 }}>
                <Text style={{ color: "#7b857e", fontSize: 8, fontWeight: "800", letterSpacing: 1.2 }}>IN A SENTENCE</Text>
                <Text style={{ marginTop: 6, color: "#3d4942", fontFamily: "serif", fontSize: 12, lineHeight: 18, fontStyle: "italic" }}>“{question.correct.example}”</Text>
              </View>
            )}
            <Text style={{ marginTop: "auto", color: "#7d8680", fontSize: 10 }}>How did you do?</Text>
          </>
        )}
      </Pressable>

      {revealed && (
        <View style={{ flexDirection: "row", gap: 9, marginTop: 25 }}>
          <Pressable onPress={() => next(false)} style={{ flex: 1, height: 49, borderRadius: 12, borderWidth: 1, borderColor: "#17211b", alignItems: "center", justifyContent: "center", backgroundColor: "#fff" }}>
            <Text style={{ color: "#17211b", fontSize: 12, fontWeight: "700" }}>Review again</Text>
          </Pressable>
          <Pressable onPress={() => next(true)} style={{ flex: 1.2, height: 49, borderRadius: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: "#d9f35b" }}>
            <Ionicons name="checkmark" size={20} color="#17211b" />
            <Text style={{ color: "#17211b", fontSize: 12, fontWeight: "700" }}>I knew it</Text>
          </Pressable>
        </View>
      )}
      <Text style={{ marginTop: 15, color: "#7d8580", fontSize: 9, textAlign: "center" }}>Take your time. Recall the meaning before you reveal it.</Text>
    </ScrollView>
  );
}
