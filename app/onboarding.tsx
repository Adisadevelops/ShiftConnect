import { Text, View, Pressable, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

const { width } = Dimensions.get("window");

const slides = [
  {
    icon: "magnifyingglass" as const,
    title: "Find Shifts Near You",
    subtitle: "Browse hundreds of available shifts in finance, hospitality, events, fast food, and more.",
  },
  {
    icon: "calendar" as const,
    title: "Work on Your Schedule",
    subtitle: "Choose when and where you work. Accept shifts that fit your life.",
  },
  {
    icon: "dollarsign.circle.fill" as const,
    title: "Get Paid Fast",
    subtitle: "Earn competitive pay with same-day cashout options. No waiting for payday.",
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const colors = useColors();
  const [step, setStep] = useState(0); // 0-2 = carousel, 3 = role selection

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
    else setStep(3);
  };

  const handleSelectRole = (role: "worker" | "employer") => {
    if (role === "worker") {
      router.push("/signup-worker");
    } else {
      router.push("/signup-employer");
    }
  };

  // Role Selection
  if (step === 3) {
    return (
      <ScreenContainer edges={["top", "bottom", "left", "right"]}>
        <View className="flex-1 px-6 justify-center">
          <Text className="text-3xl font-bold text-foreground text-center">How will you use Punchkard?</Text>
          <Text className="text-base text-muted text-center mt-2">You can always switch later.</Text>

          <View className="mt-10 gap-4">
            <Pressable
              onPress={() => handleSelectRole("worker")}
              style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }]}
            >
              <View className="p-6 rounded-2xl border-2 border-primary bg-primary/5">
                <View className="flex-row items-center gap-4">
                  <View className="w-14 h-14 rounded-2xl bg-primary items-center justify-center">
                    <IconSymbol name="person.fill" size={28} color="#FFFFFF" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-lg font-bold text-foreground">Find Work</Text>
                    <Text className="text-sm text-muted mt-0.5">Browse and accept shifts near you</Text>
                  </View>
                  <IconSymbol name="chevron.right" size={20} color={colors.primary} />
                </View>
              </View>
            </Pressable>

            <Pressable
              onPress={() => handleSelectRole("employer")}
              style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }]}
            >
              <View className="p-6 rounded-2xl border-2 border-accent bg-accent/5">
                <View className="flex-row items-center gap-4">
                  <View className="w-14 h-14 rounded-2xl items-center justify-center" style={{ backgroundColor: colors.accent }}>
                    <IconSymbol name="building.2.fill" size={28} color="#FFFFFF" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-lg font-bold text-foreground">Hire Workers</Text>
                    <Text className="text-sm text-muted mt-0.5">Post shifts and find qualified staff</Text>
                  </View>
                  <IconSymbol name="chevron.right" size={20} color={colors.accent} />
                </View>
              </View>
            </Pressable>
          </View>
        </View>
      </ScreenContainer>
    );
  }

  // Carousel
  const slide = slides[step];
  return (
    <ScreenContainer edges={["top", "bottom", "left", "right"]}>
      <View className="flex-1 px-6 justify-center items-center">
        {/* Skip */}
        <View className="absolute top-4 right-6">
          <Pressable onPress={() => setStep(3)} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
            <Text className="text-sm font-medium" style={{ color: colors.accent }}>Skip</Text>
          </Pressable>
        </View>

        {/* Icon */}
        <View className="w-28 h-28 rounded-3xl items-center justify-center mb-8" style={{ backgroundColor: colors.primary + "15" }}>
          <IconSymbol name={slide.icon} size={56} color={colors.primary} />
        </View>

        {/* Content */}
        <Text className="text-2xl font-bold text-foreground text-center">{slide.title}</Text>
        <Text className="text-base text-muted text-center mt-3 px-4 leading-6">{slide.subtitle}</Text>

        {/* Dots */}
        <View className="flex-row gap-2 mt-8">
          {slides.map((_, idx) => (
            <View
              key={idx}
              className="rounded-full"
              style={{
                width: step === idx ? 24 : 8,
                height: 8,
                backgroundColor: step === idx ? colors.primary : colors.border,
              }}
            />
          ))}
        </View>
      </View>

      {/* Bottom Button */}
      <View className="px-6 pb-8">
        <Pressable onPress={handleNext} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
          <View className="py-4 rounded-xl items-center" style={{ backgroundColor: colors.primary }}>
            <Text className="text-base font-bold text-background">
              {step === 2 ? "Get Started" : "Next"}
            </Text>
          </View>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
