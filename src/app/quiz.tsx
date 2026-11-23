import { styles } from "@/constants/theme";
import { buildQuestion } from "@/services/quiz";
import { Question, SavedWord } from "@/types";
import { useState, useEffect } from "react";
import { View, Pressable, Text } from "react-native";
import { useSavedWords } from "@/components/SavedWordsContext";

export default function QuizTab() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [selected, setSelected] = useState<SavedWord | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const { words } = useSavedWords();

  // Build a fresh question whenever the saved list changes size
  useEffect(() => {
    setQuestion(buildQuestion(words));
    setSelected(null);
  }, [words.length]);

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
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>Need at least 2 saved words</Text>
        <Text style={styles.emptySub}>save a few more words, then come back to quiz yourself</Text>
      </View>
    );
  }

  if (!question) return null;

  return (
    <View>
      <Text style={styles.score}>
        score: {score.right}/{score.total}
      </Text>

      <View style={styles.card}>
        <Text style={styles.partOfSpeech}>which word means...</Text>
        <Text style={styles.definition}>{question.correct.definition}</Text>
      </View>

      <View style={{ marginTop: 16, gap: 8 }}>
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
          <Text style={styles.nextButtonText}>next word</Text>
        </Pressable>
      )}
    </View>
  );
}