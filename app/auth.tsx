import { ScrollView, Text, View, Pressable, TextInput, ActivityIndicator, Platform } from "react-native";
import { useRouter } from "expo-router";
import { useState, useCallback } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { startOAuthLogin } from "@/constants/oauth";
import { useAuth } from "@/hooks/use-auth";

export default function AuthScreen() {
  const router = useRouter();
  const colors = useColors();
  const { isAuthenticated, loading: authLoading } = useAuth({ autoFetch: true });
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // If already authenticated, redirect
  if (isAuthenticated && !authLoading) {
    router.replace("/(tabs)");
    return null;
  }

  const handleOAuthLogin = useCallback(async () => {
    try {
      setIsLoading(true);
      await startOAuthLogin();
    } catch (err) {
      console.error("[Auth] OAuth login failed:", err);
    } finally {
      // On web, page will redirect; on native, app will reopen via deep link
      if (Platform.OS !== "web") {
        setIsLoading(false);
      }
    }
  }, []);

  const handleEmailLogin = useCallback(() => {
    // For demo: navigate to tabs directly with local data
    // In production, this would call a backend email/password endpoint
    router.replace("/(tabs)");
  }, [router]);

  const handleSignUp = useCallback(() => {
    router.push("/onboarding");
  }, [router]);

  const handleForgotPassword = useCallback(() => {
    router.push("/forgot-password");
  }, [router]);

  return (
    <ScreenContainer edges={["top", "bottom", "left", "right"]}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center", paddingHorizontal: 24 }}>
        {/* Logo */}
        <View className="items-center mb-8">
          <View className="w-16 h-16 rounded-2xl bg-primary items-center justify-center mb-3">
            <Text className="text-2xl font-bold text-background">P</Text>
          </View>
          <Text className="text-2xl font-bold text-foreground">Punchkard</Text>
          <Text className="text-sm text-muted mt-1">{isLogin ? "Welcome back!" : "Create your account"}</Text>
        </View>

        {/* Form */}
        <View className="gap-4">
          <View>
            <Text className="text-sm font-medium text-foreground mb-1.5">Email</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl px-4 py-3.5 text-sm text-foreground"
              placeholder="you@example.com"
              placeholderTextColor={colors.muted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="next"
            />
          </View>
          <View>
            <Text className="text-sm font-medium text-foreground mb-1.5">Password</Text>
            <View className="flex-row items-center bg-surface border border-border rounded-xl px-4">
              <TextInput
                className="flex-1 py-3.5 text-sm text-foreground"
                placeholder="Enter your password"
                placeholderTextColor={colors.muted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                returnKeyType="done"
              />
              <Pressable onPress={() => setShowPassword(!showPassword)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
                <IconSymbol name={showPassword ? "eye.slash.fill" : "eye.fill"} size={20} color={colors.muted} />
              </Pressable>
            </View>
          </View>

          {isLogin && (
            <Pressable onPress={handleForgotPassword} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, alignSelf: "flex-end" }]}>
              <Text className="text-sm font-medium" style={{ color: colors.accent }}>Forgot Password?</Text>
            </Pressable>
          )}

          <Pressable
            onPress={isLogin ? handleEmailLogin : handleSignUp}
            style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
          >
            <View className="py-4 rounded-xl items-center mt-2" style={{ backgroundColor: colors.primary }}>
              <Text className="text-base font-bold text-background">{isLogin ? "Log In" : "Create Account"}</Text>
            </View>
          </Pressable>
        </View>

        {/* Divider */}
        <View className="flex-row items-center my-6">
          <View className="flex-1 h-px bg-border" />
          <Text className="text-xs text-muted mx-4">or continue with</Text>
          <View className="flex-1 h-px bg-border" />
        </View>

        {/* OAuth Login */}
        <Pressable
          onPress={handleOAuthLogin}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          disabled={isLoading}
        >
          <View className="flex-row items-center justify-center py-3.5 rounded-xl border border-border bg-surface gap-2">
            {isLoading ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <>
                <IconSymbol name="globe" size={20} color={colors.foreground} />
                <Text className="text-sm font-medium text-foreground">Continue with Manus Account</Text>
              </>
            )}
          </View>
        </Pressable>

        {/* Social Buttons */}
        <View className="flex-row gap-3 mt-3">
          <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}>
            <View className="flex-row items-center justify-center py-3.5 rounded-xl border border-border bg-surface gap-2">
              <IconSymbol name="globe" size={20} color={colors.foreground} />
              <Text className="text-sm font-medium text-foreground">Google</Text>
            </View>
          </Pressable>
          <Pressable style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}>
            <View className="flex-row items-center justify-center py-3.5 rounded-xl border border-border bg-surface gap-2">
              <IconSymbol name="globe" size={20} color={colors.foreground} />
              <Text className="text-sm font-medium text-foreground">Apple</Text>
            </View>
          </Pressable>
        </View>

        {/* Toggle */}
        <View className="flex-row items-center justify-center mt-6">
          <Text className="text-sm text-muted">{isLogin ? "Don't have an account? " : "Already have an account? "}</Text>
          <Pressable onPress={() => setIsLogin(!isLogin)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
            <Text className="text-sm font-bold" style={{ color: colors.accent }}>{isLogin ? "Sign Up" : "Log In"}</Text>
          </Pressable>
        </View>

        {/* Skip for Demo */}
        <Pressable
          onPress={() => router.replace("/(tabs)")}
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, alignSelf: "center", marginTop: 16 }]}
        >
          <Text className="text-xs text-muted underline">Skip for now (Demo Mode)</Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}
