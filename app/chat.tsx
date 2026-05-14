import { FlatList, Text, View, Pressable, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useRef } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

interface Message {
  id: string;
  text: string;
  sender: "me" | "them";
  time: string;
}

const initialMessages: Message[] = [
  { id: "1", text: "Hi! I saw you applied for the Server shift on May 12.", sender: "them", time: "2:30 PM" },
  { id: "2", text: "Yes! I'm very interested. I have 3 years of serving experience.", sender: "me", time: "2:32 PM" },
  { id: "3", text: "Great, see you tomorrow at 11 AM!", sender: "them", time: "2:35 PM" },
];

const quickResponses = ["On my way!", "Running 5 min late", "I'm here", "Thank you!"];

export default function ChatScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: "me",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMe = item.sender === "me";
    return (
      <View className={`px-5 mb-2 ${isMe ? "items-end" : "items-start"}`}>
        <View
          className="px-4 py-2.5 rounded-2xl max-w-[80%]"
          style={{
            backgroundColor: isMe ? colors.primary : colors.surface,
            borderBottomRightRadius: isMe ? 4 : 16,
            borderBottomLeftRadius: isMe ? 16 : 4,
          }}
        >
          <Text className="text-sm" style={{ color: isMe ? "#FFFFFF" : colors.foreground }}>{item.text}</Text>
        </View>
        <Text className="text-[10px] text-muted mt-0.5 px-1">{item.time}</Text>
      </View>
    );
  };

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-3 border-b border-border">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, marginRight: 12 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center mr-3">
          <Text className="text-base font-bold" style={{ color: colors.primary }}>G</Text>
        </View>
        <View className="flex-1">
          <Text className="text-base font-bold text-foreground">The Grand Hotel</Text>
          <Text className="text-xs text-muted">Server · May 12, 11 AM</Text>
        </View>
        <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="ellipsis" size={22} color={colors.muted} />
        </Pressable>
      </View>

      {/* Shift Context Card */}
      <View className="mx-5 mt-3 p-3 rounded-xl bg-primary/5 border border-primary/20">
        <View className="flex-row items-center gap-2">
          <IconSymbol name="briefcase.fill" size={14} color={colors.primary} />
          <Text className="text-xs font-medium" style={{ color: colors.primary }}>Server · May 12 · $18/hr</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        {/* Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={{ paddingTop: 12, paddingBottom: 8 }}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
        />

        {/* Quick Responses */}
        <View className="px-5 pb-2">
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={quickResponses}
            keyExtractor={(item) => item}
            contentContainerStyle={{ gap: 8 }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => sendMessage(item)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              >
                <View className="px-3 py-1.5 rounded-full border border-border bg-surface">
                  <Text className="text-xs font-medium text-foreground">{item}</Text>
                </View>
              </Pressable>
            )}
          />
        </View>

        {/* Input Bar */}
        <View className="flex-row items-center px-5 py-3 border-t border-border bg-background gap-2">
          <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
            <IconSymbol name="plus" size={24} color={colors.muted} />
          </Pressable>
          <View className="flex-1 flex-row items-center bg-surface border border-border rounded-full px-4 py-2.5">
            <TextInput
              className="flex-1 text-sm text-foreground"
              placeholder="Type a message..."
              placeholderTextColor={colors.muted}
              value={input}
              onChangeText={setInput}
              returnKeyType="send"
              onSubmitEditing={() => sendMessage(input)}
            />
          </View>
          <Pressable
            onPress={() => sendMessage(input)}
            style={({ pressed }) => [{
              opacity: input.trim() ? (pressed ? 0.7 : 1) : 0.4,
              backgroundColor: colors.primary,
              width: 40,
              height: 40,
              borderRadius: 20,
              alignItems: "center",
              justifyContent: "center",
            }]}
            disabled={!input.trim()}
          >
            <IconSymbol name="paperplane.fill" size={18} color="#FFFFFF" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}
