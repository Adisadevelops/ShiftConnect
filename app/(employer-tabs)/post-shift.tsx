import { ScrollView, Text, View, Pressable, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { ROLE_OPTIONS } from "@/lib/seed-data";

const STEPS = ["Role", "Schedule", "Location", "Pay", "Requirements", "Settings", "Review"];

export default function PostShift() {
  const router = useRouter();
  const colors = useColors();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    role: "",
    customRole: "",
    description: "",
    date: "2026-05-15",
    startTime: "9:00 AM",
    endTime: "5:00 PM",
    isRecurring: false,
    location: "Main Branch - 123 Main St",
    payRate: "18",
    bonusAmount: "",
    tipsIncluded: false,
    experience: "Any",
    dressCode: "Business Casual",
    certifications: [] as string[],
    instantAccept: false,
    workersNeeded: "2",
    cancellationPolicy: "24 hours",
  });
  const [posted, setPosted] = useState(false);

  const updateForm = (key: string, value: any) => setForm((prev) => ({ ...prev, [key]: value }));

  if (posted) {
    return (
      <ScreenContainer edges={["top", "bottom", "left", "right"]}>
        <View className="flex-1 items-center justify-center px-8">
          <View className="w-20 h-20 rounded-full bg-success/10 items-center justify-center mb-4">
            <IconSymbol name="checkmark.circle.fill" size={48} color={colors.success} />
          </View>
          <Text className="text-2xl font-bold text-foreground text-center">Shift Posted!</Text>
          <Text className="text-sm text-muted text-center mt-2">
            Your {form.role || form.customRole} shift has been posted. You'll be notified when workers apply.
          </Text>
          <Pressable
            onPress={() => { setPosted(false); setStep(0); setForm({ ...form, role: "", description: "" }); }}
            style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1, marginTop: 24 }]}
          >
            <View className="px-6 py-3 rounded-xl" style={{ backgroundColor: colors.primary }}>
              <Text className="text-sm font-bold text-background">Post Another Shift</Text>
            </View>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  const renderStep = () => {
    switch (step) {
      case 0: // Role
        return (
          <View className="px-5 gap-4">
            <Text className="text-lg font-bold text-foreground">What role are you hiring for?</Text>
            <View className="flex-row flex-wrap gap-2">
              {ROLE_OPTIONS.map((role) => (
                <Pressable
                  key={role}
                  onPress={() => updateForm("role", role)}
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                >
                  <View
                    className="px-4 py-2.5 rounded-xl border"
                    style={{
                      backgroundColor: form.role === role ? colors.primary : "transparent",
                      borderColor: form.role === role ? colors.primary : colors.border,
                    }}
                  >
                    <Text className="text-sm font-medium" style={{ color: form.role === role ? "#FFFFFF" : colors.foreground }}>
                      {role}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
            <View className="mt-2">
              <Text className="text-sm font-medium text-foreground mb-1.5">Description</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl p-4 text-sm text-foreground"
                placeholder="Describe the shift responsibilities..."
                placeholderTextColor={colors.muted}
                value={form.description}
                onChangeText={(v) => updateForm("description", v)}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                style={{ minHeight: 100 }}
              />
            </View>
          </View>
        );
      case 1: // Schedule
        return (
          <View className="px-5 gap-4">
            <Text className="text-lg font-bold text-foreground">When is this shift?</Text>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Date</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                value={form.date}
                onChangeText={(v) => updateForm("date", v)}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={colors.muted}
              />
            </View>
            <View className="flex-row gap-3">
              <View className="flex-1">
                <Text className="text-sm font-medium text-foreground mb-1.5">Start Time</Text>
                <TextInput
                  className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                  value={form.startTime}
                  onChangeText={(v) => updateForm("startTime", v)}
                  placeholderTextColor={colors.muted}
                />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-medium text-foreground mb-1.5">End Time</Text>
                <TextInput
                  className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                  value={form.endTime}
                  onChangeText={(v) => updateForm("endTime", v)}
                  placeholderTextColor={colors.muted}
                />
              </View>
            </View>
          </View>
        );
      case 2: // Location
        return (
          <View className="px-5 gap-4">
            <Text className="text-lg font-bold text-foreground">Where is this shift?</Text>
            <View className="p-4 rounded-xl bg-surface border border-border">
              <View className="flex-row items-center gap-3">
                <IconSymbol name="location.fill" size={20} color={colors.primary} />
                <View>
                  <Text className="text-sm font-bold text-foreground">Main Branch</Text>
                  <Text className="text-xs text-muted">123 Main St, Atlanta, GA 30301</Text>
                </View>
              </View>
            </View>
            <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
              <View className="flex-row items-center justify-center py-3 rounded-xl border border-border gap-2">
                <IconSymbol name="plus" size={18} color={colors.primary} />
                <Text className="text-sm font-medium" style={{ color: colors.primary }}>Add New Location</Text>
              </View>
            </Pressable>
          </View>
        );
      case 3: // Pay
        return (
          <View className="px-5 gap-4">
            <Text className="text-lg font-bold text-foreground">Compensation</Text>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Hourly Rate ($)</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                value={form.payRate}
                onChangeText={(v) => updateForm("payRate", v)}
                keyboardType="numeric"
                placeholderTextColor={colors.muted}
              />
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Bonus Amount (Optional)</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                value={form.bonusAmount}
                onChangeText={(v) => updateForm("bonusAmount", v)}
                keyboardType="numeric"
                placeholder="e.g., 25"
                placeholderTextColor={colors.muted}
              />
            </View>
            <View className="p-3 rounded-xl bg-success/10">
              <Text className="text-sm font-medium" style={{ color: colors.success }}>
                Estimated total per worker: ${(parseFloat(form.payRate || "0") * 8).toFixed(2)}
              </Text>
            </View>
          </View>
        );
      case 4: // Requirements
        return (
          <View className="px-5 gap-4">
            <Text className="text-lg font-bold text-foreground">Requirements</Text>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Experience Level</Text>
              <View className="flex-row gap-2">
                {["Any", "1+ year", "3+ years"].map((level) => (
                  <Pressable
                    key={level}
                    onPress={() => updateForm("experience", level)}
                    style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                  >
                    <View
                      className="px-4 py-2.5 rounded-xl border"
                      style={{
                        backgroundColor: form.experience === level ? colors.primary : "transparent",
                        borderColor: form.experience === level ? colors.primary : colors.border,
                      }}
                    >
                      <Text className="text-sm font-medium" style={{ color: form.experience === level ? "#FFFFFF" : colors.foreground }}>
                        {level}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Dress Code</Text>
              <View className="flex-row flex-wrap gap-2">
                {["All Black", "Business Casual", "Uniform Provided", "Casual"].map((code) => (
                  <Pressable
                    key={code}
                    onPress={() => updateForm("dressCode", code)}
                    style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                  >
                    <View
                      className="px-3 py-2 rounded-xl border"
                      style={{
                        backgroundColor: form.dressCode === code ? colors.primary : "transparent",
                        borderColor: form.dressCode === code ? colors.primary : colors.border,
                      }}
                    >
                      <Text className="text-xs font-medium" style={{ color: form.dressCode === code ? "#FFFFFF" : colors.foreground }}>
                        {code}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        );
      case 5: // Settings
        return (
          <View className="px-5 gap-4">
            <Text className="text-lg font-bold text-foreground">Posting Settings</Text>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Workers Needed</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                value={form.workersNeeded}
                onChangeText={(v) => updateForm("workersNeeded", v)}
                keyboardType="numeric"
                placeholderTextColor={colors.muted}
              />
            </View>
            <Pressable
              onPress={() => updateForm("instantAccept", !form.instantAccept)}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            >
              <View className="flex-row items-center p-4 rounded-xl border border-border gap-3">
                <View
                  className="w-6 h-6 rounded-md items-center justify-center"
                  style={{ backgroundColor: form.instantAccept ? colors.success : colors.border }}
                >
                  {form.instantAccept && <IconSymbol name="checkmark" size={14} color="#FFFFFF" />}
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-medium text-foreground">Instant Accept</Text>
                  <Text className="text-xs text-muted">Automatically accept qualified workers</Text>
                </View>
              </View>
            </Pressable>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Cancellation Policy</Text>
              <View className="flex-row gap-2">
                {["12 hours", "24 hours", "48 hours"].map((policy) => (
                  <Pressable
                    key={policy}
                    onPress={() => updateForm("cancellationPolicy", policy)}
                    style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                  >
                    <View
                      className="px-3 py-2 rounded-xl border"
                      style={{
                        backgroundColor: form.cancellationPolicy === policy ? colors.primary : "transparent",
                        borderColor: form.cancellationPolicy === policy ? colors.primary : colors.border,
                      }}
                    >
                      <Text className="text-xs font-medium" style={{ color: form.cancellationPolicy === policy ? "#FFFFFF" : colors.foreground }}>
                        {policy}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        );
      case 6: // Review
        return (
          <View className="px-5 gap-3">
            <Text className="text-lg font-bold text-foreground">Review & Post</Text>
            <View className="p-4 rounded-2xl bg-surface border border-border gap-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Role</Text>
                <Text className="text-sm font-semibold text-foreground">{form.role || form.customRole || "Not set"}</Text>
              </View>
              <View className="h-px bg-border" />
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Date</Text>
                <Text className="text-sm font-semibold text-foreground">{form.date}</Text>
              </View>
              <View className="h-px bg-border" />
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Time</Text>
                <Text className="text-sm font-semibold text-foreground">{form.startTime} - {form.endTime}</Text>
              </View>
              <View className="h-px bg-border" />
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Pay Rate</Text>
                <Text className="text-sm font-bold" style={{ color: colors.success }}>${form.payRate}/hr</Text>
              </View>
              <View className="h-px bg-border" />
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Workers Needed</Text>
                <Text className="text-sm font-semibold text-foreground">{form.workersNeeded}</Text>
              </View>
              <View className="h-px bg-border" />
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Dress Code</Text>
                <Text className="text-sm font-semibold text-foreground">{form.dressCode}</Text>
              </View>
              <View className="h-px bg-border" />
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Instant Accept</Text>
                <Text className="text-sm font-semibold text-foreground">{form.instantAccept ? "Yes" : "No"}</Text>
              </View>
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pt-3 pb-2">
        <Pressable onPress={() => step > 0 ? setStep(step - 1) : router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground">Post a Shift</Text>
        <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <Text className="text-sm font-medium" style={{ color: colors.accent }}>Save Draft</Text>
        </Pressable>
      </View>

      {/* Progress Bar */}
      <View className="px-5 pb-4">
        <View className="flex-row gap-1.5">
          {STEPS.map((_, idx) => (
            <View
              key={idx}
              className="flex-1 h-1 rounded-full"
              style={{ backgroundColor: idx <= step ? colors.primary : colors.border }}
            />
          ))}
        </View>
        <Text className="text-xs text-muted mt-1.5">Step {step + 1} of {STEPS.length}: {STEPS[step]}</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {renderStep()}
      </ScrollView>

      {/* Bottom Button */}
      <View className="absolute bottom-0 left-0 right-0 p-5 bg-background border-t border-border">
        <Pressable
          onPress={() => {
            if (step < 6) setStep(step + 1);
            else setPosted(true);
          }}
          style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
        >
          <View className="py-4 rounded-xl items-center" style={{ backgroundColor: step === 6 ? colors.accent : colors.primary }}>
            <Text className="text-base font-bold text-background">
              {step === 6 ? "Post Shift" : "Continue"}
            </Text>
          </View>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
