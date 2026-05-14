import { FlatList, Text, View, Pressable, TextInput, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { useState, useCallback, useMemo } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { sampleShifts } from "@/lib/seed-data";
import type { Shift } from "@/lib/store";

const SORT_OPTIONS = ["Nearest", "Highest Pay", "Soonest", "Best Match"];

export default function BrowseShifts() {
  const router = useRouter();
  const colors = useColors();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("Nearest");
  const [showFilters, setShowFilters] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");

  const filteredShifts = useMemo(() => {
    let result = [...sampleShifts];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.role.toLowerCase().includes(q) ||
          s.employerName.toLowerCase().includes(q) ||
          s.location.toLowerCase().includes(q)
      );
    }
    if (selectedRoles.length > 0) {
      result = result.filter((s) => selectedRoles.includes(s.role));
    }
    if (sortBy === "Highest Pay") result.sort((a, b) => b.payRate - a.payRate);
    else if (sortBy === "Nearest") result.sort((a, b) => (a.distance || 99) - (b.distance || 99));
    else if (sortBy === "Soonest") result.sort((a, b) => a.date.localeCompare(b.date));
    return result;
  }, [search, sortBy, selectedRoles]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const roleFilters = ["Server", "Cashier", "Barista", "Event Staff", "Bank Teller", "Warehouse Associate"];

  const renderShiftCard = useCallback(
    ({ item }: { item: Shift }) => (
      <Pressable
        onPress={() => router.push({ pathname: "/shift-detail", params: { id: item.id } })}
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, marginHorizontal: 20, marginBottom: 12 }]}
      >
        <View className="p-4 rounded-2xl bg-surface border border-border">
          <View className="flex-row items-start">
            <View className="w-11 h-11 rounded-xl bg-primary/10 items-center justify-center mr-3">
              <IconSymbol name="briefcase.fill" size={22} color={colors.primary} />
            </View>
            <View className="flex-1">
              <View className="flex-row items-center justify-between">
                <Text className="text-base font-bold text-foreground" numberOfLines={1}>{item.role}</Text>
                <Text className="text-base font-bold" style={{ color: colors.success }}>${item.payRate}/hr</Text>
              </View>
              <Text className="text-sm text-muted mt-0.5">{item.employerName}</Text>
              <View className="flex-row items-center mt-0.5">
                <IconSymbol name="star.fill" size={12} color="#FBBF24" />
                <Text className="text-xs text-muted ml-1">{item.employerRating}</Text>
              </View>
            </View>
          </View>

          <View className="flex-row items-center mt-3 gap-4">
            <View className="flex-row items-center gap-1">
              <IconSymbol name="calendar" size={13} color={colors.muted} />
              <Text className="text-xs text-muted">{item.date}</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <IconSymbol name="clock.fill" size={13} color={colors.muted} />
              <Text className="text-xs text-muted">{item.startTime} - {item.endTime}</Text>
            </View>
          </View>

          <View className="flex-row items-center mt-2 justify-between">
            <View className="flex-row items-center gap-1">
              <IconSymbol name="location.fill" size={13} color={colors.muted} />
              <Text className="text-xs text-muted">{item.location} · {item.distance}mi</Text>
            </View>
            <Text className="text-xs text-muted">~${item.estimatedTotal} total</Text>
          </View>

          <View className="flex-row mt-2.5 gap-1.5 flex-wrap">
            {item.isUrgent && (
              <View className="px-2 py-0.5 rounded-full bg-error/10">
                <Text className="text-[10px] font-bold" style={{ color: colors.error }}>Urgent</Text>
              </View>
            )}
            {item.isInstantAccept && (
              <View className="px-2 py-0.5 rounded-full bg-success/10">
                <Text className="text-[10px] font-bold" style={{ color: colors.success }}>Instant Accept</Text>
              </View>
            )}
            {item.hasBonus && (
              <View className="px-2 py-0.5 rounded-full bg-warning/10">
                <Text className="text-[10px] font-bold" style={{ color: colors.warning }}>+${item.bonusAmount} Bonus</Text>
              </View>
            )}
            <View className="px-2 py-0.5 rounded-full bg-primary/10">
              <Text className="text-[10px] font-medium" style={{ color: colors.primary }}>
                {item.workersFilled}/{item.workersNeeded} filled
              </Text>
            </View>
          </View>
        </View>
      </Pressable>
    ),
    [colors, router]
  );

  // Map View - visual representation of shifts on a map-like grid
  const renderMapView = () => {
    // Group shifts by rough location
    const locationGroups = filteredShifts.reduce((acc, shift) => {
      const loc = shift.location.split(",")[0].trim();
      if (!acc[loc]) acc[loc] = [];
      acc[loc].push(shift);
      return acc;
    }, {} as Record<string, Shift[]>);

    return (
      <View className="flex-1 mx-5 mt-2">
        {/* Map placeholder with pins */}
        <View className="flex-1 rounded-2xl bg-surface border border-border overflow-hidden" style={{ minHeight: 300 }}>
          {/* Map background with grid */}
          <View className="flex-1 p-4">
            <View className="flex-1 rounded-xl bg-primary/5 border border-primary/10 items-center justify-center relative">
              <IconSymbol name="map.fill" size={40} color={colors.primary + "40"} />
              <Text className="text-sm text-muted mt-2">Map View</Text>
              <Text className="text-xs text-muted mt-0.5">Showing {filteredShifts.length} shifts nearby</Text>

              {/* Simulated map pins */}
              {filteredShifts.slice(0, 6).map((shift, idx) => {
                const positions: Array<{ top: number; left: number }> = [
                  { top: 30, left: 40 },
                  { top: 50, left: 150 },
                  { top: 90, left: 80 },
                  { top: 110, left: 180 },
                  { top: 140, left: 50 },
                  { top: 70, left: 200 },
                ];
                const pos = positions[idx] || positions[0];
                return (
                  <Pressable
                    key={shift.id}
                    onPress={() => router.push({ pathname: "/shift-detail", params: { id: shift.id } })}
                    style={({ pressed }) => [{
                      position: "absolute" as const,
                      top: pos.top,
                      left: pos.left,
                      opacity: pressed ? 0.7 : 1,
                    }]}
                  >
                    <View className="items-center">
                      <View className="px-2 py-1 rounded-lg mb-1" style={{ backgroundColor: colors.primary }}>
                        <Text className="text-[10px] font-bold text-background">${shift.payRate}/hr</Text>
                      </View>
                      <View className="w-3 h-3 rounded-full" style={{ backgroundColor: colors.primary }} />
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        {/* Bottom sheet-style list */}
        <View className="mt-3">
          <Text className="text-sm font-semibold text-foreground mb-2">Nearby Shifts</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={filteredShifts}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ gap: 12 }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => router.push({ pathname: "/shift-detail", params: { id: item.id } })}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, width: 240 }]}
              >
                <View className="p-3 rounded-xl bg-surface border border-border">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-bold text-foreground" numberOfLines={1}>{item.role}</Text>
                    <Text className="text-sm font-bold" style={{ color: colors.success }}>${item.payRate}/hr</Text>
                  </View>
                  <Text className="text-xs text-muted mt-0.5">{item.employerName}</Text>
                  <View className="flex-row items-center mt-1 gap-3">
                    <View className="flex-row items-center gap-0.5">
                      <IconSymbol name="location.fill" size={10} color={colors.muted} />
                      <Text className="text-[10px] text-muted">{item.distance}mi</Text>
                    </View>
                    <View className="flex-row items-center gap-0.5">
                      <IconSymbol name="clock.fill" size={10} color={colors.muted} />
                      <Text className="text-[10px] text-muted">{item.startTime}</Text>
                    </View>
                  </View>
                </View>
              </Pressable>
            )}
          />
        </View>
      </View>
    );
  };

  return (
    <ScreenContainer>
      {/* Search Bar */}
      <View className="px-5 pt-3 pb-2">
        <View className="flex-row items-center gap-2">
          <View className="flex-1 flex-row items-center bg-surface border border-border rounded-xl px-3 py-2.5">
            <IconSymbol name="magnifyingglass" size={18} color={colors.muted} />
            <TextInput
              className="flex-1 ml-2 text-sm text-foreground"
              placeholder="Search roles, employers..."
              placeholderTextColor={colors.muted}
              value={search}
              onChangeText={setSearch}
              returnKeyType="search"
            />
          </View>
          {/* Map/List Toggle */}
          <Pressable
            onPress={() => setViewMode(viewMode === "list" ? "map" : "list")}
            style={({ pressed }) => [{
              opacity: pressed ? 0.7 : 1,
              backgroundColor: viewMode === "map" ? colors.accent : colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
              borderRadius: 12,
              padding: 10,
            }]}
          >
            <IconSymbol name={viewMode === "list" ? "map.fill" : "list.bullet"} size={20} color={viewMode === "map" ? "#FFFFFF" : colors.foreground} />
          </Pressable>
          <Pressable
            onPress={() => setShowFilters(!showFilters)}
            style={({ pressed }) => [{
              opacity: pressed ? 0.7 : 1,
              backgroundColor: showFilters ? colors.primary : colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
              borderRadius: 12,
              padding: 10,
            }]}
          >
            <IconSymbol name="slider.horizontal.3" size={20} color={showFilters ? "#FFFFFF" : colors.foreground} />
          </Pressable>
        </View>
      </View>

      {/* Sort & Filter Bar */}
      <View className="px-5 pb-2">
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={SORT_OPTIONS}
          keyExtractor={(item) => item}
          contentContainerStyle={{ gap: 8 }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSortBy(item)}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            >
              <View
                className="px-3 py-1.5 rounded-full border"
                style={{
                  backgroundColor: sortBy === item ? colors.primary : "transparent",
                  borderColor: sortBy === item ? colors.primary : colors.border,
                }}
              >
                <Text
                  className="text-xs font-medium"
                  style={{ color: sortBy === item ? "#FFFFFF" : colors.foreground }}
                >
                  {item}
                </Text>
              </View>
            </Pressable>
          )}
        />
      </View>

      {/* Role Filters (expandable) */}
      {showFilters && (
        <View className="px-5 pb-3">
          <Text className="text-xs font-semibold text-muted mb-2">Filter by Role</Text>
          <View className="flex-row flex-wrap gap-2">
            {roleFilters.map((role) => {
              const selected = selectedRoles.includes(role);
              return (
                <Pressable
                  key={role}
                  onPress={() =>
                    setSelectedRoles((prev) =>
                      selected ? prev.filter((r) => r !== role) : [...prev, role]
                    )
                  }
                  style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                >
                  <View
                    className="px-3 py-1.5 rounded-full border"
                    style={{
                      backgroundColor: selected ? colors.accent : "transparent",
                      borderColor: selected ? colors.accent : colors.border,
                    }}
                  >
                    <Text className="text-xs font-medium" style={{ color: selected ? "#FFFFFF" : colors.foreground }}>
                      {role}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}

      {/* Results Count */}
      <View className="px-5 pb-2">
        <Text className="text-xs text-muted">{filteredShifts.length} shifts available</Text>
      </View>

      {/* Content */}
      {viewMode === "map" ? (
        renderMapView()
      ) : (
        <FlatList
          data={filteredShifts}
          keyExtractor={(item) => item.id}
          renderItem={renderShiftCard}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
          ListEmptyComponent={
            <View className="items-center justify-center py-16 px-8">
              <IconSymbol name="magnifyingglass" size={40} color={colors.muted} />
              <Text className="text-base font-semibold text-foreground mt-4">No shifts found</Text>
              <Text className="text-sm text-muted text-center mt-1">Try expanding your search or adjusting filters.</Text>
              <Pressable
                onPress={() => { setSearch(""); setSelectedRoles([]); }}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, marginTop: 16 }]}
              >
                <View className="bg-accent px-5 py-2.5 rounded-full">
                  <Text className="text-background font-semibold text-sm">Clear Filters</Text>
                </View>
              </Pressable>
            </View>
          }
        />
      )}
    </ScreenContainer>
  );
}
