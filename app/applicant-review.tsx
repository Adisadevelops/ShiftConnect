import { ScrollView, Text, View, Pressable, FlatList } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

type ApplicantStatus = "pending" | "accepted" | "declined";

interface Applicant {
  id: string;
  name: string;
  rating: number;
  shiftsCompleted: number;
  skills: string[];
  distance: number;
  appliedAt: string;
  onTimePercent: number;
  repeatHirePercent: number;
  verificationTier: 1 | 2 | 3;
  status: ApplicantStatus;
  coverNote?: string;
}

const applicants: Applicant[] = [
  { id: "a1", name: "Marcus Johnson", rating: 4.9, shiftsCompleted: 45, skills: ["Server", "Bartender", "Customer Service"], distance: 1.2, appliedAt: "2h ago", onTimePercent: 98, repeatHirePercent: 80, verificationTier: 3, status: "pending", coverNote: "I have 3 years of fine dining experience and am very familiar with the downtown area. I'm available and ready to start!" },
  { id: "a2", name: "Sarah Chen", rating: 4.7, shiftsCompleted: 28, skills: ["Server", "Host"], distance: 2.5, appliedAt: "3h ago", onTimePercent: 95, repeatHirePercent: 72, verificationTier: 2, status: "pending", coverNote: "Experienced server looking for consistent shifts. I pride myself on excellent guest service." },
  { id: "a3", name: "David Williams", rating: 4.5, shiftsCompleted: 12, skills: ["Server", "Food Prep"], distance: 3.1, appliedAt: "5h ago", onTimePercent: 92, repeatHirePercent: 50, verificationTier: 2, status: "pending" },
  { id: "a4", name: "Jasmine Brown", rating: 4.8, shiftsCompleted: 67, skills: ["Server", "Bartender", "Event Staff"], distance: 4.0, appliedAt: "6h ago", onTimePercent: 97, repeatHirePercent: 85, verificationTier: 3, status: "pending", coverNote: "Top-rated worker with extensive hospitality experience. I've worked at several upscale venues." },
];

export default function ApplicantReviewScreen() {
  const router = useRouter();
  const colors = useColors();
  const { shiftId, role } = useLocalSearchParams<{ shiftId: string; role: string }>();
  const [applicantList, setApplicantList] = useState(applicants);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAction = (id: string, action: ApplicantStatus) => {
    setApplicantList((prev) => prev.map((a) => (a.id === id ? { ...a, status: action } : a)));
  };

  const pendingCount = applicantList.filter((a) => a.status === "pending").length;
  const acceptedCount = applicantList.filter((a) => a.status === "accepted").length;

  const renderApplicant = ({ item }: { item: Applicant }) => {
    const isExpanded = expandedId === item.id;
    const tierLabel = item.verificationTier === 3 ? "Gold" : item.verificationTier === 2 ? "Silver" : "Basic";
    const tierColor = item.verificationTier === 3 ? "#FBBF24" : item.verificationTier === 2 ? "#94A3B8" : colors.muted;

    return (
      <View className="mx-5 mb-3 rounded-2xl bg-surface border border-border overflow-hidden">
        <Pressable
          onPress={() => setExpandedId(isExpanded ? null : item.id)}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
        >
          <View className="p-4">
            <View className="flex-row items-center">
              <View className="w-12 h-12 rounded-full bg-primary items-center justify-center mr-3">
                <Text className="text-background font-bold text-lg">{item.name.charAt(0)}</Text>
              </View>
              <View className="flex-1">
                <View className="flex-row items-center gap-2">
                  <Text className="text-sm font-bold text-foreground">{item.name}</Text>
                  {item.verificationTier >= 2 && (
                    <View className="flex-row items-center gap-0.5 px-1.5 py-0.5 rounded-full" style={{ backgroundColor: tierColor + "20" }}>
                      <IconSymbol name="shield.checkmark" size={10} color={tierColor} />
                      <Text className="text-[9px] font-semibold" style={{ color: tierColor }}>{tierLabel}</Text>
                    </View>
                  )}
                </View>
                <View className="flex-row items-center gap-3 mt-0.5">
                  <View className="flex-row items-center gap-0.5">
                    <IconSymbol name="star.fill" size={12} color="#FBBF24" />
                    <Text className="text-xs font-medium text-foreground">{item.rating}</Text>
                  </View>
                  <Text className="text-xs text-muted">{item.shiftsCompleted} shifts</Text>
                  <Text className="text-xs text-muted">{item.distance}mi away</Text>
                </View>
              </View>
              <View className="items-end">
                {item.status === "pending" ? (
                  <Text className="text-xs text-muted">{item.appliedAt}</Text>
                ) : item.status === "accepted" ? (
                  <View className="px-2 py-1 rounded-full bg-success/10">
                    <Text className="text-[10px] font-semibold" style={{ color: colors.success }}>Accepted</Text>
                  </View>
                ) : (
                  <View className="px-2 py-1 rounded-full bg-error/10">
                    <Text className="text-[10px] font-semibold" style={{ color: colors.error }}>Declined</Text>
                  </View>
                )}
              </View>
            </View>

            {/* Skills */}
            <View className="flex-row flex-wrap gap-1 mt-2">
              {item.skills.map((skill) => (
                <View key={skill} className="px-2 py-0.5 rounded-full bg-primary/10">
                  <Text className="text-[10px] font-medium" style={{ color: colors.primary }}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        </Pressable>

        {/* Expanded Details */}
        {isExpanded && (
          <View className="px-4 pb-4 border-t border-border pt-3">
            {/* Stats */}
            <View className="flex-row gap-2 mb-3">
              <View className="flex-1 p-2 rounded-lg bg-background items-center">
                <Text className="text-sm font-bold text-foreground">{item.onTimePercent}%</Text>
                <Text className="text-[9px] text-muted">On-Time</Text>
              </View>
              <View className="flex-1 p-2 rounded-lg bg-background items-center">
                <Text className="text-sm font-bold text-foreground">{item.repeatHirePercent}%</Text>
                <Text className="text-[9px] text-muted">Repeat Hire</Text>
              </View>
              <View className="flex-1 p-2 rounded-lg bg-background items-center">
                <Text className="text-sm font-bold text-foreground">{item.shiftsCompleted}</Text>
                <Text className="text-[9px] text-muted">Total Shifts</Text>
              </View>
            </View>

            {/* Cover Note */}
            {item.coverNote && (
              <View className="p-3 rounded-xl bg-background mb-3">
                <Text className="text-xs font-medium text-muted mb-1">Cover Note</Text>
                <Text className="text-sm text-foreground leading-5">{item.coverNote}</Text>
              </View>
            )}

            {/* Action Buttons */}
            {item.status === "pending" && (
              <View className="flex-row gap-3">
                <Pressable
                  onPress={() => handleAction(item.id, "declined")}
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
                >
                  <View className="py-3 rounded-xl items-center border border-error">
                    <Text className="text-sm font-semibold" style={{ color: colors.error }}>Decline</Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => router.push({ pathname: "/chat", params: { id: "new" } })}
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
                >
                  <View className="py-3 rounded-xl items-center border border-border">
                    <Text className="text-sm font-semibold text-foreground">Message</Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => handleAction(item.id, "accepted")}
                  style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1, flex: 1 }]}
                >
                  <View className="py-3 rounded-xl items-center" style={{ backgroundColor: colors.success }}>
                    <Text className="text-sm font-bold text-background">Accept</Text>
                  </View>
                </Pressable>
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  return (
    <ScreenContainer>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <View className="ml-4 flex-1">
          <Text className="text-lg font-bold text-foreground">Applicants</Text>
          <Text className="text-xs text-muted">{role || "Server"} · {pendingCount} pending, {acceptedCount} accepted</Text>
        </View>
      </View>

      <FlatList
        data={applicantList}
        keyExtractor={(item) => item.id}
        renderItem={renderApplicant}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 24 }}
        ListEmptyComponent={
          <View className="items-center py-12 px-8">
            <IconSymbol name="person.2.fill" size={40} color={colors.muted} />
            <Text className="text-sm text-muted text-center mt-3">No applicants yet. Check back soon!</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}
