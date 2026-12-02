import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { SavedWordsProvider } from "@/components/SavedWordsContext";

export default function RootLayout() {
  return (
    <SavedWordsProvider>
      <Tabs screenOptions={{ tabBarActiveTintColor: "#A9813F" }}>
        <Tabs.Screen
          name="index"
          options={{
            title: "Search",
            tabBarIcon: ({ size }) => <Ionicons name="search" size={size} />,
          }}
        />
        <Tabs.Screen
          name="words"
          options={{
            title: "My Words",
            tabBarIcon: ({ size }) => <Ionicons name="bookmarks" size={size} />,
          }}
        />
        <Tabs.Screen
          name="quiz"
          options={{
            title: "Quiz",
            tabBarIcon: ({ size }) => <Ionicons name="help-circle" size={size} />,
          }}
        />
      </Tabs>
    </SavedWordsProvider>
  );
}