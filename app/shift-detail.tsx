import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { sampleShifts, sampleMyShifts } from "@/lib/seed-data";

export default function ShiftDetail() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();

  const shift = [...sampleShifts, ...sampleMyShifts].find((s) => s.id === id) || sampleShifts[0];

  const requirements = [
    { label: "Server experience", met: true },
    { label: "Customer Service skills", met: true },
    { label: "Food Handler's Card", met: true },
    { label: "3.5+ rating", met: true },
  ];

  const isApplied = shift.status === "applied";
  const isAccepted = shift.status === "accepted";
  const isFull = shift.workersFilled >= shift.workersNeeded;

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground">Shift Details</Text>
        <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="square.and.arrow.up" size={22} color={colors.foreground} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Employer Info */}
        <View className="px-5 mt-3">
          <View className="flex-row items-center">
            <View className="w-14 h-14 rounded-2xl bg-primary/10 items-center justify-center mr-3">
              <IconSymbol name="building.2.fill" size={28} color={colors.primary} />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-bold text-foreground">{shift.employerName}</Text>
              <View className="flex-row items-center gap-2 mt-0.5">
                <View className="flex-row items-center gap-0.5">
                  <IconSymbol name="star.fill" size={14} color="#FBBF24" />
                  <Text className="text-sm font-medium text-foreground">{shift.employerRating}</Text>
                </View>
                <View className="flex-row items-center gap-1 px-2 py-0.5 rounded-full bg-success/10">
                  <IconSymbol name="shield.checkmark" size={10} color={colors.success} />
                  <Text className="text-[10px] font-medium" style={{ color: colors.success }}>Verified</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Role Title */}
        <View className="px-5 mt-5">
          <Text className="text-2xl font-bold text-foreground">{shift.role}</Text>
          <View className="flex-row mt-2 gap-1.5">
            {shift.isUrgent && (
              <View className="px-2.5 py-1 rounded-full bg-error/10">
                <Text className="text-xs font-bold" style={{ color: colors.error }}>Urgent</Text>
              </View>
            )}
            {shift.isInstantAccept && (
              <View className="px-2.5 py-1 rounded-full bg-success/10">
                <Text className="text-xs font-bold" style={{ color: colors.success }}>Instant Accept</Text>
              </View>
            )}
            {shift.hasBonus && (
              <View className="px-2.5 py-1 rounded-full bg-warning/10">
                <Text className="text-xs font-bold" style={{ color: colors.warning }}>+${shift.bonusAmount} Bonus</Text>
              </View>
            )}
          </View>
        </View>

        {/* Shift Details Card */}
        <View className="mx-5 mt-4 p-4 rounded-2xl bg-surface border border-border">
          <View className="gap-4">
            <View className="flex-row items-center gap-3">
              <View className="w-9 h-9 rounded-xl bg-primary/10 items-center justify-center">
                <IconSymbol name="calendar" size={18} color={colors.primary} />
              </View>
              <View>
                <Text className="text-xs text-muted">Date</Text>
                <Text className="text-sm font-semibold text-foreground">{shift.date}</Text>
              </View>
            </View>
            <View className="flex-row items-center gap-3">
              <View className="w-9 h-9 rounded-xl bg-primary/10 items-center justify-center">
                <IconSymbol name="clock.fill" size={18} color={colors.primary} />
              </View>
              <View>
                <Text className="text-xs text-muted">Time</Text>
                <Text className="text-sm font-semibold text-foreground">{shift.startTime} - {shift.endTime} ({shift.duration}h)</Text>
              </View>
            </View>
            <View className="flex-row items-center gap-3">
              <View className="w-9 h-9 rounded-xl bg-success/10 items-center justify-center">
                <IconSymbol name="dollarsign.circle.fill" size={18} color={colors.success} />
              </View>
              <View>
                <Text className="text-xs text-muted">Pay</Text>
                <Text className="text-sm font-bold" style={{ color: colors.success }}>${shift.payRate}/hr · ~${shift.estimatedTotal} total</Text>
              </View>
            </View>
            <View className="flex-row items-center gap-3">
              <View className="w-9 h-9 rounded-xl bg-accent/10 items-center justify-center">
                <IconSymbol name="location.fill" size={18} color={colors.accent} />
              </View>
              <View className="flex-1">
                <Text className="text-xs text-muted">Location</Text>
                <Text className="text-sm font-semibold text-foreground">{shift.address}</Text>
              </View>
            </View>
            {shift.dressCode && (
              <View className="flex-row items-center gap-3">
                <View className="w-9 h-9 rounded-xl bg-primary/10 items-center justify-center">
                  <IconSymbol name="person.fill" size={18} color={colors.primary} />
                </View>
                <View>
                  <Text className="text-xs text-muted">Dress Code</Text>
                  <Text className="text-sm font-semibold text-foreground">{shift.dressCode}</Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Description */}
        <View className="mx-5 mt-4">
          <Text className="text-base font-bold text-foreground mb-2">Description</Text>
          <Text className="text-sm text-muted leading-5">{shift.description}</Text>
        </View>

        {/* Requirements Checklist */}
        <View className="mx-5 mt-4">
          <Text className="text-base font-bold text-foreground mb-2">Requirements</Text>
          <View className="p-3 rounded-xl bg-surface border border-border gap-2">
            {requirements.map((req, idx) => (
              <View key={idx} className="flex-row items-center gap-2">
                <IconSymbol
                  name={req.met ? "checkmark.circle.fill" : "xmark"}
                  size={18}
                  color={req.met ? colors.success : colors.error}
                />
                <Text className="text-sm text-foreground">{req.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Fill Progress */}
        <View className="mx-5 mt-4 p-3 rounded-xl bg-surface border border-border">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-sm font-medium text-foreground">Positions</Text>
            <Text className="text-sm font-bold text-foreground">{shift.workersFilled}/{shift.workersNeeded} filled</Text>
          </View>
          <View className="h-2 rounded-full bg-border overflow-hidden">
            <View
              className="h-full rounded-full"
              style={{
                width: `${(shift.workersFilled / shift.workersNeeded) * 100}%`,
                backgroundColor: colors.primary,
              }}
            />
          </View>
        </View>

        {/* Similar Shifts */}
        <View className="mt-5 px-5">
          <Text className="text-base font-bold text-foreground mb-3">Similar Shifts</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
            {sampleShifts.filter((s) => s.id !== shift.id).slice(0, 3).map((s) => (
              <Pressable
                key={s.id}
                onPress={() => router.push({ pathname: "/shift-detail", params: { id: s.id } })}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, width: 180 }]}
              >
                <View className="p-3 rounded-xl bg-surface border border-border" style={{ width: 180 }}>
                  <Text className="text-sm font-bold text-foreground" numberOfLines={1}>{s.role}</Text>
                  <Text className="text-xs text-muted" numberOfLines={1}>{s.employerName}</Text>
                  <Text className="text-sm font-bold mt-1" style={{ color: colors.success }}>${s.payRate}/hr</Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Sticky Bottom Button */}
      <View className="absolute bottom-0 left-0 right-0 p-5 bg-background border-t border-border">
        <Pressable
          onPress={() => {
            if (!isApplied && !isAccepted && !isFull) {
              router.push({ pathname: "/apply", params: { id: shift.id } });
            }
          }}
          style={({ pressed }) => [{
            opacity: (isApplied || isAccepted || isFull) ? 0.5 : pressed ? 0.9 : 1,
          }]}
          disabled={isApplied || isAccepted || isFull}
        >
          <View
            className="py-4 rounded-xl items-center"
            style={{
              backgroundColor: isAccepted ? colors.success : shift.isInstantAccept ? colors.success : colors.accent,
            }}
          >
            <Text className="text-base font-bold text-background">
              {isAccepted ? "Shift Confirmed ✓" : isApplied ? "Application Sent" : isFull ? "Shift Full" : shift.isInstantAccept ? "Accept & Confirm" : "Apply Now"}
            </Text>
          </View>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
