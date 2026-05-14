import { FlatList, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { sampleNotifications } from "@/lib/seed-data";
import type { Notification } from "@/lib/store";

export default function NotificationsScreen() {
  const router = useRouter();
  const colors = useColors();
  const [notifications, setNotifications] = useState(sampleNotifications);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "application_accepted": return { name: "checkmark.circle.fill" as const, color: colors.success };
      case "shift_reminder": return { name: "clock.fill" as const, color: colors.warning };
      case "payment_received": return { name: "dollarsign.circle.fill" as const, color: colors.success };
      case "new_shift": return { name: "bolt.fill" as const, color: colors.accent };
      default: return { name: "bell.fill" as const, color: colors.primary };
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => {
    const icon = getIcon(item.type);
    return (
      <Pressable
        onPress={() => setNotifications((prev) => prev.map((n) => n.id === item.id ? { ...n, read: true } : n))}
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      >
        <View
          className="flex-row items-start px-5 py-4 border-b border-border"
          style={{ backgroundColor: item.read ? "transparent" : colors.primary + "08" }}
        >
          <View className="w-10 h-10 rounded-full items-center justify-center mr-3" style={{ backgroundColor: icon.color + "15" }}>
            <IconSymbol name={icon.name} size={20} color={icon.color} />
          </View>
          <View className="flex-1">
            <Text className={`text-sm ${item.read ? "font-medium" : "font-bold"} text-foreground`}>{item.title}</Text>
            <Text className="text-xs text-muted mt-0.5 leading-4">{item.body}</Text>
            <Text className="text-[10px] text-muted mt-1">{new Date(item.createdAt).toLocaleDateString()}</Text>
          </View>
          {!item.read && <View className="w-2.5 h-2.5 rounded-full mt-1" style={{ backgroundColor: colors.accent }} />}
        </View>
      </Pressable>
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <ScreenContainer>
      <View className="flex-row items-center justify-between px-5 pt-4 pb-2">
        <View className="flex-row items-center gap-3">
          <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
            <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
          </Pressable>
          <Text className="text-2xl font-bold text-foreground">Notifications</Text>
          {unreadCount > 0 && (
            <View className="px-2 py-0.5 rounded-full" style={{ backgroundColor: colors.accent }}>
              <Text className="text-xs font-bold text-background">{unreadCount}</Text>
            </View>
          )}
        </View>
        {unreadCount > 0 && (
          <Pressable onPress={markAllRead} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
            <Text className="text-sm font-medium" style={{ color: colors.accent }}>Mark all read</Text>
          </Pressable>
        )}
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderNotification}
        ListEmptyComponent={
          <View className="items-center justify-center py-16 px-8">
            <IconSymbol name="bell.fill" size={40} color={colors.muted} />
            <Text className="text-base font-semibold text-foreground mt-4">No notifications</Text>
            <Text className="text-sm text-muted text-center mt-1">You're all caught up!</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}
