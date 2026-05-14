import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

const reviews = [
  { id: "r1", employer: "The Grand Hotel", role: "Server", date: "May 10, 2026", rating: 5, comment: "Excellent worker! Very professional, arrived on time, and handled all tasks with great attention to detail. Would hire again." },
  { id: "r2", employer: "Skyline Rooftop Bar", role: "Bartender", date: "May 8, 2026", rating: 5, comment: "Great bartender. Fast, friendly, and knew the drinks well. Customers loved them." },
  { id: "r3", employer: "QuickBite Express", role: "Cashier", date: "May 6, 2026", rating: 4, comment: "Good work overall. Handled the register well during a busy rush." },
  { id: "r4", employer: "Atlanta Convention Center", role: "Event Staff", date: "May 5, 2026", rating: 5, comment: "Outstanding team player. Helped with setup and managed guest registration flawlessly." },
  { id: "r5", employer: "Olive Garden", role: "Server", date: "May 3, 2026", rating: 4, comment: "Solid performance. Friendly with guests and quick on their feet." },
];

const ratingBreakdown = [
  { stars: 5, count: 8 },
  { stars: 4, count: 3 },
  { stars: 3, count: 1 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
];

const totalReviews = ratingBreakdown.reduce((sum, r) => sum + r.count, 0);
const avgRating = ratingBreakdown.reduce((sum, r) => sum + r.stars * r.count, 0) / totalReviews;
const maxCount = Math.max(...ratingBreakdown.map((r) => r.count), 1);

export default function RatingsScreen() {
  const router = useRouter();
  const colors = useColors();

  return (
    <ScreenContainer>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <Text className="text-lg font-bold text-foreground ml-4">Ratings & Reviews</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Summary Card */}
        <View className="mx-5 mt-3 p-5 rounded-2xl bg-surface border border-border">
          <View className="flex-row items-center gap-5">
            <View className="items-center">
              <Text className="text-4xl font-bold text-foreground">{avgRating.toFixed(1)}</Text>
              <View className="flex-row mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <IconSymbol
                    key={star}
                    name={star <= Math.round(avgRating) ? "star.fill" : "star"}
                    size={16}
                    color={star <= Math.round(avgRating) ? "#FBBF24" : colors.border}
                  />
                ))}
              </View>
              <Text className="text-xs text-muted mt-1">{totalReviews} reviews</Text>
            </View>

            <View className="flex-1">
              {ratingBreakdown.map((item) => (
                <View key={item.stars} className="flex-row items-center gap-2 mb-1">
                  <Text className="text-xs text-muted w-3">{item.stars}</Text>
                  <IconSymbol name="star.fill" size={10} color="#FBBF24" />
                  <View className="flex-1 h-2 rounded-full bg-border overflow-hidden">
                    <View
                      className="h-full rounded-full"
                      style={{
                        width: `${(item.count / maxCount) * 100}%`,
                        backgroundColor: colors.primary,
                      }}
                    />
                  </View>
                  <Text className="text-xs text-muted w-4 text-right">{item.count}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Badges */}
        <View className="mx-5 mt-4">
          <Text className="text-sm font-semibold text-foreground mb-2">Badges Earned</Text>
          <View className="flex-row gap-3">
            <View className="flex-1 p-3 rounded-xl bg-success/10 items-center">
              <IconSymbol name="bolt.fill" size={20} color={colors.success} />
              <Text className="text-[10px] font-semibold text-foreground mt-1">Reliable</Text>
              <Text className="text-[9px] text-muted">95% on-time</Text>
            </View>
            <View className="flex-1 p-3 rounded-xl bg-primary/10 items-center">
              <IconSymbol name="star.fill" size={20} color={colors.primary} />
              <Text className="text-[10px] font-semibold text-foreground mt-1">Top Rated</Text>
              <Text className="text-[9px] text-muted">4.5+ avg</Text>
            </View>
            <View className="flex-1 p-3 rounded-xl bg-warning/10 items-center">
              <IconSymbol name="heart.fill" size={20} color={colors.warning} />
              <Text className="text-[10px] font-semibold text-foreground mt-1">Repeat Hire</Text>
              <Text className="text-[9px] text-muted">67% return</Text>
            </View>
          </View>
        </View>

        {/* Reviews List */}
        <View className="mt-5 px-5">
          <Text className="text-lg font-bold text-foreground mb-3">Recent Reviews</Text>
          {reviews.map((review) => (
            <View key={review.id} className="p-4 rounded-2xl bg-surface border border-border mb-3">
              <View className="flex-row items-center justify-between mb-2">
                <View className="flex-row items-center gap-2">
                  <View className="w-8 h-8 rounded-full bg-primary/10 items-center justify-center">
                    <IconSymbol name="building.2.fill" size={14} color={colors.primary} />
                  </View>
                  <View>
                    <Text className="text-sm font-semibold text-foreground">{review.employer}</Text>
                    <Text className="text-xs text-muted">{review.role} · {review.date}</Text>
                  </View>
                </View>
                <View className="flex-row">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <IconSymbol
                      key={star}
                      name={star <= review.rating ? "star.fill" : "star"}
                      size={12}
                      color={star <= review.rating ? "#FBBF24" : colors.border}
                    />
                  ))}
                </View>
              </View>
              <Text className="text-sm text-foreground leading-5">{review.comment}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
