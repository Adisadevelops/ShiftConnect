import { FlatList, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState, useCallback } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { sampleMyShifts, sampleShifts } from "@/lib/seed-data";
import type { Shift } from "@/lib/store";

const TABS = ["Upcoming", "In Progress", "Completed", "Cancelled"];

export default function MyShifts() {
  const router = useRouter();
  const colors = useColors();
  const [activeTab, setActiveTab] = useState("Upcoming");

  const allShifts = [...sampleMyShifts, ...sampleShifts.slice(0, 2).map((s) => ({ ...s, status: "completed" as const }))];

  const filteredShifts = allShifts.filter((s) => {
    if (activeTab === "Upcoming") return s.status === "accepted";
    if (activeTab === "In Progress") return s.status === "in_progress";
    if (activeTab === "Completed") return s.status === "completed";
    if (activeTab === "Cancelled") return s.status === "cancelled";
    return false;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted": return colors.primary;
      case "in_progress": return colors.success;
      case "completed": return colors.muted;
      case "cancelled": return colors.error;
      default: return colors.muted;
    }
  };

  const renderShift = useCallback(
    ({ item }: { item: Shift }) => (
      <Pressable
        onPress={() => router.push({ pathname: "/shift-detail", params: { id: item.id } })}
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, marginHorizontal: 20, marginBottom: 12 }]}
      >
        <View className="p-4 rounded-2xl bg-surface border border-border">
          <View className="flex-row items-start justify-between">
            <View className="flex-1">
              <Text className="text-base font-bold text-foreground">{item.role}</Text>
              <Text className="text-sm text-muted">{item.employerName}</Text>
            </View>
            {activeTab === "Upcoming" && (
              <View className="bg-primary/10 px-3 py-1 rounded-full">
                <Text className="text-xs font-semibold" style={{ color: colors.primary }}>Confirmed</Text>
              </View>
            )}
            {activeTab === "Completed" && (
              <Text className="text-sm font-bold" style={{ color: colors.success }}>${item.estimatedTotal}</Text>
            )}
          </View>
          <View className="flex-row items-center mt-2 gap-4">
            <View className="flex-row items-center gap-1">
              <IconSymbol name="calendar" size={13} color={colors.muted} />
              <Text className="text-xs text-muted">{item.date}</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <IconSymbol name="clock.fill" size={13} color={colors.muted} />
              <Text className="text-xs text-muted">{item.startTime} - {item.endTime}</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <IconSymbol name="dollarsign.circle.fill" size={13} color={colors.muted} />
              <Text className="text-xs text-muted">${item.payRate}/hr</Text>
            </View>
          </View>
          <View className="flex-row items-center mt-2 gap-1">
            <IconSymbol name="location.fill" size={13} color={colors.muted} />
            <Text className="text-xs text-muted" numberOfLines={1}>{item.address}</Text>
          </View>
          {activeTab === "Upcoming" && (
            <View className="flex-row mt-3 gap-2">
              <Pressable
                onPress={() => {}}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
              >
                <View className="flex-row items-center justify-center py-2 rounded-lg bg-primary/10 gap-1">
                  <IconSymbol name="map.fill" size={14} color={colors.primary} />
                  <Text className="text-xs font-semibold" style={{ color: colors.primary }}>Directions</Text>
                </View>
              </Pressable>
              <Pressable
                onPress={() => router.push("/chat")}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
              >
                <View className="flex-row items-center justify-center py-2 rounded-lg bg-surface border border-border gap-1">
                  <IconSymbol name="bubble.left.fill" size={14} color={colors.foreground} />
                  <Text className="text-xs font-semibold text-foreground">Message</Text>
                </View>
              </Pressable>
            </View>
          )}
          {activeTab === "Completed" && (
            <View className="flex-row items-center mt-2 gap-1">
              <IconSymbol name="star.fill" size={14} color="#FBBF24" />
              <IconSymbol name="star.fill" size={14} color="#FBBF24" />
              <IconSymbol name="star.fill" size={14} color="#FBBF24" />
              <IconSymbol name="star.fill" size={14} color="#FBBF24" />
              <IconSymbol name="star" size={14} color="#FBBF24" />
              <Text className="text-xs text-muted ml-1">4.0 rating received</Text>
            </View>
          )}
        </View>
      </Pressable>
    ),
    [activeTab, colors, router]
  );

  const emptyMessages: Record<string, { title: string; subtitle: string }> = {
    Upcoming: { title: "No upcoming shifts", subtitle: "Browse available shifts to get started!" },
    "In Progress": { title: "No active shifts", subtitle: "Your active shifts will appear here." },
    Completed: { title: "No completed shifts", subtitle: "Complete your first shift to see it here." },
    Cancelled: { title: "No cancelled shifts", subtitle: "Good — no cancellations!" },
  };

  return (
    <ScreenContainer>
      {/* Header */}
      <View className="px-5 pt-4 pb-2">
        <Text className="text-2xl font-bold text-foreground">My Shifts</Text>
      </View>

      {/* Tab Bar */}
      <View className="px-5 pb-3">
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={TABS}
          keyExtractor={(item) => item}
          contentContainerStyle={{ gap: 8 }}
          renderItem={({ item }) => (
            <Pressable onPress={() => setActiveTab(item)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
              <View
                className="px-4 py-2 rounded-full border"
                style={{
                  backgroundColor: activeTab === item ? colors.primary : "transparent",
                  borderColor: activeTab === item ? colors.primary : colors.border,
                }}
              >
                <Text
                  className="text-sm font-medium"
                  style={{ color: activeTab === item ? "#FFFFFF" : colors.foreground }}
                >
                  {item}
                </Text>
              </View>
            </Pressable>
          )}
        />
      </View>

      {/* Shift List */}
      <FlatList
        data={filteredShifts}
        keyExtractor={(item) => item.id}
        renderItem={renderShift}
        ListEmptyComponent={
          <View className="items-center justify-center py-16 px-8">
            <IconSymbol name="calendar" size={40} color={colors.muted} />
            <Text className="text-base font-semibold text-foreground mt-4">{emptyMessages[activeTab]?.title}</Text>
            <Text className="text-sm text-muted text-center mt-1">{emptyMessages[activeTab]?.subtitle}</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}
