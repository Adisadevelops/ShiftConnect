import { ScrollView, Text, View, Pressable, Switch, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { useState, useCallback } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { sampleShifts, sampleMyShifts, sampleEarnings } from "@/lib/seed-data";

export default function WorkerDashboard() {
  const router = useRouter();
  const colors = useColors();
  const [availableNow, setAvailableNow] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const upcomingShifts = sampleMyShifts.filter((s) => s.status === "accepted");
  const recommendedShifts = sampleShifts.slice(0, 4);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 24 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-4 pb-2">
          <View className="flex-row items-center gap-3">
            <View className="w-11 h-11 rounded-full bg-primary items-center justify-center">
              <Text className="text-background font-bold text-lg">A</Text>
            </View>
            <View>
              <Text className="text-sm text-muted">Good morning,</Text>
              <Text className="text-lg font-bold text-foreground">Adisa</Text>
            </View>
          </View>
          <Pressable
            onPress={() => router.push("/notifications")}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          >
            <View>
              <IconSymbol name="bell.fill" size={24} color={colors.foreground} />
              <View className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-error items-center justify-center">
                <Text className="text-background text-[10px] font-bold">2</Text>
              </View>
            </View>
          </Pressable>
        </View>

        {/* Available Now Toggle */}
        <View className="mx-5 mt-3 p-4 rounded-2xl border border-border bg-surface">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View
                className="w-10 h-10 rounded-full items-center justify-center"
                style={{ backgroundColor: availableNow ? colors.success : colors.muted }}
              >
                <IconSymbol name="bolt.fill" size={20} color="#FFFFFF" />
              </View>
              <View>
                <Text className="text-base font-semibold text-foreground">Available Now</Text>
                <Text className="text-xs text-muted">
                  {availableNow ? "Employers can see you're ready" : "Toggle on to get instant offers"}
                </Text>
              </View>
            </View>
            <Switch
              value={availableNow}
              onValueChange={setAvailableNow}
              trackColor={{ false: colors.border, true: colors.success }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* Earnings Card */}
        <Pressable
          onPress={() => router.push("/profile")}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
        >
          <View className="mx-5 mt-4 p-4 rounded-2xl bg-primary">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-sm font-medium text-background/80">Today's Earnings</Text>
              <IconSymbol name="chevron.right" size={18} color="rgba(255,255,255,0.6)" />
            </View>
            <Text className="text-3xl font-bold text-background">${sampleEarnings.today.toFixed(2)}</Text>
            <View className="flex-row mt-3 gap-6">
              <View>
                <Text className="text-xs text-background/60">This Week</Text>
                <Text className="text-sm font-semibold text-background">${sampleEarnings.thisWeek.toFixed(2)}</Text>
              </View>
              <View>
                <Text className="text-xs text-background/60">Pending</Text>
                <Text className="text-sm font-semibold text-background">${sampleEarnings.pending.toFixed(2)}</Text>
              </View>
            </View>
          </View>
        </Pressable>

        {/* Upcoming Shifts */}
        <View className="mt-5 px-5">
          <Text className="text-lg font-bold text-foreground mb-3">Upcoming Shifts</Text>
          {upcomingShifts.length === 0 ? (
            <View className="p-6 rounded-2xl bg-surface border border-border items-center">
              <IconSymbol name="calendar" size={32} color={colors.muted} />
              <Text className="text-sm text-muted mt-2 text-center">No upcoming shifts. Browse available shifts!</Text>
              <Pressable
                onPress={() => router.push("/browse")}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, marginTop: 12 }]}
              >
                <View className="bg-accent px-5 py-2.5 rounded-full">
                  <Text className="text-background font-semibold text-sm">Browse Shifts</Text>
                </View>
              </Pressable>
            </View>
          ) : (
            upcomingShifts.map((shift) => (
              <Pressable
                key={shift.id}
                onPress={() => router.push({ pathname: "/shift-detail", params: { id: shift.id } })}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, marginBottom: 12 }]}
              >
                <View className="p-4 rounded-2xl bg-surface border border-border">
                  <View className="flex-row items-start justify-between">
                    <View className="flex-1">
                      <Text className="text-base font-bold text-foreground">{shift.role}</Text>
                      <Text className="text-sm text-muted mt-0.5">{shift.employerName}</Text>
                    </View>
                    <View className="bg-primary/10 px-3 py-1 rounded-full">
                      <Text className="text-xs font-semibold" style={{ color: colors.primary }}>Starts in 2h</Text>
                    </View>
                  </View>
                  <View className="flex-row items-center mt-3 gap-4">
                    <View className="flex-row items-center gap-1">
                      <IconSymbol name="clock.fill" size={14} color={colors.muted} />
                      <Text className="text-xs text-muted">{shift.startTime} - {shift.endTime}</Text>
                    </View>
                    <View className="flex-row items-center gap-1">
                      <IconSymbol name="dollarsign.circle.fill" size={14} color={colors.success} />
                      <Text className="text-xs font-semibold" style={{ color: colors.success }}>${shift.payRate}/hr</Text>
                    </View>
                  </View>
                  <View className="flex-row items-center mt-2 gap-1">
                    <IconSymbol name="location.fill" size={14} color={colors.muted} />
                    <Text className="text-xs text-muted">{shift.address}</Text>
                  </View>
                </View>
              </Pressable>
            ))
          )}
        </View>

        {/* Recommended Shifts */}
        <View className="mt-4 px-5">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-bold text-foreground">Recommended for You</Text>
            <Pressable onPress={() => router.push("/browse")} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
              <Text className="text-sm font-medium" style={{ color: colors.accent }}>See All</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
            {recommendedShifts.map((shift) => (
              <Pressable
                key={shift.id}
                onPress={() => router.push({ pathname: "/shift-detail", params: { id: shift.id } })}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, width: 220 }]}
              >
                <View className="p-4 rounded-2xl bg-surface border border-border" style={{ width: 220 }}>
                  <Text className="text-sm font-bold text-foreground" numberOfLines={1}>{shift.role}</Text>
                  <Text className="text-xs text-muted mt-0.5" numberOfLines={1}>{shift.employerName}</Text>
                  <View className="flex-row items-center mt-2 gap-1">
                    <IconSymbol name="dollarsign.circle.fill" size={14} color={colors.success} />
                    <Text className="text-sm font-bold" style={{ color: colors.success }}>${shift.payRate}/hr</Text>
                  </View>
                  <View className="flex-row items-center mt-1 gap-1">
                    <IconSymbol name="clock.fill" size={12} color={colors.muted} />
                    <Text className="text-xs text-muted">{shift.date} · {shift.duration}h</Text>
                  </View>
                  <View className="flex-row items-center mt-1 gap-1">
                    <IconSymbol name="location.fill" size={12} color={colors.muted} />
                    <Text className="text-xs text-muted" numberOfLines={1}>{shift.location} · {shift.distance}mi</Text>
                  </View>
                  <View className="flex-row mt-2 gap-1">
                    {shift.isUrgent && (
                      <View className="px-2 py-0.5 rounded-full bg-error/10">
                        <Text className="text-[10px] font-semibold" style={{ color: colors.error }}>Urgent</Text>
                      </View>
                    )}
                    {shift.isInstantAccept && (
                      <View className="px-2 py-0.5 rounded-full bg-success/10">
                        <Text className="text-[10px] font-semibold" style={{ color: colors.success }}>Instant</Text>
                      </View>
                    )}
                    {shift.hasBonus && (
                      <View className="px-2 py-0.5 rounded-full bg-warning/10">
                        <Text className="text-[10px] font-semibold" style={{ color: colors.warning }}>Bonus</Text>
                      </View>
                    )}
                  </View>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Quick Stats */}
        <View className="mt-5 px-5 mb-4">
          <Text className="text-lg font-bold text-foreground mb-3">Your Stats</Text>
          <View className="flex-row gap-3">
            <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
              <Text className="text-xl font-bold text-foreground">{sampleEarnings.totalShifts}</Text>
              <Text className="text-[10px] text-muted mt-0.5">Shifts Done</Text>
            </View>
            <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
              <View className="flex-row items-center gap-1">
                <IconSymbol name="star.fill" size={14} color="#FBBF24" />
                <Text className="text-xl font-bold text-foreground">{sampleEarnings.avgRating}</Text>
              </View>
              <Text className="text-[10px] text-muted mt-0.5">Avg Rating</Text>
            </View>
            <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
              <Text className="text-xl font-bold text-foreground">{sampleEarnings.onTimePercent}%</Text>
              <Text className="text-[10px] text-muted mt-0.5">On-Time</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
