import { ScrollView, Text, View, Pressable, TextInput } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { sampleShifts } from "@/lib/seed-data";

export default function ApplyScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [coverNote, setCoverNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const shift = sampleShifts.find((s) => s.id === id) || sampleShifts[0];

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => router.back(), 2000);
  };

  if (submitted) {
    return (
      <ScreenContainer edges={["top", "bottom", "left", "right"]}>
        <View className="flex-1 items-center justify-center px-8">
          <View className="w-20 h-20 rounded-full bg-success/10 items-center justify-center mb-4">
            <IconSymbol name="checkmark.circle.fill" size={48} color={colors.success} />
          </View>
          <Text className="text-2xl font-bold text-foreground text-center">Application Sent!</Text>
          <Text className="text-sm text-muted text-center mt-2">
            Your application for {shift.role} at {shift.employerName} has been submitted. You'll be notified when the employer responds.
          </Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <View className="flex-row items-center justify-between px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground">Apply to Shift</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View className="mx-5 mt-4 p-4 rounded-2xl bg-surface border border-border">
          <Text className="text-base font-bold text-foreground">{shift.role}</Text>
          <Text className="text-sm text-muted mt-0.5">{shift.employerName}</Text>
          <View className="flex-row items-center mt-2 gap-4">
            <View className="flex-row items-center gap-1">
              <IconSymbol name="calendar" size={13} color={colors.muted} />
              <Text className="text-xs text-muted">{shift.date}</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <IconSymbol name="clock.fill" size={13} color={colors.muted} />
              <Text className="text-xs text-muted">{shift.startTime} - {shift.endTime}</Text>
            </View>
          </View>
          <View className="flex-row items-center mt-2 gap-1">
            <IconSymbol name="dollarsign.circle.fill" size={14} color={colors.success} />
            <Text className="text-sm font-bold" style={{ color: colors.success }}>${shift.payRate}/hr · ~${shift.estimatedTotal} total</Text>
          </View>
        </View>

        <View className="mx-5 mt-5">
          <Text className="text-base font-bold text-foreground mb-2">Cover Note (Optional)</Text>
          <Text className="text-xs text-muted mb-3">Tell the employer why you're a great fit for this shift.</Text>
          <TextInput
            className="bg-surface border border-border rounded-xl p-4 text-sm text-foreground"
            placeholder="I have 3 years of experience as a server and I'm available for the full shift..."
            placeholderTextColor={colors.muted}
            value={coverNote}
            onChangeText={setCoverNote}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            style={{ minHeight: 120 }}
          />
          <Text className="text-xs text-muted mt-1 text-right">{coverNote.length}/500</Text>
        </View>

        <View className="mx-5 mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20">
          <Text className="text-sm font-medium text-foreground">Your Profile Snapshot</Text>
          <View className="flex-row items-center mt-2 gap-4">
            <View className="flex-row items-center gap-1">
              <IconSymbol name="star.fill" size={14} color="#FBBF24" />
              <Text className="text-sm font-medium text-foreground">4.7 rating</Text>
            </View>
            <Text className="text-sm text-muted">12 shifts completed</Text>
            <Text className="text-sm text-muted">95% on-time</Text>
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 p-5 bg-background border-t border-border">
        <Pressable
          onPress={handleSubmit}
          style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
        >
          <View className="py-4 rounded-xl items-center" style={{ backgroundColor: colors.accent }}>
            <Text className="text-base font-bold text-background">Submit Application</Text>
          </View>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
