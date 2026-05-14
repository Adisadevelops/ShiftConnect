import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { sampleEarnings, SKILL_OPTIONS } from "@/lib/seed-data";

const workerSkills = [
  { name: "Server", level: "expert" },
  { name: "Bartender", level: "intermediate" },
  { name: "Cashier", level: "expert" },
  { name: "Event Staff", level: "beginner" },
];

const certifications = [
  { name: "Food Handler's Card", issued: "2025-03-15", expiry: "2027-03-15", status: "verified" },
  { name: "TIPS Certification", issued: "2025-06-01", expiry: "2028-06-01", status: "verified" },
];

const workHistory = [
  { employer: "Olive Garden", role: "Server", date: "May 10, 2026", rating: 4.0 },
  { employer: "Hilton Hotel", role: "Bartender", date: "May 5, 2026", rating: 4.5 },
  { employer: "Chase Bank", role: "Bank Teller", date: "Apr 28, 2026", rating: 5.0 },
];

export default function WorkerProfile() {
  const router = useRouter();
  const colors = useColors();

  const getLevelColor = (level: string) => {
    switch (level) {
      case "expert": return colors.success;
      case "intermediate": return colors.primary;
      case "beginner": return colors.warning;
      default: return colors.muted;
    }
  };

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Header with Settings */}
        <View className="flex-row items-center justify-between px-5 pt-4">
          <Text className="text-2xl font-bold text-foreground">Profile</Text>
          <Pressable
            onPress={() => router.push("/settings")}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          >
            <IconSymbol name="gearshape.fill" size={24} color={colors.muted} />
          </Pressable>
        </View>

        {/* Profile Card */}
        <View className="items-center mt-4 px-5">
          <View className="w-24 h-24 rounded-full bg-primary items-center justify-center">
            <Text className="text-3xl font-bold text-background">A</Text>
          </View>
          <Text className="text-xl font-bold text-foreground mt-3">Adisa Lee</Text>
          <Text className="text-sm text-muted">Member since May 2026</Text>
          <View className="flex-row items-center mt-1 gap-2">
            <View className="flex-row items-center gap-1 px-2 py-0.5 rounded-full bg-success/10">
              <IconSymbol name="shield.checkmark" size={12} color={colors.success} />
              <Text className="text-xs font-medium" style={{ color: colors.success }}>ID Verified</Text>
            </View>
            <View className="flex-row items-center gap-1 px-2 py-0.5 rounded-full bg-warning/10">
              <IconSymbol name="star.fill" size={12} color="#FBBF24" />
              <Text className="text-xs font-medium" style={{ color: colors.warning }}>Certified</Text>
            </View>
          </View>
        </View>

        {/* Stats Bar */}
        <View className="flex-row mx-5 mt-5 gap-2">
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">{sampleEarnings.totalShifts}</Text>
            <Text className="text-[10px] text-muted">Completed</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <View className="flex-row items-center gap-0.5">
              <IconSymbol name="star.fill" size={12} color="#FBBF24" />
              <Text className="text-lg font-bold text-foreground">{sampleEarnings.avgRating}</Text>
            </View>
            <Text className="text-[10px] text-muted">Avg Rating</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">{sampleEarnings.onTimePercent}%</Text>
            <Text className="text-[10px] text-muted">On-Time</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">{sampleEarnings.repeatHirePercent}%</Text>
            <Text className="text-[10px] text-muted">Repeat</Text>
          </View>
        </View>

        {/* Skills */}
        <View className="mx-5 mt-5">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-bold text-foreground">Skills</Text>
            <Pressable onPress={() => router.push("/edit-profile")} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
              <Text className="text-sm font-medium" style={{ color: colors.accent }}>Edit</Text>
            </Pressable>
          </View>
          <View className="flex-row flex-wrap gap-2">
            {workerSkills.map((skill) => (
              <View key={skill.name} className="flex-row items-center gap-1.5 px-3 py-2 rounded-xl bg-surface border border-border">
                <Text className="text-sm text-foreground">{skill.name}</Text>
                <View className="px-1.5 py-0.5 rounded" style={{ backgroundColor: getLevelColor(skill.level) + "20" }}>
                  <Text className="text-[10px] font-semibold capitalize" style={{ color: getLevelColor(skill.level) }}>{skill.level}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Certifications */}
        <View className="mx-5 mt-5">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-bold text-foreground">Certifications</Text>
            <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
              <Text className="text-sm font-medium" style={{ color: colors.accent }}>+ Add</Text>
            </Pressable>
          </View>
          {certifications.map((cert) => (
            <View key={cert.name} className="flex-row items-center justify-between p-3 rounded-xl bg-surface border border-border mb-2">
              <View>
                <Text className="text-sm font-medium text-foreground">{cert.name}</Text>
                <Text className="text-xs text-muted mt-0.5">Expires: {cert.expiry}</Text>
              </View>
              <View className="flex-row items-center gap-1 px-2 py-0.5 rounded-full bg-success/10">
                <IconSymbol name="checkmark.circle.fill" size={12} color={colors.success} />
                <Text className="text-xs font-medium" style={{ color: colors.success }}>Verified</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Work History */}
        <View className="mx-5 mt-5">
          <Text className="text-lg font-bold text-foreground mb-3">Work History</Text>
          {workHistory.map((item, idx) => (
            <View key={idx} className="flex-row items-center p-3 rounded-xl bg-surface border border-border mb-2">
              <View className="w-10 h-10 rounded-full bg-primary/10 items-center justify-center mr-3">
                <IconSymbol name="briefcase.fill" size={18} color={colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-medium text-foreground">{item.role}</Text>
                <Text className="text-xs text-muted">{item.employer} · {item.date}</Text>
              </View>
              <View className="flex-row items-center gap-0.5">
                <IconSymbol name="star.fill" size={12} color="#FBBF24" />
                <Text className="text-xs font-medium text-foreground">{item.rating}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View className="mx-5 mt-5 gap-2">
          <Pressable
            onPress={() => router.push("/earnings")}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          >
            <View className="flex-row items-center p-4 rounded-xl bg-surface border border-border">
              <View className="w-10 h-10 rounded-xl bg-success/10 items-center justify-center mr-3">
                <IconSymbol name="dollarsign.circle.fill" size={20} color={colors.success} />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-foreground">Earnings & Payments</Text>
                <Text className="text-xs text-muted">View earnings, payment history, and cashout</Text>
              </View>
              <IconSymbol name="chevron.right" size={16} color={colors.muted} />
            </View>
          </Pressable>
          <Pressable
            onPress={() => router.push("/ratings")}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          >
            <View className="flex-row items-center p-4 rounded-xl bg-surface border border-border">
              <View className="w-10 h-10 rounded-xl bg-warning/10 items-center justify-center mr-3">
                <IconSymbol name="star.fill" size={20} color="#FBBF24" />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-foreground">Ratings & Reviews</Text>
                <Text className="text-xs text-muted">View your ratings and employer reviews</Text>
              </View>
              <IconSymbol name="chevron.right" size={16} color={colors.muted} />
            </View>
          </Pressable>
        </View>

        {/* Edit Profile Button */}
        <View className="mx-5 mt-4">
          <Pressable
            onPress={() => router.push("/edit-profile")}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          >
            <View className="bg-primary py-3.5 rounded-xl items-center">
              <Text className="text-base font-semibold text-background">Edit Profile</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
