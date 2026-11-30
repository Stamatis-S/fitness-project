import type { QueryClient } from "@tanstack/react-query";

/**
 * Every query derived from workout logs lives under the same user namespace.
 * Different suffixes keep each view's cache focused, while one prefix
 * invalidation refreshes Dashboard, History, Quick Add and set suggestions.
 */
export const workoutKeys = {
  all: ["workout-data"] as const,
  user: (userId?: string) => ["workout-data", userId ?? "anonymous"] as const,
  logs: (userId?: string) => [...workoutKeys.user(userId), "logs"] as const,
  logsRecent: (userId?: string) => [...workoutKeys.logs(userId), "recent"] as const,
  logsAll: (userId?: string) => [...workoutKeys.logs(userId), "all"] as const,
  logsSummary: (userId?: string) => [...workoutKeys.logs(userId), "summary"] as const,
  logsPaginated: (userId?: string, ...rest: unknown[]) =>
    [...workoutKeys.logs(userId), "paginated", ...rest] as const,
  logsPlan: (userId?: string) => [...workoutKeys.logs(userId), "plan"] as const,
  dates: (userId?: string) => [...workoutKeys.user(userId), "dates"] as const,
  cycle: (userId?: string) => [...workoutKeys.user(userId), "cycle"] as const,
  cycles: (userId?: string) => [...workoutKeys.user(userId), "cycles"] as const,
  recentExercises: (userId?: string) =>
    [...workoutKeys.user(userId), "recent-exercises"] as const,
  workoutDays: (userId?: string) =>
    [...workoutKeys.user(userId), "workout-days"] as const,
  frequentValues: (userId?: string, ...rest: unknown[]) =>
    [...workoutKeys.user(userId), "frequent-workout-values", ...rest] as const,
  lastWorkoutValues: (userId?: string, ...rest: unknown[]) =>
    [...workoutKeys.user(userId), "last-workout-values", ...rest] as const,
};

/**
 * Mark every workout-derived view stale and refetch the mounted ones.
 * Inactive views refetch when opened, so navigation never shows fresh-cache
 * values from before a save or deletion.
 */
export function invalidateWorkoutData(queryClient: QueryClient, userId?: string) {
  return queryClient.invalidateQueries({
    queryKey: userId ? workoutKeys.user(userId) : workoutKeys.all,
    refetchType: "active",
  });
}
