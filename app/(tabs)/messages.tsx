import { FlatList, Text, View, Pressable, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useState, useCallback } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { sampleConversations } from "@/lib/seed-data";
import type { Conversation } from "@/lib/store";

const FILTERS = ["All", "Unread", "Shift-Related", "Support"];

export default function Messages() {
  const router = useRouter();
  const colors = useColors();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredConversations = sampleConversations.filter((c) => {
    if (search) {
      const q = search.toLowerCase();
      if (!c.participantName.toLowerCase().includes(q) && !c.lastMessage.toLowerCase().includes(q)) return false;
    }
    if (activeFilter === "Unread") return c.unreadCount > 0;
    if (activeFilter === "Shift-Related") return c.isShiftRelated;
    if (activeFilter === "Support") return c.participantName.includes("Support");
    return true;
  });

  const renderConversation = useCallback(
    ({ item }: { item: Conversation }) => (
      <Pressable
        onPress={() => router.push({ pathname: "/chat", params: { id: item.id } })}
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      >
        <View className="flex-row items-center px-5 py-3 border-b border-border">
          <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center mr-3">
            <Text className="text-lg font-bold" style={{ color: colors.primary }}>
              {item.participantName.charAt(0)}
            </Text>
          </View>
          <View className="flex-1">
            <View className="flex-row items-center justify-between">
              <Text className={`text-sm ${item.unreadCount > 0 ? "font-bold" : "font-medium"} text-foreground`} numberOfLines={1}>
                {item.participantName}
              </Text>
              <Text className="text-xs text-muted">{item.lastMessageTime}</Text>
            </View>
            <Text className={`text-xs ${item.unreadCount > 0 ? "text-foreground font-medium" : "text-muted"} mt-0.5`} numberOfLines={1}>
              {item.lastMessage}
            </Text>
          </View>
          {item.unreadCount > 0 && (
            <View className="ml-2 w-5 h-5 rounded-full bg-accent items-center justify-center">
              <Text className="text-[10px] font-bold text-background">{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </Pressable>
    ),
    [colors, router]
  );

  return (
    <ScreenContainer>
      <View className="px-5 pt-4 pb-2">
        <Text className="text-2xl font-bold text-foreground">Messages</Text>
      </View>

      {/* Search */}
      <View className="px-5 pb-2">
        <View className="flex-row items-center bg-surface border border-border rounded-xl px-3 py-2.5">
          <IconSymbol name="magnifyingglass" size={18} color={colors.muted} />
          <TextInput
            className="flex-1 ml-2 text-sm text-foreground"
            placeholder="Search conversations..."
            placeholderTextColor={colors.muted}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {/* Filters */}
      <View className="px-5 pb-3">
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={FILTERS}
          keyExtractor={(item) => item}
          contentContainerStyle={{ gap: 8 }}
          renderItem={({ item }) => (
            <Pressable onPress={() => setActiveFilter(item)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
              <View
                className="px-3 py-1.5 rounded-full border"
                style={{
                  backgroundColor: activeFilter === item ? colors.primary : "transparent",
                  borderColor: activeFilter === item ? colors.primary : colors.border,
                }}
              >
                <Text className="text-xs font-medium" style={{ color: activeFilter === item ? "#FFFFFF" : colors.foreground }}>
                  {item}
                </Text>
              </View>
            </Pressable>
          )}
        />
      </View>

      {/* Conversation List */}
      <FlatList
        data={filteredConversations}
        keyExtractor={(item) => item.id}
        renderItem={renderConversation}
        ListEmptyComponent={
          <View className="items-center justify-center py-16 px-8">
            <IconSymbol name="bubble.left.fill" size={40} color={colors.muted} />
            <Text className="text-base font-semibold text-foreground mt-4">No messages yet</Text>
            <Text className="text-sm text-muted text-center mt-1">Messages with employers will appear here after you apply to or accept a shift.</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}
