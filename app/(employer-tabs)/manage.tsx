import { FlatList, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState, useCallback } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

const TABS = ["Active", "Drafts", "Templates", "Past"];

interface Posting {
  id: string;
  role: string;
  date: string;
  time: string;
  payRate: number;
  workersNeeded: number;
  workersFilled: number;
  applicants: number;
  status: "active" | "draft" | "template" | "past";
}

const postings: Posting[] = [
  { id: "p1", role: "Server", date: "May 12", time: "11 AM - 5 PM", payRate: 18, workersNeeded: 3, workersFilled: 2, applicants: 5, status: "active" },
  { id: "p2", role: "Cashier", date: "May 12", time: "2 PM - 6 PM", payRate: 15, workersNeeded: 2, workersFilled: 0, applicants: 3, status: "active" },
  { id: "p3", role: "Event Staff", date: "May 13", time: "8 AM - 4 PM", payRate: 22, workersNeeded: 10, workersFilled: 6, applicants: 12, status: "active" },
  { id: "p4", role: "Line Cook", date: "May 14", time: "10 AM - 6 PM", payRate: 20, workersNeeded: 1, workersFilled: 1, applicants: 4, status: "active" },
  { id: "p5", role: "Bartender", date: "TBD", time: "TBD", payRate: 20, workersNeeded: 2, workersFilled: 0, applicants: 0, status: "draft" },
  { id: "p6", role: "Server", date: "May 5", time: "11 AM - 5 PM", payRate: 18, workersNeeded: 3, workersFilled: 3, applicants: 8, status: "past" },
];

export default function ManagePostings() {
  const router = useRouter();
  const colors = useColors();
  const [activeTab, setActiveTab] = useState("Active");

  const filteredPostings = postings.filter((p) => {
    if (activeTab === "Active") return p.status === "active";
    if (activeTab === "Drafts") return p.status === "draft";
    if (activeTab === "Templates") return p.status === "template";
    if (activeTab === "Past") return p.status === "past";
    return false;
  });

  const renderPosting = useCallback(
    ({ item }: { item: Posting }) => {
      const fillPercent = item.workersNeeded > 0 ? (item.workersFilled / item.workersNeeded) * 100 : 0;
      return (
        <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, marginHorizontal: 20, marginBottom: 12 }]}>
          <View className="p-4 rounded-2xl bg-surface border border-border">
            <View className="flex-row items-start justify-between">
              <View className="flex-1">
                <Text className="text-base font-bold text-foreground">{item.role}</Text>
                <Text className="text-xs text-muted mt-0.5">{item.date} · {item.time}</Text>
              </View>
              <Text className="text-sm font-bold" style={{ color: colors.success }}>${item.payRate}/hr</Text>
            </View>

            {item.status === "active" && (
              <>
                {/* Fill Progress */}
                <View className="mt-3">
                  <View className="flex-row items-center justify-between mb-1">
                    <Text className="text-xs text-muted">{item.workersFilled}/{item.workersNeeded} filled</Text>
                    <Text className="text-xs font-medium" style={{ color: fillPercent === 100 ? colors.success : colors.warning }}>
                      {fillPercent.toFixed(0)}%
                    </Text>
                  </View>
                  <View className="h-1.5 rounded-full bg-border overflow-hidden">
                    <View
                      className="h-full rounded-full"
                      style={{ width: `${fillPercent}%`, backgroundColor: fillPercent === 100 ? colors.success : colors.primary }}
                    />
                  </View>
                </View>

                {/* Actions Row */}
                <View className="flex-row mt-3 gap-2">
                  <Pressable onPress={() => router.push({ pathname: "/applicant-review", params: { shiftId: item.id, role: item.role } })} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}>
                    <View className="flex-row items-center justify-center py-2 rounded-lg bg-primary/10 gap-1">
                      <IconSymbol name="person.2.fill" size={14} color={colors.primary} />
                      <Text className="text-xs font-semibold" style={{ color: colors.primary }}>{item.applicants} Applicants</Text>
                    </View>
                  </Pressable>
                  <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                    <View className="px-3 py-2 rounded-lg border border-border">
                      <IconSymbol name="pencil" size={14} color={colors.foreground} />
                    </View>
                  </Pressable>
                  <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                    <View className="px-3 py-2 rounded-lg border border-border">
                      <IconSymbol name="ellipsis" size={14} color={colors.foreground} />
                    </View>
                  </Pressable>
                </View>
              </>
            )}

            {item.status === "draft" && (
              <View className="flex-row mt-3 gap-2">
                <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}>
                  <View className="py-2 rounded-lg items-center" style={{ backgroundColor: colors.primary }}>
                    <Text className="text-xs font-semibold text-background">Continue Editing</Text>
                  </View>
                </Pressable>
                <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                  <View className="px-3 py-2 rounded-lg border border-border">
                    <IconSymbol name="trash.fill" size={14} color={colors.error} />
                  </View>
                </Pressable>
              </View>
            )}

            {item.status === "past" && (
              <View className="flex-row mt-3 gap-2">
                <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}>
                  <View className="py-2 rounded-lg items-center border border-border">
                    <Text className="text-xs font-semibold text-foreground">Duplicate</Text>
                  </View>
                </Pressable>
                <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}>
                  <View className="py-2 rounded-lg items-center border border-border">
                    <Text className="text-xs font-semibold text-foreground">View Details</Text>
                  </View>
                </Pressable>
              </View>
            )}
          </View>
        </Pressable>
      );
    },
    [colors]
  );

  return (
    <ScreenContainer>
      <View className="px-5 pt-4 pb-2">
        <Text className="text-2xl font-bold text-foreground">Manage Postings</Text>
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
                <Text className="text-sm font-medium" style={{ color: activeTab === item ? "#FFFFFF" : colors.foreground }}>
                  {item}
                </Text>
              </View>
            </Pressable>
          )}
        />
      </View>

      <FlatList
        data={filteredPostings}
        keyExtractor={(item) => item.id}
        renderItem={renderPosting}
        ListEmptyComponent={
          <View className="items-center justify-center py-16 px-8">
            <IconSymbol name="list.bullet" size={40} color={colors.muted} />
            <Text className="text-base font-semibold text-foreground mt-4">No {activeTab.toLowerCase()} postings</Text>
            <Text className="text-sm text-muted text-center mt-1">
              {activeTab === "Active" ? "Post a shift to get started!" : `Your ${activeTab.toLowerCase()} will appear here.`}
            </Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}
