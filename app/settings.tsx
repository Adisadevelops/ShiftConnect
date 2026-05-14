import { ScrollView, Text, View, Pressable, Switch } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

interface SettingRowProps {
  icon: string;
  iconColor: string;
  label: string;
  value?: string;
  hasToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (val: boolean) => void;
  onPress?: () => void;
  danger?: boolean;
}

function SettingRow({ icon, iconColor, label, value, hasToggle, toggleValue, onToggle, onPress, danger }: SettingRowProps) {
  const colors = useColors();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: onPress ? (pressed ? 0.7 : 1) : 1 }]}>
      <View className="flex-row items-center py-3.5 px-4">
        <View className="w-8 h-8 rounded-lg items-center justify-center mr-3" style={{ backgroundColor: iconColor + "15" }}>
          <IconSymbol name={icon as any} size={18} color={iconColor} />
        </View>
        <Text className={`flex-1 text-sm ${danger ? "text-error font-semibold" : "text-foreground font-medium"}`}>{label}</Text>
        {value && <Text className="text-sm text-muted mr-2">{value}</Text>}
        {hasToggle && (
          <Switch
            value={toggleValue}
            onValueChange={onToggle}
            trackColor={{ false: colors.border, true: colors.success }}
            thumbColor="#FFFFFF"
          />
        )}
        {!hasToggle && onPress && <IconSymbol name="chevron.right" size={16} color={colors.muted} />}
      </View>
    </Pressable>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const colors = useColors();
  const [pushNotifs, setPushNotifs] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [shiftReminders, setShiftReminders] = useState(true);
  const [locationAccess, setLocationAccess] = useState(true);

  return (
    <ScreenContainer>
      <View className="flex-row items-center gap-3 px-5 pt-4 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-2xl font-bold text-foreground">Settings</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Account */}
        <View className="mt-4">
          <Text className="text-xs font-semibold text-muted uppercase px-5 mb-1">Account</Text>
          <View className="bg-surface mx-4 rounded-xl border border-border overflow-hidden">
            <SettingRow icon="person.fill" iconColor={colors.primary} label="Personal Information" onPress={() => router.push("/edit-profile")} />
            <View className="h-px bg-border mx-4" />
            <SettingRow icon="lock.fill" iconColor={colors.primary} label="Password & Security" onPress={() => {}} />
            <View className="h-px bg-border mx-4" />
            <SettingRow icon="creditcard.fill" iconColor={colors.success} label="Payment Methods" onPress={() => {}} />
            <View className="h-px bg-border mx-4" />
            <SettingRow icon="doc.fill" iconColor={colors.warning} label="Documents & Verification" onPress={() => {}} />
          </View>
        </View>

        {/* Notifications */}
        <View className="mt-5">
          <Text className="text-xs font-semibold text-muted uppercase px-5 mb-1">Notifications</Text>
          <View className="bg-surface mx-4 rounded-xl border border-border overflow-hidden">
            <SettingRow icon="bell.fill" iconColor={colors.accent} label="Push Notifications" hasToggle toggleValue={pushNotifs} onToggle={setPushNotifs} />
            <View className="h-px bg-border mx-4" />
            <SettingRow icon="envelope.fill" iconColor={colors.primary} label="Email Notifications" hasToggle toggleValue={emailNotifs} onToggle={setEmailNotifs} />
            <View className="h-px bg-border mx-4" />
            <SettingRow icon="clock.fill" iconColor={colors.warning} label="Shift Reminders" hasToggle toggleValue={shiftReminders} onToggle={setShiftReminders} />
          </View>
        </View>

        {/* Privacy */}
        <View className="mt-5">
          <Text className="text-xs font-semibold text-muted uppercase px-5 mb-1">Privacy</Text>
          <View className="bg-surface mx-4 rounded-xl border border-border overflow-hidden">
            <SettingRow icon="location.fill" iconColor={colors.success} label="Location Access" hasToggle toggleValue={locationAccess} onToggle={setLocationAccess} />
            <View className="h-px bg-border mx-4" />
            <SettingRow icon="eye.fill" iconColor={colors.primary} label="Profile Visibility" value="Public" onPress={() => {}} />
          </View>
        </View>

        {/* Support */}
        <View className="mt-5">
          <Text className="text-xs font-semibold text-muted uppercase px-5 mb-1">Support</Text>
          <View className="bg-surface mx-4 rounded-xl border border-border overflow-hidden">
            <SettingRow icon="questionmark.circle.fill" iconColor={colors.primary} label="Help Center" onPress={() => {}} />
            <View className="h-px bg-border mx-4" />
            <SettingRow icon="bubble.left.fill" iconColor={colors.accent} label="Contact Support" onPress={() => {}} />
            <View className="h-px bg-border mx-4" />
            <SettingRow icon="info.circle.fill" iconColor={colors.muted} label="About Punchkard" value="v1.0.0" onPress={() => {}} />
          </View>
        </View>

        {/* Danger Zone */}
        <View className="mt-5">
          <View className="bg-surface mx-4 rounded-xl border border-border overflow-hidden">
            <SettingRow icon="power" iconColor={colors.error} label="Log Out" danger onPress={() => {}} />
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
