import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function EmployerAccount() {
  const router = useRouter();
  const colors = useColors();

  const menuItems = [
    { icon: "building.2.fill", label: "Business Profile", color: colors.primary, onPress: () => {} },
    { icon: "location.fill", label: "Locations", color: colors.accent, onPress: () => {} },
    { icon: "person.2.fill", label: "Team Members", color: colors.primary, onPress: () => router.push("/favorites") },
    { icon: "creditcard.fill", label: "Billing & Payments", color: colors.success, onPress: () => router.push("/employer-billing") },
    { icon: "heart.fill", label: "Favorite Workers", color: colors.error, onPress: () => router.push("/favorites") },
    { icon: "chart.bar.fill", label: "Analytics", color: colors.warning, onPress: () => {} },
    { icon: "gearshape.fill", label: "Settings", color: colors.muted, onPress: () => router.push("/settings") },
  ];

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Header */}
        <View className="px-5 pt-4 pb-2">
          <Text className="text-2xl font-bold text-foreground">Account</Text>
        </View>

        {/* Business Card */}
        <View className="mx-5 mt-3 p-5 rounded-2xl bg-primary">
          <View className="flex-row items-center gap-4">
            <View className="w-16 h-16 rounded-2xl bg-background/20 items-center justify-center">
              <IconSymbol name="building.2.fill" size={32} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-bold text-background">The Grand Hotel</Text>
              <Text className="text-sm text-background/70">Hospitality</Text>
              <View className="flex-row items-center gap-2 mt-1">
                <View className="flex-row items-center gap-0.5">
                  <IconSymbol name="star.fill" size={12} color="#FBBF24" />
                  <Text className="text-xs font-medium text-background">4.7</Text>
                </View>
                <View className="flex-row items-center gap-1 px-1.5 py-0.5 rounded-full bg-background/20">
                  <IconSymbol name="shield.checkmark" size={10} color="#FFFFFF" />
                  <Text className="text-[10px] font-medium text-background">Verified</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View className="flex-row mx-5 mt-4 gap-2">
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">48</Text>
            <Text className="text-[10px] text-muted">Total Shifts</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-lg font-bold text-foreground">156</Text>
            <Text className="text-[10px] text-muted">Workers Hired</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <View className="flex-row items-center gap-0.5">
              <IconSymbol name="star.fill" size={12} color="#FBBF24" />
              <Text className="text-lg font-bold text-foreground">4.7</Text>
            </View>
            <Text className="text-[10px] text-muted">Rating</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View className="mx-5 mt-5 bg-surface rounded-2xl border border-border overflow-hidden">
          {menuItems.map((item, idx) => (
            <View key={item.label}>
              <Pressable onPress={item.onPress} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                <View className="flex-row items-center py-3.5 px-4">
                  <View className="w-8 h-8 rounded-lg items-center justify-center mr-3" style={{ backgroundColor: item.color + "15" }}>
                    <IconSymbol name={item.icon as any} size={18} color={item.color} />
                  </View>
                  <Text className="flex-1 text-sm font-medium text-foreground">{item.label}</Text>
                  <IconSymbol name="chevron.right" size={16} color={colors.muted} />
                </View>
              </Pressable>
              {idx < menuItems.length - 1 && <View className="h-px bg-border mx-4" />}
            </View>
          ))}
        </View>

        {/* Switch to Worker */}
        <View className="mx-5 mt-5">
          <Pressable
            onPress={() => router.replace("/(tabs)")}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          >
            <View className="flex-row items-center justify-center py-3.5 rounded-xl border border-border gap-2">
              <IconSymbol name="arrow.clockwise" size={18} color={colors.primary} />
              <Text className="text-sm font-semibold" style={{ color: colors.primary }}>Switch to Worker Mode</Text>
            </View>
          </Pressable>
        </View>

        {/* Logout */}
        <View className="mx-5 mt-3">
          <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
            <View className="flex-row items-center justify-center py-3.5 rounded-xl gap-2">
              <IconSymbol name="power" size={18} color={colors.error} />
              <Text className="text-sm font-semibold" style={{ color: colors.error }}>Log Out</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
