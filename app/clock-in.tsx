import { Text, View, Pressable } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function ClockInScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [clockedIn, setClockedIn] = useState(false);

  const handleClockIn = () => {
    setClockedIn(true);
    setTimeout(() => {
      router.replace({ pathname: "/active-shift", params: { id } });
    }, 1500);
  };

  if (clockedIn) {
    return (
      <ScreenContainer edges={["top", "bottom", "left", "right"]}>
        <View className="flex-1 items-center justify-center px-8">
          <View className="w-20 h-20 rounded-full bg-success/10 items-center justify-center mb-4">
            <IconSymbol name="checkmark.circle.fill" size={48} color={colors.success} />
          </View>
          <Text className="text-2xl font-bold text-foreground text-center">Clocked In!</Text>
          <Text className="text-sm text-muted text-center mt-2">Your shift has started. Stay focused!</Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={["top", "bottom", "left", "right"]}>
      <View className="flex-row items-center px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
      </View>

      <View className="flex-1 items-center justify-center px-8">
        <View className="w-24 h-24 rounded-full bg-primary/10 items-center justify-center mb-6">
          <IconSymbol name="clock.fill" size={48} color={colors.primary} />
        </View>
        <Text className="text-2xl font-bold text-foreground text-center">Ready to Start?</Text>
        <Text className="text-sm text-muted text-center mt-2 mb-8">
          Confirm you've arrived at the location and are ready to begin your shift.
        </Text>

        <View className="w-full p-4 rounded-2xl bg-surface border border-border mb-6">
          <View className="flex-row items-center gap-3 mb-3">
            <IconSymbol name="location.fill" size={18} color={colors.primary} />
            <Text className="text-sm font-medium text-foreground">123 Main St, Atlanta, GA</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <IconSymbol name="clock.fill" size={18} color={colors.primary} />
            <Text className="text-sm font-medium text-foreground">Shift: 11:00 AM - 5:00 PM</Text>
          </View>
        </View>

        <Pressable onPress={handleClockIn} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1, width: "100%" }]}>
          <View className="py-4 rounded-xl items-center" style={{ backgroundColor: colors.success }}>
            <Text className="text-base font-bold text-background">Clock In</Text>
          </View>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
