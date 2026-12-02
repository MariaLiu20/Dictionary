import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { SavedWordsProvider } from "@/components/SavedWordsContext";

export default function RootLayout() {
  return (
    <SavedWordsProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#17211B",
          tabBarInactiveTintColor: "#87908A",
          tabBarStyle: {
            height: 78,
            paddingTop: 8,
            paddingBottom: 10,
            borderTopColor: "#DFE4DF",
            backgroundColor: "#FDFDFB",
          },
          tabBarLabelStyle: { fontSize: 10, fontWeight: "700" },
        }}
      >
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