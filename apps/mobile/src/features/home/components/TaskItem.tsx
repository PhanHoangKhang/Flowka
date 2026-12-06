import { View, Text, StyleSheet } from "react-native";
import { Circle, CircleCheck, Clock } from "lucide-react-native";

import { colors } from "@/constants/color";
import type { Task } from "../data/mockTasks";

type Props = {
  task: Task;
};

function formatTime(time?: string) {
  if (!time) return undefined;

  const [hourString, minute] = time.split(":");
  const hour = Number(hourString);
  const suffix = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;

  return `${formattedHour}:${minute} ${suffix}`;
}

export default function TaskItem({ task }: Props) {
  const timeRange =
    task.startTime && task.endTime
      ? `${formatTime(task.startTime)} – ${formatTime(task.endTime)}`
      : undefined;

  return (
    <View style={styles.container}>
      {task.completed ? (
        <CircleCheck size={22} color="#4ADE80" />
      ) : (
        <Circle size={22} color={colors.textSecondary} />
      )}

      <View style={styles.content}>
        <Text style={[styles.title, task.completed && styles.completedTitle]}>
          {task.title}
        </Text>

        <View style={styles.meta}>
          <Clock size={13} color={colors.textSecondary} />

          <Text style={styles.metaText}>
            {timeRange ?? `${task.duration} min`}
          </Text>
        </View>
      </View>

      <View style={styles.category}>
        <Text style={styles.categoryText}>{task.category}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: colors.mutedSurface,
  },

  content: {
    flex: 1,
    gap: 5,
  },

  title: {
    color: colors.text,
    fontFamily: "Poppins_400Regular",
    fontSize: 16,
    fontWeight: "600",
  },

  completedTitle: {
    color: colors.textSecondary,
    textDecorationLine: "line-through",
  },

  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  metaText: {
    color: colors.textSecondary,
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
  },

  category: {
    backgroundColor: colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  categoryText: {
    color: colors.text,
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    fontWeight: "700",
  },
});