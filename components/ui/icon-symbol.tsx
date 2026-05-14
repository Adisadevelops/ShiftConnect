import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight, SymbolViewProps } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<string, ComponentProps<typeof MaterialIcons>["name"]>;
type IconSymbolName = keyof typeof MAPPING;

const MAPPING = {
  // Tab icons - Worker
  "house.fill": "home",
  "magnifyingglass": "search",
  "calendar": "event",
  "bubble.left.fill": "chat",
  "person.fill": "person",
  // Tab icons - Employer
  "plus.circle.fill": "add-circle",
  "list.bullet": "list",
  "gearshape.fill": "settings",
  // Navigation
  "chevron.left": "chevron-left",
  "chevron.right": "chevron-right",
  "chevron.down": "keyboard-arrow-down",
  "xmark": "close",
  "arrow.left": "arrow-back",
  // Actions
  "paperplane.fill": "send",
  "bell.fill": "notifications",
  "star.fill": "star",
  "star": "star-border",
  "heart.fill": "favorite",
  "heart": "favorite-border",
  "location.fill": "location-on",
  "clock.fill": "access-time",
  "dollarsign.circle.fill": "attach-money",
  "checkmark.circle.fill": "check-circle",
  "exclamationmark.triangle.fill": "warning",
  "shield.checkmark": "verified-user",
  "camera.fill": "camera-alt",
  "photo.fill": "photo",
  "doc.fill": "description",
  "pencil": "edit",
  "trash.fill": "delete",
  "square.and.arrow.up": "share",
  "flag.fill": "flag",
  "bolt.fill": "flash-on",
  "map.fill": "map",
  "pin.fill": "push-pin",
  "briefcase.fill": "work",
  "building.2.fill": "business",
  "person.2.fill": "people",
  "creditcard.fill": "credit-card",
  "lock.fill": "lock",
  "eye.fill": "visibility",
  "eye.slash.fill": "visibility-off",
  "info.circle.fill": "info",
  "questionmark.circle.fill": "help",
  "power": "logout",
  "arrow.clockwise": "refresh",
  "line.3.horizontal.decrease": "filter-list",
  "slider.horizontal.3": "tune",
  "chart.bar.fill": "bar-chart",
  "checkmark": "check",
  "minus": "remove",
  "plus": "add",
  "ellipsis": "more-horiz",
  "phone.fill": "phone",
  "envelope.fill": "email",
  "globe": "language",
  "hand.raised.fill": "pan-tool",
  "play.fill": "play-arrow",
  "pause.fill": "pause",
  "stop.fill": "stop",
} as IconMapping;

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  const mappedName = MAPPING[name as string] || "help-outline";
  return <MaterialIcons color={color} size={size} name={mappedName} style={style} />;
}
