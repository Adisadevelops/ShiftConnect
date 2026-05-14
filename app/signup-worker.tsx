import { ScrollView, Text, View, Pressable, TextInput, Switch } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

type Step = 1 | 2 | 3 | 4;

const skillOptions = [
  "Server", "Bartender", "Host", "Cashier", "Cook", "Barista",
  "Event Staff", "Warehouse", "Delivery", "Customer Service",
  "Food Prep", "Dishwasher", "Security", "Valet",
];

const industryOptions = [
  "Hospitality", "Fast Food", "Events", "Finance", "Retail",
  "Warehouse", "Healthcare", "Food Service",
];

export default function WorkerSignupScreen() {
  const router = useRouter();
  const colors = useColors();
  const [step, setStep] = useState<Step>(1);

  // Step 1: Personal Info
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  // Step 2: Skills & Experience
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [yearsExperience, setYearsExperience] = useState("");

  // Step 3: Availability
  const [availDays, setAvailDays] = useState<string[]>([]);
  const [mornings, setMornings] = useState(true);
  const [afternoons, setAfternoons] = useState(true);
  const [evenings, setEvenings] = useState(false);
  const [maxDistance, setMaxDistance] = useState("10");

  // Step 4: Verification
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreeBackground, setAgreeBackground] = useState(false);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) => prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]);
  };

  const toggleIndustry = (ind: string) => {
    setSelectedIndustries((prev) => prev.includes(ind) ? prev.filter((i) => i !== ind) : [...prev, ind]);
  };

  const toggleDay = (day: string) => {
    setAvailDays((prev) => prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]);
  };

  const handleComplete = () => {
    router.replace("/(tabs)");
  };

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const renderStepIndicator = () => (
    <View className="flex-row items-center justify-center gap-2 mb-6">
      {[1, 2, 3, 4].map((s) => (
        <View key={s} className="flex-row items-center">
          <View
            className="w-8 h-8 rounded-full items-center justify-center"
            style={{ backgroundColor: s <= step ? colors.primary : colors.border }}
          >
            {s < step ? (
              <IconSymbol name="checkmark" size={14} color="#FFFFFF" />
            ) : (
              <Text className="text-xs font-bold" style={{ color: s <= step ? "#FFFFFF" : colors.muted }}>{s}</Text>
            )}
          </View>
          {s < 4 && (
            <View className="w-8 h-0.5 mx-1" style={{ backgroundColor: s < step ? colors.primary : colors.border }} />
          )}
        </View>
      ))}
    </View>
  );

  return (
    <ScreenContainer edges={["top", "bottom", "left", "right"]}>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-2">
        <Pressable
          onPress={() => step > 1 ? setStep((step - 1) as Step) : router.back()}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
        >
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground ml-4">
          {step === 1 ? "Personal Info" : step === 2 ? "Skills & Experience" : step === 3 ? "Availability" : "Verification"}
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}>
        {renderStepIndicator()}

        {/* Step 1: Personal Info */}
        {step === 1 && (
          <View className="gap-4">
            <View className="flex-row gap-3">
              <View className="flex-1">
                <Text className="text-sm font-medium text-foreground mb-1.5">First Name</Text>
                <TextInput
                  className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                  placeholder="First name"
                  placeholderTextColor={colors.muted}
                  value={firstName}
                  onChangeText={setFirstName}
                />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-medium text-foreground mb-1.5">Last Name</Text>
                <TextInput
                  className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                  placeholder="Last name"
                  placeholderTextColor={colors.muted}
                  value={lastName}
                  onChangeText={setLastName}
                />
              </View>
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Phone Number</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="(555) 000-0000"
                placeholderTextColor={colors.muted}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">City</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="e.g., Atlanta, GA"
                placeholderTextColor={colors.muted}
                value={city}
                onChangeText={setCity}
              />
            </View>
            <View className="p-4 rounded-2xl bg-primary/5 border border-primary/20 mt-2">
              <View className="flex-row items-center gap-2 mb-1">
                <IconSymbol name="shield.checkmark" size={16} color={colors.primary} />
                <Text className="text-sm font-semibold text-foreground">Your info is secure</Text>
              </View>
              <Text className="text-xs text-muted leading-5">We use bank-level encryption to protect your personal data. Your information is never shared without your consent.</Text>
            </View>
          </View>
        )}

        {/* Step 2: Skills & Experience */}
        {step === 2 && (
          <View className="gap-5">
            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Select Your Skills</Text>
              <View className="flex-row flex-wrap gap-2">
                {skillOptions.map((skill) => {
                  const selected = selectedSkills.includes(skill);
                  return (
                    <Pressable key={skill} onPress={() => toggleSkill(skill)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                      <View
                        className="px-3 py-2 rounded-full border"
                        style={{
                          borderColor: selected ? colors.primary : colors.border,
                          backgroundColor: selected ? colors.primary + "15" : "transparent",
                        }}
                      >
                        <Text className="text-xs font-medium" style={{ color: selected ? colors.primary : colors.foreground }}>{skill}</Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>
            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Industries</Text>
              <View className="flex-row flex-wrap gap-2">
                {industryOptions.map((ind) => {
                  const selected = selectedIndustries.includes(ind);
                  return (
                    <Pressable key={ind} onPress={() => toggleIndustry(ind)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                      <View
                        className="px-3 py-2 rounded-full border"
                        style={{
                          borderColor: selected ? colors.accent : colors.border,
                          backgroundColor: selected ? colors.accent + "15" : "transparent",
                        }}
                      >
                        <Text className="text-xs font-medium" style={{ color: selected ? colors.accent : colors.foreground }}>{ind}</Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Years of Experience</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="e.g., 3"
                placeholderTextColor={colors.muted}
                value={yearsExperience}
                onChangeText={setYearsExperience}
                keyboardType="number-pad"
              />
            </View>
          </View>
        )}

        {/* Step 3: Availability */}
        {step === 3 && (
          <View className="gap-5">
            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Available Days</Text>
              <View className="flex-row gap-2">
                {days.map((day) => {
                  const selected = availDays.includes(day);
                  return (
                    <Pressable key={day} onPress={() => toggleDay(day)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}>
                      <View
                        className="py-3 rounded-xl items-center border"
                        style={{
                          borderColor: selected ? colors.primary : colors.border,
                          backgroundColor: selected ? colors.primary : "transparent",
                        }}
                      >
                        <Text className="text-xs font-semibold" style={{ color: selected ? "#FFFFFF" : colors.foreground }}>{day}</Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>
            <View>
              <Text className="text-sm font-semibold text-foreground mb-2">Preferred Times</Text>
              <View className="gap-3">
                <View className="flex-row items-center justify-between p-3 rounded-xl bg-surface border border-border">
                  <View className="flex-row items-center gap-2">
                    <IconSymbol name="sunrise.fill" size={18} color={colors.warning} />
                    <Text className="text-sm text-foreground">Mornings (6 AM - 12 PM)</Text>
                  </View>
                  <Switch value={mornings} onValueChange={setMornings} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFFFFF" />
                </View>
                <View className="flex-row items-center justify-between p-3 rounded-xl bg-surface border border-border">
                  <View className="flex-row items-center gap-2">
                    <IconSymbol name="sun.max.fill" size={18} color={colors.accent} />
                    <Text className="text-sm text-foreground">Afternoons (12 - 5 PM)</Text>
                  </View>
                  <Switch value={afternoons} onValueChange={setAfternoons} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFFFFF" />
                </View>
                <View className="flex-row items-center justify-between p-3 rounded-xl bg-surface border border-border">
                  <View className="flex-row items-center gap-2">
                    <IconSymbol name="moon.fill" size={18} color={colors.primary} />
                    <Text className="text-sm text-foreground">Evenings (5 - 11 PM)</Text>
                  </View>
                  <Switch value={evenings} onValueChange={setEvenings} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFFFFF" />
                </View>
              </View>
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Max Travel Distance (miles)</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="10"
                placeholderTextColor={colors.muted}
                value={maxDistance}
                onChangeText={setMaxDistance}
                keyboardType="number-pad"
              />
            </View>
          </View>
        )}

        {/* Step 4: Verification */}
        {step === 4 && (
          <View className="gap-5">
            <View className="items-center py-4">
              <View className="w-20 h-20 rounded-3xl items-center justify-center mb-4" style={{ backgroundColor: colors.success + "15" }}>
                <IconSymbol name="shield.checkmark" size={40} color={colors.success} />
              </View>
              <Text className="text-xl font-bold text-foreground text-center">Almost Done!</Text>
              <Text className="text-sm text-muted text-center mt-1">Review and agree to complete your registration.</Text>
            </View>

            <View className="p-4 rounded-2xl bg-surface border border-border">
              <Text className="text-sm font-semibold text-foreground mb-2">Profile Summary</Text>
              <View className="gap-1">
                <Text className="text-xs text-muted">Name: <Text className="text-foreground font-medium">{firstName} {lastName}</Text></Text>
                <Text className="text-xs text-muted">Phone: <Text className="text-foreground font-medium">{phone || "Not provided"}</Text></Text>
                <Text className="text-xs text-muted">City: <Text className="text-foreground font-medium">{city || "Not provided"}</Text></Text>
                <Text className="text-xs text-muted">Skills: <Text className="text-foreground font-medium">{selectedSkills.join(", ") || "None selected"}</Text></Text>
                <Text className="text-xs text-muted">Experience: <Text className="text-foreground font-medium">{yearsExperience || "0"} years</Text></Text>
              </View>
            </View>

            <View className="gap-3">
              <Pressable onPress={() => setAgreeTerms(!agreeTerms)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                <View className="flex-row items-start gap-3 p-3 rounded-xl bg-surface border border-border">
                  <View className="w-5 h-5 rounded-md border-2 items-center justify-center mt-0.5" style={{ borderColor: agreeTerms ? colors.primary : colors.border, backgroundColor: agreeTerms ? colors.primary : "transparent" }}>
                    {agreeTerms && <IconSymbol name="checkmark" size={12} color="#FFFFFF" />}
                  </View>
                  <Text className="flex-1 text-sm text-foreground leading-5">I agree to the Terms of Service and Privacy Policy</Text>
                </View>
              </Pressable>
              <Pressable onPress={() => setAgreeBackground(!agreeBackground)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                <View className="flex-row items-start gap-3 p-3 rounded-xl bg-surface border border-border">
                  <View className="w-5 h-5 rounded-md border-2 items-center justify-center mt-0.5" style={{ borderColor: agreeBackground ? colors.primary : colors.border, backgroundColor: agreeBackground ? colors.primary : "transparent" }}>
                    {agreeBackground && <IconSymbol name="checkmark" size={12} color="#FFFFFF" />}
                  </View>
                  <Text className="flex-1 text-sm text-foreground leading-5">I consent to a background check for verification purposes</Text>
                </View>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom Button */}
      <View className="px-5 pb-6 pt-2">
        <Pressable
          onPress={() => step < 4 ? setStep((step + 1) as Step) : handleComplete()}
          style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
        >
          <View className="py-4 rounded-xl items-center" style={{ backgroundColor: step === 4 && (!agreeTerms || !agreeBackground) ? colors.muted : colors.primary }}>
            <Text className="text-base font-bold text-background">{step === 4 ? "Complete Registration" : "Continue"}</Text>
          </View>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
