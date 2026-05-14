import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState, useEffect, useRef } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";

interface ActiveWorker {
  id: string;
  name: string;
  role: string;
  clockedInAt: string;
  elapsed: number;
  status: "active" | "on_break" | "late";
}

const activeWorkers: ActiveWorker[] = [
  { id: "w1", name: "Marcus Johnson", role: "Server", clockedInAt: "10:58 AM", elapsed: 7320, status: "active" },
  { id: "w2", name: "Sarah Chen", role: "Server", clockedInAt: "11:02 AM", elapsed: 7080, status: "active" },
  { id: "w3", name: "David Williams", role: "Server", clockedInAt: "11:15 AM", elapsed: 6300, status: "on_break" },
];

export default function ShiftMonitorScreen() {
  const router = useRouter();
  const colors = useColors();
  const { shiftId } = useLocalSearchParams<{ shiftId: string }>();
  const [workers, setWorkers] = useState(activeWorkers);
  const [tick, setTick] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTick((prev) => prev + 1);
      setWorkers((prev) => prev.map((w) => ({ ...w, elapsed: w.elapsed + 1 })));
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h ${m.toString().padStart(2, "0")}m`;
  };

  const activeCount = workers.filter((w) => w.status === "active").length;
  const breakCount = workers.filter((w) => w.status === "on_break").length;

  return (
    <ScreenContainer>
      {/* Header */}
      <View className="flex-row items-center px-5 pt-3 pb-2">
        <Pressable onPress={() => router.back()} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
          <IconSymbol name="arrow.left" size={24} color={colors.foreground} />
        </Pressable>
        <View className="ml-4 flex-1">
          <Text className="text-lg font-bold text-foreground">Active Shift Monitor</Text>
          <Text className="text-xs text-muted">Server · The Grand Hotel · 11 AM - 5 PM</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Status Overview */}
        <View className="flex-row mx-5 mt-3 gap-2">
          <View className="flex-1 p-3 rounded-xl bg-success/10 items-center">
            <Text className="text-xl font-bold" style={{ color: colors.success }}>{activeCount}</Text>
            <Text className="text-[10px] text-muted">Working</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-warning/10 items-center">
            <Text className="text-xl font-bold" style={{ color: colors.warning }}>{breakCount}</Text>
            <Text className="text-[10px] text-muted">On Break</Text>
          </View>
          <View className="flex-1 p-3 rounded-xl bg-surface border border-border items-center">
            <Text className="text-xl font-bold text-foreground">3/3</Text>
            <Text className="text-[10px] text-muted">Filled</Text>
          </View>
        </View>

        {/* Shift Progress */}
        <View className="mx-5 mt-4 p-4 rounded-2xl bg-surface border border-border">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-sm font-semibold text-foreground">Shift Progress</Text>
            <Text className="text-xs text-muted">2h 2m / 6h</Text>
          </View>
          <View className="h-2 rounded-full bg-border overflow-hidden">
            <View className="h-full rounded-full" style={{ width: "34%", backgroundColor: colors.primary }} />
          </View>
          <View className="flex-row items-center justify-between mt-2">
            <Text className="text-xs text-muted">11:00 AM</Text>
            <Text className="text-xs text-muted">5:00 PM</Text>
          </View>
        </View>

        {/* Workers List */}
        <View className="mt-5 px-5">
          <Text className="text-lg font-bold text-foreground mb-3">Workers</Text>
          {workers.map((worker) => (
            <View key={worker.id} className="p-4 rounded-2xl bg-surface border border-border mb-3">
              <View className="flex-row items-center">
                <View className="w-11 h-11 rounded-full bg-primary items-center justify-center mr-3">
                  <Text className="text-background font-bold">{worker.name.charAt(0)}</Text>
                </View>
                <View className="flex-1">
                  <View className="flex-row items-center gap-2">
                    <Text className="text-sm font-bold text-foreground">{worker.name}</Text>
                    <View
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: worker.status === "active" ? colors.success : worker.status === "on_break" ? colors.warning : colors.error }}
                    />
                  </View>
                  <Text className="text-xs text-muted">{worker.role} · Clocked in {worker.clockedInAt}</Text>
                </View>
                <View className="items-end">
                  <Text className="text-sm font-bold text-foreground">{formatTime(worker.elapsed)}</Text>
                  <Text className="text-[10px] capitalize" style={{
                    color: worker.status === "active" ? colors.success : worker.status === "on_break" ? colors.warning : colors.error,
                  }}>
                    {worker.status === "on_break" ? "On Break" : worker.status}
                  </Text>
                </View>
              </View>

              {/* Actions */}
              <View className="flex-row gap-2 mt-3">
                <Pressable
                  onPress={() => router.push({ pathname: "/chat", params: { id: "new" } })}
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
                >
                  <View className="py-2 rounded-lg items-center border border-border">
                    <Text className="text-xs font-medium text-foreground">Message</Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => router.push({ pathname: "/worker-view", params: { id: worker.id } })}
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, flex: 1 }]}
                >
                  <View className="py-2 rounded-lg items-center border border-border">
                    <Text className="text-xs font-medium text-foreground">View Profile</Text>
                  </View>
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        {/* Cost Tracker */}
        <View className="mx-5 mt-2 p-4 rounded-2xl bg-primary">
          <Text className="text-sm font-medium text-background/70">Running Cost</Text>
          <Text className="text-3xl font-bold text-background mt-1">
            ${workers.reduce((sum, w) => sum + (w.elapsed / 3600) * 18, 0).toFixed(2)}
          </Text>
          <Text className="text-xs text-background/60 mt-1">{workers.length} workers × $18/hr</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
