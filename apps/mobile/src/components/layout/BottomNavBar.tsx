import { useState } from "react";
import { Pressable, View, Text, StyleSheet } from "react-native";
import { router, usePathname, type Href } from "expo-router";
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

export default function BottomNavBar() {
  const pathname = usePathname();
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {tabs.map(({ label, route, icon: Icon }) => {
          const active = pathname === route || (route === "/" && pathname === "/index");
          const highlighted = active || hoveredTab === label;

          return (
            <Pressable
              key={label}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => router.push(route as Href)}
              onHoverIn={() => setHoveredTab(label)}
              onHoverOut={() => setHoveredTab(null)}
              style={[styles.tab, highlighted && styles.highlightedTab]}
            >
              <View style={styles.iconContainer}>
                <Icon
                  size={20}
                  color={highlighted ? colors.white : colors.text}
                />
              </View>

              <Text style={[styles.label, highlighted && styles.highlightedLabel]}>
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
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

  highlightedTab: {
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

  highlightedLabel: {
    color: colors.white,
    fontWeight: "700",
  },
});
