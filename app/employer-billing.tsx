import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

type Period = "week" | "month" | "year";

const invoices = [
  { id: "inv1", period: "May 5 - May 11", amount: 2340, workers: 8, shifts: 12, status: "paid" as const, paidDate: "May 12" },
  { id: "inv2", period: "Apr 28 - May 4", amount: 1890, workers: 6, shifts: 9, status: "paid" as const, paidDate: "May 5" },
  { id: "inv3", period: "Apr 21 - Apr 27", amount: 2100, workers: 7, shifts: 11, status: "paid" as const, paidDate: "Apr 28" },
  { id: "inv4", period: "May 12 - May 18", amount: 980, workers: 3, shifts: 4, status: "pending" as const },
];

const weeklySpending = [
  { day: "Mon", amount: 540 },
  { day: "Tue", amount: 360 },
  { day: "Wed", amount: 0 },
  { day: "Thu", amount: 720 },
  { day: "Fri", amount: 450 },
  { day: "Sat", amount: 270 },
  { day: "Sun", amount: 0 },
];

export default function EmployerBillingScreen() {
  const router = useRouter();
  const colors = useColors();
  const [period, setPeriod] = useState<Period>("week");

  const maxAmount = Math.max(...weeklySpending.map((d) => d.amount), 1);
  const totalThisWeek = weeklySpending.reduce((sum, d) => sum + d.amount, 0);

  return (
    <ScreenContainer>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground ml-4">Payments & Billing</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Summary Card */}
        <View className="mx-5 mt-3 p-5 rounded-2xl bg-primary">
          <Text className="text-sm text-background/70">This Week's Spending</Text>
          <Text className="text-4xl font-bold text-background mt-1">${totalThisWeek.toLocaleString()}</Text>
          <View className="flex-row mt-4 gap-4">
            <View className="flex-1 p-3 rounded-xl bg-background/10">
              <Text className="text-xs text-background/60">Budget</Text>
              <Text className="text-lg font-bold text-background">$5,000</Text>
            </View>
            <View className="flex-1 p-3 rounded-xl bg-background/10">
              <Text className="text-xs text-background/60">Remaining</Text>
              <Text className="text-lg font-bold text-background">${(5000 - totalThisWeek).toLocaleString()}</Text>
            </View>
          </View>
        </View>

        {/* Period Selector */}
        <View className="flex-row mx-5 mt-4 p-1 rounded-xl bg-surface border border-border">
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

        {/* Spending Chart */}
        <View className="mx-5 mt-4 p-4 rounded-2xl bg-surface border border-border">
          <Text className="text-sm font-semibold text-foreground mb-3">Daily Breakdown</Text>
          <View className="flex-row items-end justify-between" style={{ height: 120 }}>
            {weeklySpending.map((item) => (
              <View key={item.day} className="items-center flex-1">
                <Text className="text-[9px] font-medium text-muted mb-1">
                  {item.amount > 0 ? `$${item.amount}` : ""}
                </Text>
                <View
                  className="w-6 rounded-t-md"
                  style={{
                    height: Math.max((item.amount / maxAmount) * 80, 4),
                    backgroundColor: item.amount > 0 ? colors.accent : colors.border,
                  }}
                />
                <Text className="text-[10px] text-muted mt-1">{item.day}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Stats */}
        <View className="flex-row mx-5 mt-4 gap-2">
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">$18</Text>
            <Text className="text-[10px] text-muted">Avg Rate/hr</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">48</Text>
            <Text className="text-[10px] text-muted">Total Shifts</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">156</Text>
            <Text className="text-[10px] text-muted">Workers Hired</Text>
          </View>
        </View>

        {/* Invoices */}
        <View className="mt-5 px-5">
          <Text className="text-lg font-bold text-foreground mb-3">Invoices</Text>
          {invoices.map((invoice) => (
            <View key={invoice.id} className="p-4 rounded-2xl bg-surface border border-border mb-3">
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-sm font-bold text-foreground">{invoice.period}</Text>
                <View className="px-2 py-1 rounded-full" style={{ backgroundColor: invoice.status === "paid" ? colors.success + "15" : colors.warning + "15" }}>
                  <Text className="text-[10px] font-semibold capitalize" style={{ color: invoice.status === "paid" ? colors.success : colors.warning }}>
                    {invoice.status}
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-3">
                  <Text className="text-xs text-muted">{invoice.workers} workers</Text>
                  <Text className="text-xs text-muted">{invoice.shifts} shifts</Text>
                </View>
                <Text className="text-base font-bold text-foreground">${invoice.amount.toLocaleString()}</Text>
              </View>
              {invoice.paidDate && (
                <Text className="text-xs text-muted mt-1">Paid on {invoice.paidDate}</Text>
              )}
            </View>
          ))}
        </View>

        {/* Payment Method */}
        <View className="mx-5 mt-2 p-4 rounded-2xl bg-surface border border-border">
          <Text className="text-sm font-semibold text-foreground mb-3">Payment Method</Text>
          <View className="flex-row items-center">
            <View className="w-10 h-10 rounded-xl bg-primary/10 items-center justify-center mr-3">
              <IconSymbol name="creditcard.fill" size={18} color={colors.primary} />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-foreground">Business Account</Text>
              <Text className="text-xs text-muted">Chase ****7892</Text>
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
