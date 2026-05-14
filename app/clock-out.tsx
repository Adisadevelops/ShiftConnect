import { Text, View, Pressable, TextInput } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function ClockOutScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id, elapsed } = useLocalSearchParams<{ id: string; elapsed: string }>();
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");

  const totalSeconds = parseInt(elapsed || "0", 10);
  const hours = (totalSeconds / 3600).toFixed(2);
  const earnings = (totalSeconds / 3600 * 18).toFixed(2);

  const handleDone = () => {
    router.replace("/(tabs)");
  };

  return (
    <ScreenContainer edges={["top", "bottom", "left", "right"]}>
      <View className="flex-1 items-center justify-center px-8">
        <View className="w-20 h-20 rounded-full bg-success/10 items-center justify-center mb-4">
          <IconSymbol name="checkmark.circle.fill" size={48} color={colors.success} />
        </View>
        <Text className="text-2xl font-bold text-foreground text-center">Shift Complete!</Text>
        <Text className="text-sm text-muted text-center mt-2">Great work! Here's your summary.</Text>

        <View className="w-full mt-6 p-4 rounded-2xl bg-surface border border-border">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-sm text-muted">Hours Worked</Text>
            <Text className="text-sm font-bold text-foreground">{hours} hrs</Text>
          </View>
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-sm text-muted">Earnings</Text>
            <Text className="text-sm font-bold" style={{ color: colors.success }}>${earnings}</Text>
          </View>
          <View className="h-px bg-border my-1" />
          <View className="flex-row items-center justify-between mt-2">
            <Text className="text-sm text-muted">Status</Text>
            <View className="flex-row items-center gap-1">
              <IconSymbol name="checkmark.circle.fill" size={14} color={colors.success} />
              <Text className="text-sm font-medium" style={{ color: colors.success }}>Pending Payment</Text>
            </View>
          </View>
        </View>

        {/* Rating */}
        <View className="w-full mt-5">
          <Text className="text-sm font-medium text-foreground mb-2">Rate this employer:</Text>
          <View className="flex-row gap-2 justify-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <Pressable key={star} onPress={() => setRating(star)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                <IconSymbol
                  name={star <= rating ? "star.fill" : "star"}
                  size={32}
                  color={star <= rating ? "#FBBF24" : colors.border}
                />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Feedback */}
        <View className="w-full mt-4">
          <TextInput
            className="bg-surface border border-border rounded-xl p-3 text-sm text-foreground"
            placeholder="Optional feedback..."
            placeholderTextColor={colors.muted}
            value={feedback}
            onChangeText={setFeedback}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
            style={{ minHeight: 60 }}
          />
        </View>

        <Pressable onPress={handleDone} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1, width: "100%", marginTop: 24 }]}>
          <View className="py-4 rounded-xl items-center" style={{ backgroundColor: colors.primary }}>
            <Text className="text-base font-bold text-background">Done</Text>
          </View>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
