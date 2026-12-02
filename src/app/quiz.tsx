import { useCallback, useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  Animated,
  PanResponder,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSavedWords } from "@/components/SavedWordsContext";
import { styles } from "@/constants/theme";
import type { SavedWord } from "@/types";

function QuizSession({ words }: { words: SavedWord[] }) {
  const { width } = useWindowDimensions();
  const [deck, setDeck] = useState(words);
  const [knownCount, setKnownCount] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [translateX] = useState(() => new Animated.Value(0));
  const total = words.length;
  const card = deck[0];
  const progress = total ? (knownCount / total) * 100 : 0;

  const keepCurrent = useCallback(() => {
    setDeck((current) => current.length > 1
      ? [...current.slice(1), current[0]]
      : current);
    setRevealed(false);
    translateX.setValue(0);
  }, [translateX]);

  function markKnown() {
    setKnownCount((current) => Math.min(current + 1, total));
    setDeck((current) => current.slice(1));
    setRevealed(false);
    translateX.setValue(0);
  }

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) =>
          gesture.dx < -18 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
        onPanResponderMove: (_, gesture) => {
          if (gesture.dx < 0) translateX.setValue(gesture.dx);
        },
        onPanResponderRelease: (_, gesture) => {
          if (gesture.dx < -60 || gesture.vx < -0.6) {
            Animated.timing(translateX, {
              toValue: -width,
              duration: 230,
              useNativeDriver: true,
            }).start(({ finished }) => {
              if (finished) keepCurrent();
            });
          } else {
            Animated.spring(translateX, {
              toValue: 0,
              useNativeDriver: true,
              speed: 22,
              bounciness: 4,
            }).start();
          }
        },
        onPanResponderTerminate: () => {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        },
      }),
    [keepCurrent, translateX, width],
  );

  const cardRotation = translateX.interpolate({
    inputRange: [-width, 0],
    outputRange: ["-24deg", "0deg"],
    extrapolate: "clamp",
  });

  return (
    <ScrollView
      style={styles.screen}
      scrollEnabled={false}
      contentContainerStyle={[styles.scrollContent, { backgroundColor: "#fdfdfb" }]}
    >
      <View style={[styles.topbar, { alignItems: "center", marginBottom: 19 }]}>
        <Text style={styles.title}>Quiz time</Text>
        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 18, fontWeight: "800", color: "#17211b" }}>{knownCount}</Text>
          <Text style={{ color: "#68736c", fontSize: 9 }}>known</Text>
        </View>
      </View>

      <View style={{ marginBottom: 22 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 7 }}>
          <Text style={{ color: "#68736c", fontSize: 10, fontWeight: "600" }}>
            {knownCount} of {total} known
          </Text>
          <Text style={{ color: "#68736c", fontSize: 10, fontWeight: "600" }}>
            {Math.round(progress)}%
          </Text>
        </View>
        <View style={{ height: 5, borderRadius: 999, backgroundColor: "#e2e6e2", overflow: "hidden" }}>
          <View style={{ height: "100%", width: `${progress}%`, borderRadius: 999, backgroundColor: "#274d3b" }} />
        </View>
      </View>

      {card ? (
        <View style={{ minHeight: 382 }}>
          {deck.length > 1 && (
            <View
              pointerEvents="none"
              style={{
                position: "absolute",
                top: 8,
                left: 8,
                right: -3,
                bottom: -3,
                borderWidth: 1,
                borderColor: "#dfe4df",
                borderRadius: 21,
                backgroundColor: "#f5f4ef",
              }}
            />
          )}
          <Animated.View
            {...panResponder.panHandlers}
            style={{
              transform: [
                { perspective: 1000 },
                { translateX },
                { rotateY: cardRotation },
              ],
            }}
          >
            <Pressable
              onPress={() => setRevealed((current) => !current)}
              style={{
                minHeight: 375,
                borderWidth: 1.5,
                borderColor: "#17211b",
                borderRadius: 21,
                backgroundColor: "#fff",
                alignItems: "center",
                paddingHorizontal: 26,
                paddingVertical: 29,
                shadowColor: "#17211b",
                shadowOpacity: 1,
                shadowRadius: 0,
                shadowOffset: { width: 7, height: 7 },
                elevation: 6,
              }}
            >
              <Text style={{ color: "#7a847e", fontSize: 9, fontWeight: "800", letterSpacing: 1.5 }}>
                {revealed ? "DEFINITION" : "WHAT DOES THIS MEAN?"}
              </Text>
              {!revealed ? (
                <>
                  <View style={{ marginTop: 86, flexDirection: "row", alignItems: "center", gap: 11 }}>
                    <Text style={{ color: "#17211b", fontSize: 34, fontWeight: "700", letterSpacing: -1.7 }}>
                      {card.word}
                    </Text>
                    <View style={{ width: 37, height: 37, borderRadius: 19, borderWidth: 1, borderColor: "#dfe4df", alignItems: "center", justifyContent: "center" }}>
                      <Ionicons name="volume-medium-outline" size={20} color="#274d3b" />
                    </View>
                  </View>
                  {card.phonetic !== "" && (
                    <Text style={{ marginTop: 8, color: "#68736c", fontSize: 12 }}>{card.phonetic}</Text>
                  )}
                  <Text style={{ marginTop: 15, borderRadius: 999, backgroundColor: "#eef1ed", color: "#274d3b", paddingHorizontal: 11, paddingVertical: 6, fontSize: 10, fontWeight: "700" }}>
                    {card.partOfSpeech}
                  </Text>
                  <Text style={{ marginTop: "auto", color: "#7d8680", fontSize: 10 }}>
                    Tap card to reveal · Swipe left to skip
                  </Text>
                </>
              ) : (
                <>
                  <Text style={{ marginTop: 63, marginBottom: 28, color: "#17211b", fontSize: 22, lineHeight: 30, fontWeight: "600", letterSpacing: -0.7, textAlign: "center" }}>
                    {card.definition}
                  </Text>
                  {card.example !== "" && (
                    <View style={{ width: "100%", borderRadius: 11, backgroundColor: "#f5f4ef", padding: 15 }}>
                      <Text style={{ color: "#7b857e", fontSize: 8, fontWeight: "800", letterSpacing: 1.2 }}>
                        IN A SENTENCE
                      </Text>
                      <Text style={{ marginTop: 6, color: "#3d4942", fontFamily: "serif", fontSize: 12, lineHeight: 18, fontStyle: "italic" }}>
                        “{card.example}”
                      </Text>
                    </View>
                  )}
                  <Text style={{ marginTop: "auto", color: "#7d8680", fontSize: 10 }}>
                    Tap to flip back
                  </Text>
                </>
              )}
            </Pressable>
          </Animated.View>

          {revealed && (
            <View style={{ flexDirection: "row", gap: 9, marginTop: 25 }}>
              <Pressable
                onPress={keepCurrent}
                style={{ flex: 1, height: 49, borderRadius: 12, borderWidth: 1, borderColor: "#17211b", alignItems: "center", justifyContent: "center", backgroundColor: "#fff" }}
              >
                <Text style={{ color: "#17211b", fontSize: 12, fontWeight: "700" }}>Keep in deck</Text>
              </Pressable>
              <Pressable
                onPress={markKnown}
                style={{ flex: 1.2, height: 49, borderRadius: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: "#d9f35b" }}
              >
                <Ionicons name="checkmark" size={20} color="#17211b" />
                <Text style={{ color: "#17211b", fontSize: 12, fontWeight: "700" }}>Mark as known</Text>
              </Pressable>
            </View>
          )}
          <Text style={{ marginTop: 15, color: "#7d8580", fontSize: 9, textAlign: "center" }}>
            Take your time. Recall the meaning before you reveal it.
          </Text>
        </View>
      ) : (
        <View style={styles.empty}>
          <Ionicons name="checkmark-circle-outline" size={42} color="#274d3b" />
          <Text style={styles.emptyTitle}>Deck complete</Text>
          <Text style={styles.emptySub}>You marked all {total} words as known.</Text>
        </View>
      )}
    </ScrollView>
  );
}

export default function QuizTab() {
  const insets = useSafeAreaInsets();
  const { words } = useSavedWords();
  const deckKey = words.map((word) => `${word.word}:${word.savedAt}`).join("|");

  if (words.length < 2) {
    return (
      <ScrollView
        style={styles.screen}
        scrollEnabled={false}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 15 }]}
      >
        <View style={styles.topbar}>
          <Text style={styles.title}>Quiz time</Text>
        </View>
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Need at least 2 saved words</Text>
          <Text style={styles.emptySub}>Save a few more words, then come back to quiz yourself.</Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={{ flex: 1, paddingTop: insets.top }}>
      <QuizSession key={deckKey} words={words} />
    </View>
  );
}
