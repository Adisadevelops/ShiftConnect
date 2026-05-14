import { Text, View, Pressable } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useEffect, useRef } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function ActiveShiftScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleClockOut = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    router.replace({ pathname: "/clock-out", params: { id, elapsed: elapsed.toString() } });
  };

  return (
    <ScreenContainer edges={["top", "bottom", "left", "right"]}>
      <View className="flex-1 items-center justify-center px-8">
        <View className="w-20 h-20 rounded-full bg-success/10 items-center justify-center mb-4">
          <IconSymbol name="play.fill" size={36} color={colors.success} />
        </View>
        <Text className="text-sm text-muted mb-1">Shift in Progress</Text>
        <Text className="text-5xl font-bold text-foreground">{formatTime(elapsed)}</Text>

        <View className="w-full mt-8 p-4 rounded-2xl bg-surface border border-border">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-sm text-muted">Role</Text>
            <Text className="text-sm font-semibold text-foreground">Server</Text>
          </View>
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-sm text-muted">Employer</Text>
            <Text className="text-sm font-semibold text-foreground">The Grand Hotel</Text>
          </View>
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-sm text-muted">Pay Rate</Text>
            <Text className="text-sm font-bold" style={{ color: colors.success }}>$18/hr</Text>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-sm text-muted">Earning so far</Text>
            <Text className="text-sm font-bold" style={{ color: colors.success }}>
              ${((elapsed / 3600) * 18).toFixed(2)}
            </Text>
          </View>
        </View>

        <View className="flex-row w-full mt-8 gap-3">
          <Pressable
            onPress={() => router.push({ pathname: "/chat", params: { id: "c1" } })}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
          >
            <View className="py-3 rounded-xl items-center border border-border">
              <IconSymbol name="bubble.left.fill" size={20} color={colors.primary} />
              <Text className="text-xs font-medium text-foreground mt-1">Message</Text>
            </View>
          </Pressable>
          <Pressable
            onPress={handleClockOut}
            style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1, flex: 2 }]}
          >
            <View className="py-3 rounded-xl items-center" style={{ backgroundColor: colors.error }}>
              <Text className="text-base font-bold text-background">Clock Out</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </ScreenContainer>
  );
}
