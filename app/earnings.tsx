import { ScrollView, Text, View, Pressable, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { sampleEarnings } from "@/lib/seed-data";

type Period = "week" | "month" | "year";

const paymentHistory = [
  { id: "p1", employer: "Olive Garden", role: "Server", date: "May 10", hours: 6, amount: 96, status: "paid" as const },
  { id: "p2", employer: "Skyline Rooftop Bar", role: "Bartender", date: "May 8", hours: 5, amount: 100, status: "paid" as const },
  { id: "p3", employer: "QuickBite Express", role: "Cashier", date: "May 6", hours: 4, amount: 60, status: "paid" as const },
  { id: "p4", employer: "Atlanta Convention Center", role: "Event Staff", date: "May 5", hours: 8, amount: 176, status: "paid" as const },
  { id: "p5", employer: "Skyline Rooftop Bar", role: "Bartender", date: "May 12", hours: 5, amount: 100, status: "pending" as const },
];

const weeklyData = [
  { day: "Mon", amount: 96 },
  { day: "Tue", amount: 0 },
  { day: "Wed", amount: 60 },
  { day: "Thu", amount: 176 },
  { day: "Fri", amount: 100 },
  { day: "Sat", amount: 0 },
  { day: "Sun", amount: 0 },
];

export default function EarningsScreen() {
  const router = useRouter();
  const colors = useColors();
  const [period, setPeriod] = useState<Period>("week");

  const maxAmount = Math.max(...weeklyData.map((d) => d.amount), 1);

  return (
    <ScreenContainer>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground ml-4">Earnings & Payments</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Total Earnings Card */}
        <View className="mx-5 mt-3 p-5 rounded-2xl bg-primary">
          <Text className="text-sm text-background/70">Total Earnings</Text>
          <Text className="text-4xl font-bold text-background mt-1">${sampleEarnings.thisMonth.toFixed(2)}</Text>
          <Text className="text-xs text-background/60 mt-1">This month</Text>

          <View className="flex-row mt-4 gap-4">
            <View className="flex-1 p-3 rounded-xl bg-background/10">
              <Text className="text-xs text-background/60">This Week</Text>
              <Text className="text-lg font-bold text-background">${sampleEarnings.thisWeek.toFixed(2)}</Text>
            </View>
            <View className="flex-1 p-3 rounded-xl bg-background/10">
              <Text className="text-xs text-background/60">Pending</Text>
              <Text className="text-lg font-bold text-background">${sampleEarnings.pending.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Cashout Button */}
        <View className="mx-5 mt-3">
          <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
            <View className="py-3.5 rounded-xl items-center border-2" style={{ borderColor: colors.success }}>
              <View className="flex-row items-center gap-2">
                <IconSymbol name="dollarsign.circle.fill" size={20} color={colors.success} />
                <Text className="text-sm font-bold" style={{ color: colors.success }}>Instant Cashout — ${sampleEarnings.pending.toFixed(2)} Available</Text>
              </View>
            </View>
          </Pressable>
        </View>

        {/* Period Selector */}
        <View className="flex-row mx-5 mt-5 p-1 rounded-xl bg-surface border border-border">
          {(["week", "month", "year"] as Period[]).map((p) => (
            <Pressable key={p} onPress={() => setPeriod(p)} style={({ pressed }) => [{ flex: 1, opacity: pressed ? 0.7 : 1 }]}>
              <View className="py-2 rounded-lg items-center" style={period === p ? { backgroundColor: colors.primary } : undefined}>
                <Text className="text-xs font-semibold capitalize" style={{ color: period === p ? "#FFFFFF" : colors.muted }}>
                  {p === "week" ? "This Week" : p === "month" ? "This Month" : "This Year"}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Bar Chart */}
        <View className="mx-5 mt-4 p-4 rounded-2xl bg-surface border border-border">
          <Text className="text-sm font-semibold text-foreground mb-3">Weekly Breakdown</Text>
          <View className="flex-row items-end justify-between" style={{ height: 120 }}>
            {weeklyData.map((item) => (
              <View key={item.day} className="items-center flex-1">
                <Text className="text-[9px] font-medium text-muted mb-1">
                  {item.amount > 0 ? `$${item.amount}` : ""}
                </Text>
                <View
                  className="w-6 rounded-t-md"
                  style={{
                    height: Math.max((item.amount / maxAmount) * 80, 4),
                    backgroundColor: item.amount > 0 ? colors.primary : colors.border,
                  }}
                />
                <Text className="text-[10px] text-muted mt-1">{item.day}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Stats Row */}
        <View className="flex-row mx-5 mt-4 gap-2">
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">{sampleEarnings.totalShifts}</Text>
            <Text className="text-[10px] text-muted">Shifts</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">${(sampleEarnings.thisMonth / Math.max(sampleEarnings.totalShifts, 1)).toFixed(0)}</Text>
            <Text className="text-[10px] text-muted">Avg/Shift</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">{sampleEarnings.onTimePercent}%</Text>
            <Text className="text-[10px] text-muted">On-Time</Text>
          </View>
        </View>

        {/* Payment History */}
        <View className="mt-5 px-5">
          <Text className="text-lg font-bold text-foreground mb-3">Payment History</Text>
          {paymentHistory.map((payment) => (
            <View key={payment.id} className="flex-row items-center py-3 border-b border-border">
              <View className="w-10 h-10 rounded-xl items-center justify-center mr-3" style={{ backgroundColor: colors.primary + "15" }}>
                <IconSymbol name="briefcase.fill" size={18} color={colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-foreground">{payment.employer}</Text>
                <Text className="text-xs text-muted">{payment.role} · {payment.date} · {payment.hours}h</Text>
              </View>
              <View className="items-end">
                <Text className="text-sm font-bold" style={{ color: colors.success }}>+${payment.amount.toFixed(2)}</Text>
                <Text className="text-[10px] capitalize" style={{ color: payment.status === "paid" ? colors.success : colors.warning }}>
                  {payment.status}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Payment Methods */}
        <View className="mx-5 mt-5 p-4 rounded-2xl bg-surface border border-border">
          <Text className="text-sm font-semibold text-foreground mb-3">Payment Method</Text>
          <View className="flex-row items-center">
            <View className="w-10 h-10 rounded-xl bg-primary/10 items-center justify-center mr-3">
              <IconSymbol name="creditcard.fill" size={18} color={colors.primary} />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-foreground">Direct Deposit</Text>
              <Text className="text-xs text-muted">Bank of America ****4521</Text>
            </View>
            <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
              <Text className="text-xs font-semibold" style={{ color: colors.accent }}>Change</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
