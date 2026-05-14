import { ScrollView, Text, View, Pressable, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

export default function EditProfile() {
  const router = useRouter();
  const colors = useColors();
  const [firstName, setFirstName] = useState("Adisa");
  const [lastName, setLastName] = useState("Lee");
  const [phone, setPhone] = useState("(404) 555-0123");
  const [city, setCity] = useState("Atlanta, GA");
  const [bio, setBio] = useState("Experienced hospitality professional with a passion for great service.");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => router.back(), 1500);
  };

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <View className="flex-row items-center justify-between px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground">Edit Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Photo */}
        <View className="items-center mt-4">
          <View className="w-24 h-24 rounded-full bg-primary items-center justify-center">
            <Text className="text-3xl font-bold text-background">A</Text>
          </View>
          <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, marginTop: 8 }]}>
            <Text className="text-sm font-medium" style={{ color: colors.accent }}>Change Photo</Text>
          </Pressable>
        </View>

        {/* Fields */}
        <View className="px-5 mt-6 gap-4">
          <View>
            <Text className="text-sm font-medium text-foreground mb-1.5">First Name</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl px-4 py-3 text-sm text-foreground"
              value={firstName}
              onChangeText={setFirstName}
              placeholderTextColor={colors.muted}
            />
          </View>
          <View>
            <Text className="text-sm font-medium text-foreground mb-1.5">Last Name</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl px-4 py-3 text-sm text-foreground"
              value={lastName}
              onChangeText={setLastName}
              placeholderTextColor={colors.muted}
            />
          </View>
          <View>
            <Text className="text-sm font-medium text-foreground mb-1.5">Phone</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl px-4 py-3 text-sm text-foreground"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholderTextColor={colors.muted}
            />
          </View>
          <View>
            <Text className="text-sm font-medium text-foreground mb-1.5">City</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl px-4 py-3 text-sm text-foreground"
              value={city}
              onChangeText={setCity}
              placeholderTextColor={colors.muted}
            />
          </View>
          <View>
            <Text className="text-sm font-medium text-foreground mb-1.5">Bio</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl px-4 py-3 text-sm text-foreground"
              value={bio}
              onChangeText={setBio}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              style={{ minHeight: 100 }}
              placeholderTextColor={colors.muted}
            />
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 p-5 bg-background border-t border-border">
        {saved ? (
          <View className="py-4 rounded-xl items-center bg-success">
            <Text className="text-base font-bold text-background">Profile Saved!</Text>
          </View>
        ) : (
          <Pressable onPress={handleSave} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
            <View className="py-4 rounded-xl items-center" style={{ backgroundColor: colors.primary }}>
              <Text className="text-base font-bold text-background">Save Changes</Text>
            </View>
          </Pressable>
        )}
      </View>
    </ScreenContainer>
  );
}
