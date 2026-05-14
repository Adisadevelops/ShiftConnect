import { Text, View, Pressable, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

type Tab = "favorites" | "team" | "blocked";

interface Worker {
  id: string;
  name: string;
  rating: number;
  shiftsCompleted: number;
  skills: string[];
  lastWorked: string;
  isFavorite: boolean;
}

const favoriteWorkers: Worker[] = [
  { id: "f1", name: "Marcus Johnson", rating: 4.9, shiftsCompleted: 45, skills: ["Server", "Bartender"], lastWorked: "May 10", isFavorite: true },
  { id: "f2", name: "Jasmine Brown", rating: 4.8, shiftsCompleted: 67, skills: ["Server", "Event Staff"], lastWorked: "May 8", isFavorite: true },
  { id: "f3", name: "Sarah Chen", rating: 4.7, shiftsCompleted: 28, skills: ["Server", "Host"], lastWorked: "May 5", isFavorite: true },
  { id: "f4", name: "Alex Rivera", rating: 4.6, shiftsCompleted: 22, skills: ["Bartender", "Barista"], lastWorked: "Apr 28", isFavorite: true },
];

const teamMembers: Worker[] = [
  { id: "t1", name: "Lisa Park", rating: 4.5, shiftsCompleted: 15, skills: ["Manager"], lastWorked: "May 11", isFavorite: false },
  { id: "t2", name: "James Wilson", rating: 4.3, shiftsCompleted: 8, skills: ["Supervisor"], lastWorked: "May 10", isFavorite: false },
];

export default function FavoritesScreen() {
  const router = useRouter();
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<Tab>("favorites");
  const [workers, setWorkers] = useState(favoriteWorkers);

  const currentList = activeTab === "favorites" ? workers : activeTab === "team" ? teamMembers : [];

  const toggleFavorite = (id: string) => {
    setWorkers((prev) => prev.map((w) => (w.id === id ? { ...w, isFavorite: !w.isFavorite } : w)));
  };

  const renderWorker = ({ item }: { item: Worker }) => (
    <View className="mx-5 mb-3 p-4 rounded-2xl bg-surface border border-border">
      <View className="flex-row items-center">
        <View className="w-12 h-12 rounded-full bg-primary items-center justify-center mr-3">
          <Text className="text-background font-bold text-lg">{item.name.charAt(0)}</Text>
        </View>
        <View className="flex-1">
          <Text className="text-sm font-bold text-foreground">{item.name}</Text>
          <View className="flex-row items-center gap-2 mt-0.5">
            <View className="flex-row items-center gap-0.5">
              <IconSymbol name="star.fill" size={12} color="#FBBF24" />
              <Text className="text-xs font-medium text-foreground">{item.rating}</Text>
            </View>
            <Text className="text-xs text-muted">{item.shiftsCompleted} shifts</Text>
            <Text className="text-xs text-muted">Last: {item.lastWorked}</Text>
          </View>
        </View>
        {activeTab === "favorites" && (
          <Pressable onPress={() => toggleFavorite(item.id)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
            <IconSymbol name={item.isFavorite ? "heart.fill" : "heart"} size={22} color={colors.error} />
          </Pressable>
        )}
      </View>

      {/* Skills */}
      <View className="flex-row flex-wrap gap-1 mt-2">
        {item.skills.map((skill) => (
          <View key={skill} className="px-2 py-0.5 rounded-full bg-primary/10">
            <Text className="text-[10px] font-medium" style={{ color: colors.primary }}>{skill}</Text>
          </View>
        ))}
      </View>

      {/* Actions */}
      <View className="flex-row gap-2 mt-3">
        <Pressable
          onPress={() => router.push({ pathname: "/worker-view", params: { id: item.id } })}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
        >
          <View className="py-2.5 rounded-xl items-center border border-border">
            <Text className="text-xs font-medium text-foreground">View Profile</Text>
          </View>
        </Pressable>
        <Pressable
          onPress={() => router.push({ pathname: "/chat", params: { id: "new" } })}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
        >
          <View className="py-2.5 rounded-xl items-center border border-border">
            <Text className="text-xs font-medium text-foreground">Message</Text>
          </View>
        </Pressable>
        <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1, flex: 1 }]}>
          <View className="py-2.5 rounded-xl items-center" style={{ backgroundColor: colors.primary }}>
            <Text className="text-xs font-bold text-background">Invite to Shift</Text>
          </View>
        </Pressable>
      </View>
    </View>
  );

  return (
    <ScreenContainer>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground ml-4">Favorites & Team</Text>
      </View>

      {/* Tabs */}
      <View className="flex-row mx-5 mt-2 p-1 rounded-xl bg-surface border border-border mb-3">
        {(["favorites", "team", "blocked"] as Tab[]).map((tab) => (
          <Pressable key={tab} onPress={() => setActiveTab(tab)} style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.7 : 1 }]}>
            <View className="py-2 rounded-lg items-center" style={activeTab === tab ? { backgroundColor: colors.primary } : undefined}>
              <Text className="text-xs font-semibold capitalize" style={{ color: activeTab === tab ? "#FFFFFF" : colors.muted }}>
                {tab === "favorites" ? `Favorites (${favoriteWorkers.length})` : tab === "team" ? `Team (${teamMembers.length})` : "Blocked"}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={currentList}
        keyExtractor={(item) => item.id}
        renderItem={renderWorker}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListEmptyComponent={
          <View className="items-center py-12 px-8">
            <IconSymbol name={activeTab === "blocked" ? "hand.raised.fill" : "person.2.fill"} size={40} color={colors.muted} />
            <Text className="text-sm text-muted text-center mt-3">
              {activeTab === "blocked" ? "No blocked workers." : "No workers in this list yet."}
            </Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}
