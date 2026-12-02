import { useSavedWords } from "@/components/SavedWordsContext";
import { styles } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function WordsScreen() {
  const { words, deleteWord } = useSavedWords();

  if (words.length === 0) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={[styles.content, { flex: 1 }]}>
          <View style={styles.header}>
            <Text style={styles.title}>Saved words</Text>
            <View style={styles.headerButton}>
              <Text style={{ color: "#17211B", fontWeight: "800" }}>0</Text>
            </View>
          </View>
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="bookmarks-outline" size={21} color="#274D3B" />
            </View>
            <Text style={styles.emptyTitle}>No words saved yet</Text>
            <Text style={styles.emptySub}>Search for a word and save it to start your collection.</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <FlatList
        data={words}
        keyExtractor={(item) => item.word}
        contentContainerStyle={[styles.content, { paddingTop: 8 }]}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Saved words</Text>
            <View style={styles.headerButton}>
              <Text style={{ color: "#17211B", fontWeight: "800" }}>{words.length}</Text>
            </View>
          </View>
        }
        renderItem={({ item, index }) => (
          <View style={styles.listItem}>
            <Text style={styles.listIndex}>{String(index + 1).padStart(2, "0")}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.listWord}>{item.word}</Text>
              {item.partOfSpeech !== "" && <Text style={styles.listMeta}>{item.partOfSpeech}</Text>}
              <Text style={styles.listDef}>{item.definition}</Text>
            </View>
            <Pressable style={styles.deleteButton} onPress={() => deleteWord(item.word)} hitSlop={8}>
              <Ionicons name="trash-outline" size={16} color="#8B3A3A" />
            </Pressable>
          </View>
        )}
      />
    </SafeAreaView>
  );
}