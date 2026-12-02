import { styles } from "@/constants/theme";
import { buildQuestion } from "@/services/quiz";
import { Question, SavedWord } from "@/types";
import { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSavedWords } from "@/components/SavedWordsContext";

export default function QuizTab() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [selected, setSelected] = useState<SavedWord | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const { words } = useSavedWords();

  // Build a fresh question whenever the saved list changes size
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuestion(buildQuestion(words));
      setSelected(null);
    }, 0);
    return () => clearTimeout(timer);
  }, [words]);

  function choose(option: SavedWord) {
    if (selected || !question) return;
    setSelected(option);
    const isRight = option.word === question.correct.word;
    setScore((s) => ({ right: s.right + (isRight ? 1 : 0), total: s.total + 1 }));
  }

  function next() {
    setQuestion(buildQuestion(words));
    setSelected(null);
  }

  if (words.length < 2) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={[styles.content, { flex: 1 }]}>
          <View style={styles.header}>
            <Text style={styles.title}>Daily quiz</Text>
          </View>
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="school-outline" size={21} color="#274D3B" />
            </View>
            <Text style={styles.emptyTitle}>Need at least 2 saved words</Text>
            <Text style={styles.emptySub}>Save a few more words, then come back to quiz yourself.</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (!question) return null;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.quizHeader}>
          <Text style={styles.title}>Daily quiz</Text>
          <View style={styles.quizScore}>
            <Text style={styles.quizScoreNumber}>{score.right}/{score.total}</Text>
            <Text style={styles.quizScoreLabel}>SCORE</Text>
          </View>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${score.total === 0 ? 8 : Math.min(100, 8 + score.total * 12)}%` }]} />
        </View>

        <View style={styles.flashcard}>
          <Text style={styles.cardLabel}>WHICH WORD MEANS...</Text>
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Text style={[styles.definition, { marginTop: 0, textAlign: "center" }]}>{question.correct.definition}</Text>
          </View>
          <Text style={styles.tapHint}>Choose the best match below</Text>
        </View>

        <View style={{ marginTop: 24, gap: 9 }}>
          {question.options.map((option) => {
            const isRight = option.word === question.correct.word;
            const isChosen = selected?.word === option.word;
            return (
              <Pressable
                key={option.word}
                disabled={selected !== null}
                onPress={() => choose(option)}
                style={[
                  styles.option,
                  selected !== null && isRight && styles.optionRight,
                  isChosen && !isRight && styles.optionWrong,
                ]}
              >
                <Text style={styles.optionText}>{option.word}</Text>
              </Pressable>
            );
          })}
        </View>

        {selected && (
          <Pressable style={styles.nextButton} onPress={next}>
            <Text style={styles.nextButtonText}>Next word</Text>
          </Pressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}