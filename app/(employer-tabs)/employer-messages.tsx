import { FlatList, Text, View, Pressable, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useState, useCallback } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

interface EmployerConversation {
  id: string;
  workerName: string;
  role: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

const conversations: EmployerConversation[] = [
  { id: "ec1", workerName: "Adisa L.", role: "Server", lastMessage: "I'll be there 15 minutes early!", lastMessageTime: "5m ago", unreadCount: 1 },
  { id: "ec2", workerName: "Jordan M.", role: "Cashier", lastMessage: "Do I need to bring anything specific?", lastMessageTime: "30m ago", unreadCount: 1 },
  { id: "ec3", workerName: "Taylor R.", role: "Event Staff", lastMessage: "Thank you for the opportunity!", lastMessageTime: "2h ago", unreadCount: 0 },
  { id: "ec4", workerName: "Morgan K.", role: "Line Cook", lastMessage: "Confirmed for tomorrow.", lastMessageTime: "Yesterday", unreadCount: 0 },
];

export default function EmployerMessages() {
  const router = useRouter();
  const colors = useColors();
  const [search, setSearch] = useState("");

  const filtered = conversations.filter((c) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return c.workerName.toLowerCase().includes(q) || c.role.toLowerCase().includes(q);
  });

  const renderConversation = useCallback(
    ({ item }: { item: EmployerConversation }) => (
      <Pressable
        onPress={() => router.push({ pathname: "/chat", params: { id: item.id } })}
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      >
        <View className="flex-row items-center px-5 py-3 border-b border-border">
          <View className="w-12 h-12 rounded-full bg-accent/10 items-center justify-center mr-3">
            <Text className="text-lg font-bold" style={{ color: colors.accent }}>{item.workerName.charAt(0)}</Text>
          </View>
          <View className="flex-1">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <Text className={`text-sm ${item.unreadCount > 0 ? "font-bold" : "font-medium"} text-foreground`}>{item.workerName}</Text>
                <View className="px-1.5 py-0.5 rounded bg-primary/10">
                  <Text className="text-[10px] font-medium" style={{ color: colors.primary }}>{item.role}</Text>
                </View>
              </View>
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

      <View className="px-5 pb-3">
        <View className="flex-row items-center bg-surface border border-border rounded-xl px-3 py-2.5">
          <IconSymbol name="magnifyingglass" size={18} color={colors.muted} />
          <TextInput
            className="flex-1 ml-2 text-sm text-foreground"
            placeholder="Search workers..."
            placeholderTextColor={colors.muted}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderConversation}
        ListEmptyComponent={
          <View className="items-center justify-center py-16 px-8">
            <IconSymbol name="bubble.left.fill" size={40} color={colors.muted} />
            <Text className="text-base font-semibold text-foreground mt-4">No messages</Text>
            <Text className="text-sm text-muted text-center mt-1">Messages with workers will appear here.</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}
