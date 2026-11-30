import { describe, expect, it } from "bun:test";
import { QueryClient } from "@tanstack/react-query";
import { invalidateWorkoutData, workoutKeys } from "../src/lib/queryKeys";

const userId = "user-123";

const workoutViewKeys = () => [
  workoutKeys.logsRecent(userId),
  workoutKeys.logsAll(userId),
  workoutKeys.logsPaginated(userId, ["2026-11-30"], "all", ""),
  workoutKeys.logsPlan(userId),
  workoutKeys.dates(userId),
  workoutKeys.cycle(userId),
  workoutKeys.cycles(userId),
  workoutKeys.recentExercises(userId),
  workoutKeys.workoutDays(userId),
  workoutKeys.frequentValues(userId, "42", null, false),
  workoutKeys.lastWorkoutValues(userId, "42", null, 1, false),
];

describe("workout query synchronisation", () => {
  it("keeps Dashboard, History, Quick Add and set suggestions in one user namespace", () => {
    for (const key of workoutViewKeys()) {
      expect(key.slice(0, 2)).toEqual(workoutKeys.user(userId));
    }
  });

  it("invalidates every workout view without touching another user or templates", async () => {
    const queryClient = new QueryClient();
    const otherUserKey = workoutKeys.logsRecent("other-user");
    const templatesKey = ["workout_templates", userId] as const;

    for (const key of [...workoutViewKeys(), otherUserKey, templatesKey]) {
      queryClient.setQueryData(key, { cached: true });
    }

    await invalidateWorkoutData(queryClient, userId);

    for (const key of workoutViewKeys()) {
      expect(queryClient.getQueryState(key)?.isInvalidated).toBe(true);
    }
    expect(queryClient.getQueryState(otherUserKey)?.isInvalidated).toBe(false);
    expect(queryClient.getQueryState(templatesKey)?.isInvalidated).toBe(false);
  });
});
