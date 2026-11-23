import { useSavedWords } from "@/components/SavedWordsContext";
import { styles } from "@/constants/theme";
import { View, FlatList, Pressable, Text } from "react-native";

export default function WordsScreen() {
  const { words, deleteWord } = useSavedWords();

  if (words.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No words saved yet</Text>
        <Text style={styles.emptySub}>search for a word and save it to start your list</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={words}
      keyExtractor={(item) => item.word}
      ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      renderItem={({ item }) => (
        <View style={styles.listItem}>
          <View style={{ flex: 1 }}>
            <Text style={styles.listWord}>{item.word}</Text>
            <Text style={styles.listDef}>{item.definition}</Text>
          </View>
          <Pressable onPress={() => deleteWord(item.word)} hitSlop={10}>
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        </View>
      )}
    />
  );
}