import { ScrollView, Text, View, Pressable, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

type Step = 1 | 2 | 3;

const businessTypes = [
  "Restaurant", "Hotel", "Bar/Lounge", "Event Venue", "Fast Food",
  "Catering", "Retail", "Warehouse", "Office", "Healthcare",
];

export default function EmployerSignupScreen() {
  const router = useRouter();
  const colors = useColors();
  const [step, setStep] = useState<Step>(1);

  // Step 1: Business Info
  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedType, setSelectedType] = useState("");

  // Step 2: Location & Details
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [numEmployees, setNumEmployees] = useState("");

  // Step 3: Confirmation
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleComplete = () => {
    router.replace("/(employer-tabs)");
  };

  const renderStepIndicator = () => (
    <View className="flex-row items-center justify-center gap-2 mb-6">
      {[1, 2, 3].map((s) => (
        <View key={s} className="flex-row items-center">
          <View
            className="w-8 h-8 rounded-full items-center justify-center"
            style={{ backgroundColor: s <= step ? colors.accent : colors.border }}
          >
            {s < step ? (
              <IconSymbol name="checkmark" size={14} color="#FFFFFF" />
            ) : (
              <Text className="text-xs font-bold" style={{ color: s <= step ? "#FFFFFF" : colors.muted }}>{s}</Text>
            )}
          </View>
          {s < 3 && (
            <View className="w-10 h-0.5 mx-1" style={{ backgroundColor: s < step ? colors.accent : colors.border }} />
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
          {step === 1 ? "Business Info" : step === 2 ? "Location & Details" : "Confirm"}
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}>
        {renderStepIndicator()}

        {/* Step 1: Business Info */}
        {step === 1 && (
          <View className="gap-4">
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Business Name</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="e.g., The Grand Hotel"
                placeholderTextColor={colors.muted}
                value={businessName}
                onChangeText={setBusinessName}
              />
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Contact Person</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="Full name"
                placeholderTextColor={colors.muted}
                value={contactName}
                onChangeText={setContactName}
              />
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Business Email</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="business@example.com"
                placeholderTextColor={colors.muted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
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
              <Text className="text-sm font-semibold text-foreground mb-2">Business Type</Text>
              <View className="flex-row flex-wrap gap-2">
                {businessTypes.map((type) => {
                  const selected = selectedType === type;
                  return (
                    <Pressable key={type} onPress={() => setSelectedType(type)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                      <View
                        className="px-3 py-2 rounded-full border"
                        style={{
                          borderColor: selected ? colors.accent : colors.border,
                          backgroundColor: selected ? colors.accent + "15" : "transparent",
                        }}
                      >
                        <Text className="text-xs font-medium" style={{ color: selected ? colors.accent : colors.foreground }}>{type}</Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </View>
        )}

        {/* Step 2: Location & Details */}
        {step === 2 && (
          <View className="gap-4">
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Street Address</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="123 Main Street"
                placeholderTextColor={colors.muted}
                value={address}
                onChangeText={setAddress}
              />
            </View>
            <View className="flex-row gap-3">
              <View className="flex-1">
                <Text className="text-sm font-medium text-foreground mb-1.5">City</Text>
                <TextInput
                  className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                  placeholder="Atlanta"
                  placeholderTextColor={colors.muted}
                  value={city}
                  onChangeText={setCity}
                />
              </View>
              <View style={{ width: 80 }}>
                <Text className="text-sm font-medium text-foreground mb-1.5">State</Text>
                <TextInput
                  className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                  placeholder="GA"
                  placeholderTextColor={colors.muted}
                  value={state}
                  onChangeText={setState}
                  maxLength={2}
                  autoCapitalize="characters"
                />
              </View>
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">ZIP Code</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="30301"
                placeholderTextColor={colors.muted}
                value={zipCode}
                onChangeText={setZipCode}
                keyboardType="number-pad"
                maxLength={5}
              />
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Number of Employees</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="e.g., 25"
                placeholderTextColor={colors.muted}
                value={numEmployees}
                onChangeText={setNumEmployees}
                keyboardType="number-pad"
              />
            </View>
            <View className="p-4 rounded-2xl bg-accent/5 border border-accent/20 mt-2">
              <View className="flex-row items-center gap-2 mb-1">
                <IconSymbol name="building.2.fill" size={16} color={colors.accent} />
                <Text className="text-sm font-semibold text-foreground">Verification</Text>
              </View>
              <Text className="text-xs text-muted leading-5">We may verify your business information to ensure quality and safety for workers on our platform.</Text>
            </View>
          </View>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <View className="gap-5">
            <View className="items-center py-4">
              <View className="w-20 h-20 rounded-3xl items-center justify-center mb-4" style={{ backgroundColor: colors.accent + "15" }}>
                <IconSymbol name="building.2.fill" size={40} color={colors.accent} />
              </View>
              <Text className="text-xl font-bold text-foreground text-center">Ready to Hire!</Text>
              <Text className="text-sm text-muted text-center mt-1">Review your business details and get started.</Text>
            </View>

            <View className="p-4 rounded-2xl bg-surface border border-border">
              <Text className="text-sm font-semibold text-foreground mb-2">Business Summary</Text>
              <View className="gap-1">
                <Text className="text-xs text-muted">Business: <Text className="text-foreground font-medium">{businessName || "Not provided"}</Text></Text>
                <Text className="text-xs text-muted">Type: <Text className="text-foreground font-medium">{selectedType || "Not selected"}</Text></Text>
                <Text className="text-xs text-muted">Contact: <Text className="text-foreground font-medium">{contactName || "Not provided"}</Text></Text>
                <Text className="text-xs text-muted">Email: <Text className="text-foreground font-medium">{email || "Not provided"}</Text></Text>
                <Text className="text-xs text-muted">Location: <Text className="text-foreground font-medium">{address ? `${address}, ${city}, ${state} ${zipCode}` : "Not provided"}</Text></Text>
              </View>
            </View>

            <Pressable onPress={() => setAgreeTerms(!agreeTerms)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
              <View className="flex-row items-start gap-3 p-3 rounded-xl bg-surface border border-border">
                <View className="w-5 h-5 rounded-md border-2 items-center justify-center mt-0.5" style={{ borderColor: agreeTerms ? colors.accent : colors.border, backgroundColor: agreeTerms ? colors.accent : "transparent" }}>
                  {agreeTerms && <IconSymbol name="checkmark" size={12} color="#FFFFFF" />}
                </View>
                <Text className="flex-1 text-sm text-foreground leading-5">I agree to the Terms of Service, Privacy Policy, and Employer Agreement</Text>
              </View>
            </Pressable>

            <View className="flex-row gap-2">
              <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
                <IconSymbol name="bolt.fill" size={20} color={colors.accent} />
                <Text className="text-xs font-semibold text-foreground mt-1">Quick Posting</Text>
                <Text className="text-[9px] text-muted text-center">Post shifts in minutes</Text>
              </View>
              <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
                <IconSymbol name="person.2.fill" size={20} color={colors.accent} />
                <Text className="text-xs font-semibold text-foreground mt-1">Verified Workers</Text>
                <Text className="text-[9px] text-muted text-center">Background-checked talent</Text>
              </View>
              <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
                <IconSymbol name="shield.checkmark" size={20} color={colors.accent} />
                <Text className="text-xs font-semibold text-foreground mt-1">Secure Pay</Text>
                <Text className="text-[9px] text-muted text-center">Automated billing</Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom Button */}
      <View className="px-5 pb-6 pt-2">
        <Pressable
          onPress={() => step < 3 ? setStep((step + 1) as Step) : handleComplete()}
          style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
        >
          <View className="py-4 rounded-xl items-center" style={{ backgroundColor: step === 3 && !agreeTerms ? colors.muted : colors.accent }}>
            <Text className="text-base font-bold text-background">{step === 3 ? "Create Business Account" : "Continue"}</Text>
          </View>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
