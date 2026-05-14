import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

const workerData = {
  name: "Marcus Johnson",
  rating: 4.9,
  shiftsCompleted: 45,
  memberSince: "January 2026",
  city: "Atlanta, GA",
  verificationTier: 3 as const,
  skills: ["Server", "Bartender", "Customer Service", "Event Staff", "Host"],
  onTimePercent: 98,
  repeatHirePercent: 80,
  avgResponseTime: "5 min",
  recentShifts: [
    { employer: "The Grand Hotel", role: "Server", date: "May 10", rating: 5 },
    { employer: "Skyline Rooftop Bar", role: "Bartender", date: "May 8", rating: 5 },
    { employer: "Atlanta Convention Center", role: "Event Staff", date: "May 5", rating: 5 },
  ],
  reviews: [
    { employer: "The Grand Hotel", rating: 5, comment: "Excellent worker! Very professional and attentive.", date: "May 10" },
    { employer: "Skyline Rooftop Bar", rating: 5, comment: "Great bartender. Fast and friendly.", date: "May 8" },
  ],
};

export default function WorkerViewScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();

  const tierLabel = workerData.verificationTier === 3 ? "Gold Verified" : workerData.verificationTier === 2 ? "Silver Verified" : "Basic";
  const tierColor = workerData.verificationTier === 3 ? "#FBBF24" : workerData.verificationTier === 2 ? "#94A3B8" : colors.muted;

  return (
    <ScreenContainer>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground ml-4">Worker Profile</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Profile Header */}
        <View className="items-center mt-4 px-5">
          <View className="w-24 h-24 rounded-full bg-primary items-center justify-center">
            <Text className="text-background font-bold text-3xl">{workerData.name.charAt(0)}</Text>
          </View>
          <Text className="text-xl font-bold text-foreground mt-3">{workerData.name}</Text>
          <View className="flex-row items-center gap-2 mt-1">
            <View className="flex-row items-center gap-0.5">
              <IconSymbol name="star.fill" size={14} color="#FBBF24" />
              <Text className="text-sm font-semibold text-foreground">{workerData.rating}</Text>
            </View>
            <Text className="text-sm text-muted">·</Text>
            <Text className="text-sm text-muted">{workerData.shiftsCompleted} shifts</Text>
          </View>
          <View className="flex-row items-center gap-1 mt-1 px-2.5 py-1 rounded-full" style={{ backgroundColor: tierColor + "20" }}>
            <IconSymbol name="shield.checkmark" size={12} color={tierColor} />
            <Text className="text-xs font-semibold" style={{ color: tierColor }}>{tierLabel}</Text>
          </View>
          <View className="flex-row items-center gap-1 mt-2">
            <IconSymbol name="location.fill" size={14} color={colors.muted} />
            <Text className="text-sm text-muted">{workerData.city}</Text>
            <Text className="text-sm text-muted">· Member since {workerData.memberSince}</Text>
          </View>
        </View>

        {/* Quick Stats */}
        <View className="flex-row mx-5 mt-5 gap-2">
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">{workerData.onTimePercent}%</Text>
            <Text className="text-[10px] text-muted">On-Time</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">{workerData.repeatHirePercent}%</Text>
            <Text className="text-[10px] text-muted">Repeat Hire</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">{workerData.avgResponseTime}</Text>
            <Text className="text-[10px] text-muted">Avg Response</Text>
          </View>
        </View>

        {/* Skills */}
        <View className="mx-5 mt-5">
          <Text className="text-sm font-semibold text-foreground mb-2">Skills</Text>
          <View className="flex-row flex-wrap gap-2">
            {workerData.skills.map((skill) => (
              <View key={skill} className="px-3 py-1.5 rounded-full bg-primary/10">
                <Text className="text-xs font-medium" style={{ color: colors.primary }}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Work History */}
        <View className="mx-5 mt-5">
          <Text className="text-sm font-semibold text-foreground mb-2">Recent Work History</Text>
          <View className="rounded-2xl bg-surface border border-border overflow-hidden">
            {workerData.recentShifts.map((shift, idx) => (
              <View key={idx}>
                <View className="flex-row items-center py-3 px-4">
                  <View className="w-8 h-8 rounded-lg bg-primary/10 items-center justify-center mr-3">
                    <IconSymbol name="briefcase.fill" size={14} color={colors.primary} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-medium text-foreground">{shift.employer}</Text>
                    <Text className="text-xs text-muted">{shift.role} · {shift.date}</Text>
                  </View>
                  <View className="flex-row items-center gap-0.5">
                    <IconSymbol name="star.fill" size={12} color="#FBBF24" />
                    <Text className="text-xs font-semibold text-foreground">{shift.rating}</Text>
                  </View>
                </View>
                {idx < workerData.recentShifts.length - 1 && <View className="h-px bg-border mx-4" />}
              </View>
            ))}
          </View>
        </View>

        {/* Reviews */}
        <View className="mx-5 mt-5">
          <Text className="text-sm font-semibold text-foreground mb-2">Reviews</Text>
          {workerData.reviews.map((review, idx) => (
            <View key={idx} className="p-4 rounded-2xl bg-surface border border-border mb-2">
              <View className="flex-row items-center justify-between mb-1">
                <Text className="text-sm font-medium text-foreground">{review.employer}</Text>
                <View className="flex-row">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <IconSymbol
                      key={star}
                      name={star <= review.rating ? "star.fill" : "star"}
                      size={10}
                      color={star <= review.rating ? "#FBBF24" : colors.border}
                    />
                  ))}
                </View>
              </View>
              <Text className="text-xs text-muted mb-1">{review.date}</Text>
              <Text className="text-sm text-foreground leading-5">{review.comment}</Text>
            </View>
          ))}
        </View>

        {/* Action Buttons */}
        <View className="flex-row mx-5 mt-5 gap-3">
          <Pressable
            onPress={() => router.push({ pathname: "/chat", params: { id: "new" } })}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
          >
            <View className="py-3.5 rounded-xl items-center border border-border">
              <Text className="text-sm font-semibold text-foreground">Message</Text>
            </View>
          </Pressable>
          <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}>
            <View className="py-3.5 rounded-xl items-center border border-border">
              <View className="flex-row items-center gap-1">
                <IconSymbol name="heart.fill" size={16} color={colors.error} />
                <Text className="text-sm font-semibold text-foreground">Favorite</Text>
              </View>
            </View>
          </Pressable>
          <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1, flex: 1 }]}>
            <View className="py-3.5 rounded-xl items-center" style={{ backgroundColor: colors.primary }}>
              <Text className="text-sm font-bold text-background">Invite</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
