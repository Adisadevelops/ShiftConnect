import { Text, View, Pressable, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

type Step = "email" | "code" | "reset" | "success";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const colors = useColors();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSendCode = () => setStep("code");
  const handleVerifyCode = () => setStep("reset");
  const handleResetPassword = () => setStep("success");

  if (step === "success") {
    return (
      <ScreenContainer edges={["top", "bottom", "left", "right"]}>
        <View className="flex-1 items-center justify-center px-6">
          <View className="w-20 h-20 rounded-3xl items-center justify-center mb-4" style={{ backgroundColor: colors.success + "15" }}>
            <IconSymbol name="checkmark.circle.fill" size={44} color={colors.success} />
          </View>
          <Text className="text-2xl font-bold text-foreground text-center">Password Reset!</Text>
          <Text className="text-sm text-muted text-center mt-2 leading-5">
            Your password has been successfully reset. You can now log in with your new password.
          </Text>
          <Pressable
            onPress={() => router.replace("/auth")}
            style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1, marginTop: 32, width: "100%" }]}
          >
            <View className="py-4 rounded-xl items-center" style={{ backgroundColor: colors.primary }}>
              <Text className="text-base font-bold text-background">Back to Login</Text>
            </View>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={["top", "bottom", "left", "right"]}>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-2">
        <Pressable onPress={() => {
          if (step === "email") router.back();
          else if (step === "code") setStep("email");
          else setStep("code");
        }} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground ml-4">Reset Password</Text>
      </View>

      <View className="flex-1 px-5 pt-8">
        {/* Step: Email */}
        {step === "email" && (
          <View className="gap-5">
            <View className="items-center">
              <View className="w-16 h-16 rounded-2xl items-center justify-center mb-3" style={{ backgroundColor: colors.primary + "15" }}>
                <IconSymbol name="envelope.fill" size={32} color={colors.primary} />
              </View>
              <Text className="text-xl font-bold text-foreground text-center">Forgot Password?</Text>
              <Text className="text-sm text-muted text-center mt-1 leading-5">
                Enter the email address associated with your account and we'll send you a verification code.
              </Text>
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Email Address</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="you@example.com"
                placeholderTextColor={colors.muted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            <Pressable onPress={handleSendCode} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
              <View className="py-4 rounded-xl items-center" style={{ backgroundColor: colors.primary }}>
                <Text className="text-base font-bold text-background">Send Verification Code</Text>
              </View>
            </Pressable>
          </View>
        )}

        {/* Step: Code */}
        {step === "code" && (
          <View className="gap-5">
            <View className="items-center">
              <View className="w-16 h-16 rounded-2xl items-center justify-center mb-3" style={{ backgroundColor: colors.primary + "15" }}>
                <IconSymbol name="lock.fill" size={32} color={colors.primary} />
              </View>
              <Text className="text-xl font-bold text-foreground text-center">Enter Code</Text>
              <Text className="text-sm text-muted text-center mt-1 leading-5">
                We sent a 6-digit code to {email || "your email"}. Enter it below.
              </Text>
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Verification Code</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground text-center tracking-widest"
                placeholder="000000"
                placeholderTextColor={colors.muted}
                value={code}
                onChangeText={setCode}
                keyboardType="number-pad"
                maxLength={6}
              />
            </View>
            <Pressable onPress={handleVerifyCode} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
              <View className="py-4 rounded-xl items-center" style={{ backgroundColor: colors.primary }}>
                <Text className="text-base font-bold text-background">Verify Code</Text>
              </View>
            </Pressable>
            <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, alignSelf: "center" }]}>
              <Text className="text-sm font-medium" style={{ color: colors.accent }}>Resend Code</Text>
            </Pressable>
          </View>
        )}

        {/* Step: Reset */}
        {step === "reset" && (
          <View className="gap-5">
            <View className="items-center">
              <View className="w-16 h-16 rounded-2xl items-center justify-center mb-3" style={{ backgroundColor: colors.primary + "15" }}>
                <IconSymbol name="lock.fill" size={32} color={colors.primary} />
              </View>
              <Text className="text-xl font-bold text-foreground text-center">New Password</Text>
              <Text className="text-sm text-muted text-center mt-1 leading-5">
                Create a strong password with at least 8 characters.
              </Text>
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">New Password</Text>
              <View className="flex-row items-center bg-surface border border-border rounded-xl px-4">
                <TextInput
                  className="flex-1 py-3.5 text-sm text-foreground"
                  placeholder="Enter new password"
                  placeholderTextColor={colors.muted}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  secureTextEntry={!showPassword}
                />
                <Pressable onPress={() => setShowPassword(!showPassword)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                  <IconSymbol name={showPassword ? "eye.slash.fill" : "eye.fill"} size={20} color={colors.muted} />
                </Pressable>
              </View>
            </View>
            <View>
              <Text className="text-sm font-medium text-foreground mb-1.5">Confirm Password</Text>
              <TextInput
                className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
                placeholder="Confirm new password"
                placeholderTextColor={colors.muted}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showPassword}
              />
            </View>
            <Pressable onPress={handleResetPassword} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
              <View className="py-4 rounded-xl items-center" style={{ backgroundColor: colors.primary }}>
                <Text className="text-base font-bold text-background">Reset Password</Text>
              </View>
            </Pressable>
          </View>
        )}
      </View>
    </ScreenContainer>
  );
}
