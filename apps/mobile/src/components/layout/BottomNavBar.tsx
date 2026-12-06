import { useEffect, useState } from "react";
import { Pressable, View, Text, StyleSheet } from "react-native";
import { router, usePathname, type Href } from "expo-router";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import {
  House,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  UserRound,
} from "lucide-react-native";

import { colors } from "@/constants/color";

const tabs = [
  { label: "Home", route: "/", icon: House },
  { label: "Plan", route: "/plan", icon: CalendarDays },
  { label: "Progress", route: "/progress", icon: ChartNoAxesColumnIncreasing },
  { label: "Profile", route: "/profile", icon: UserRound },
] as const;
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function BottomNavBar() {
  const pathname = usePathname();

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {tabs.map(({ label, route, icon: Icon }) => {
          const active = pathname === route || (route === "/" && pathname === "/index");

          return (
            <NavTab
              key={label}
              label={label}
              route={route}
              Icon={Icon}
              active={active}
            />
          );
        })}
      </View>
    </View>
  );
}

function NavTab({
  label,
  route,
  Icon,
  active,
}: {
  label: string;
  route: string;
  Icon: (typeof tabs)[number]["icon"];
  active: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const hoverProgress = useSharedValue(0);

  useEffect(() => {
    hoverProgress.value = withTiming(hovered && !active ? 1 : 0, { duration: 180 });
  }, [active, hovered, hoverProgress]);

  const hoverStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      hoverProgress.value,
      [0, 1],
      ["#FFFFFF", colors.border],
    ),
  }));
  const highlighted = active || hovered;

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={() => router.push(route as Href)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      style={[styles.tab, hoverStyle, active && styles.activeTab]}
    >
      <View style={styles.iconContainer}>
        <Icon size={20} color={active ? colors.white : highlighted ? colors.textSecondary : colors.text} />
      </View>

      <Text
        style={[
          styles.label,
          highlighted && !active && styles.hoveredLabel,
          active && styles.activeLabel,
        ]}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 10,
  },

  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 36,
    padding: 6,
  },

  tab: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    gap: 3,
    minHeight: 58,
    borderRadius: 30,
  },

  activeTab: {
    backgroundColor: colors.black,
  },

  iconContainer: {
    width: 36,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },

  label: {
    color: colors.text,
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
  },

  hoveredLabel: {
    color: colors.textSecondary,
  },

  activeLabel: {
    color: colors.white,
    fontWeight: "700",
  },
});
