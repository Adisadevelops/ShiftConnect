import { ScrollView, Text, View, Pressable, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { useState, useCallback } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

const todayShifts = [
  { id: "es1", role: "Server", time: "11 AM - 5 PM", workers: "2/3 filled", status: "needs_workers" },
  { id: "es2", role: "Cashier", time: "2 PM - 6 PM", workers: "0/2 filled", status: "needs_workers" },
  { id: "es3", role: "Line Cook", time: "10 AM - 6 PM", workers: "1/1 filled", status: "filled" },
];

const alerts = [
  { id: "a1", type: "warning", message: "Server shift on May 12 still needs 1 more worker" },
  { id: "a2", type: "info", message: "3 new applicants for Event Staff position" },
];

export default function EmployerDashboard() {
  const router = useRouter();
  const colors = useColors();
  const [refreshing, setRefreshing] = useState(false);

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
          <View>
            <Text className="text-sm text-muted">Welcome back,</Text>
            <Text className="text-lg font-bold text-foreground">The Grand Hotel</Text>
          </View>
          <Pressable
            onPress={() => router.push("/notifications")}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          >
            <View>
              <IconSymbol name="bell.fill" size={24} color={colors.foreground} />
              <View className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-error items-center justify-center">
                <Text className="text-background text-[10px] font-bold">3</Text>
              </View>
            </View>
          </Pressable>
        </View>

        {/* Metrics Row */}
        <View className="flex-row mx-5 mt-3 gap-2">
          <View className="flex-1 p-3 rounded-xl bg-primary/10 items-center">
            <Text className="text-2xl font-bold" style={{ color: colors.primary }}>5</Text>
            <Text className="text-[10px] text-muted mt-0.5">Active Postings</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-success/10 items-center">
            <Text className="text-2xl font-bold" style={{ color: colors.success }}>78%</Text>
            <Text className="text-[10px] text-muted mt-0.5">Fill Rate</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-accent/10 items-center">
            <Text className="text-2xl font-bold" style={{ color: colors.accent }}>12</Text>
            <Text className="text-[10px] text-muted mt-0.5">Applicants</Text>
          </View>
        </View>

        {/* Spending Card */}
        <View className="mx-5 mt-4 p-4 rounded-2xl bg-primary">
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-sm font-medium text-background/80">This Week's Spending</Text>
            <IconSymbol name="chevron.right" size={16} color="rgba(255,255,255,0.6)" />
          </View>
          <Text className="text-3xl font-bold text-background">$2,340</Text>
          <View className="flex-row mt-2 gap-6">
            <View>
              <Text className="text-xs text-background/60">Budget</Text>
              <Text className="text-sm font-semibold text-background">$5,000</Text>
            </View>
            <View>
              <Text className="text-xs text-background/60">Remaining</Text>
              <Text className="text-sm font-semibold text-background">$2,660</Text>
            </View>
          </View>
        </View>

        {/* Post a Shift CTA */}
        <View className="mx-5 mt-4">
          <Pressable
            onPress={() => router.push("/(employer-tabs)/post-shift")}
            style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
          >
            <View className="py-4 rounded-xl items-center flex-row justify-center gap-2" style={{ backgroundColor: colors.accent }}>
              <IconSymbol name="plus.circle.fill" size={22} color="#FFFFFF" />
              <Text className="text-base font-bold text-background">Post a Shift</Text>
            </View>
          </Pressable>
        </View>

        {/* Alerts */}
        {alerts.length > 0 && (
          <View className="mx-5 mt-5">
            <Text className="text-lg font-bold text-foreground mb-3">Alerts</Text>
            {alerts.map((alert) => (
              <View
                key={alert.id}
                className="flex-row items-center p-3 rounded-xl mb-2 gap-3"
                style={{ backgroundColor: alert.type === "warning" ? colors.warning + "10" : colors.primary + "10" }}
              >
                <IconSymbol
                  name={alert.type === "warning" ? "exclamationmark.triangle.fill" : "info.circle.fill"}
                  size={18}
                  color={alert.type === "warning" ? colors.warning : colors.primary}
                />
                <Text className="flex-1 text-sm text-foreground">{alert.message}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Today's Shifts */}
        <View className="mx-5 mt-5">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-bold text-foreground">Today's Shifts</Text>
            <Pressable
              onPress={() => router.push("/(employer-tabs)/manage")}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            >
              <Text className="text-sm font-medium" style={{ color: colors.accent }}>View All</Text>
            </Pressable>
          </View>
          {todayShifts.map((shift) => (
            <View key={shift.id} className="flex-row items-center p-3 rounded-xl bg-surface border border-border mb-2">
              <View className="w-10 h-10 rounded-xl items-center justify-center mr-3" style={{ backgroundColor: shift.status === "filled" ? colors.success + "15" : colors.warning + "15" }}>
                <IconSymbol name="briefcase.fill" size={18} color={shift.status === "filled" ? colors.success : colors.warning} />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-bold text-foreground">{shift.role}</Text>
                <Text className="text-xs text-muted">{shift.time}</Text>
              </View>
              <View className="px-2 py-1 rounded-full" style={{ backgroundColor: shift.status === "filled" ? colors.success + "15" : colors.warning + "15" }}>
                <Text className="text-[10px] font-semibold" style={{ color: shift.status === "filled" ? colors.success : colors.warning }}>
                  {shift.workers}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
