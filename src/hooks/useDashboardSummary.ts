import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { workoutKeys } from "@/lib/queryKeys";
import type { WorkoutLog } from "@/components/saved-exercises/types";
import { getStartOfWeek } from "@/components/dashboard/utils/metricCalculations";

export interface HistoryBest {
  exercise: string;
  category: WorkoutLog["category"];
  weight: number | null;
  max_reps: number | null;
}

export interface DashboardSummary {
  total_sets: number;
  total_volume: number;
  workout_dates: string[];
  top_category: string | null;
  top_exercise: { name: string; sets: number } | null;
  max_weight: { name: string; weight: number } | null;
  history_bests: HistoryBest[];
}

export function toLocalDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** All-time aggregates for the Dashboard overview, computed in the database. */
export function useDashboardSummary(userId?: string) {
  return useQuery({
    queryKey: workoutKeys.logsSummary(userId),
    queryFn: async () => {
      const weekStart = toLocalDate(getStartOfWeek(new Date()));
      const { data, error } = await supabase.rpc("get_dashboard_summary", { p_week_start: weekStart });
      if (error) throw error;
      return data as unknown as DashboardSummary;
    },
    enabled: !!userId,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
  });
}

/**
 * Turns per-exercise historical bests into synthetic past logs, so the existing
 * weekly PR logic produces the same result without downloading all history.
 */
export function historyBestsToLogs(bests: HistoryBest[]): WorkoutLog[] {
  return bests.map((b, i) => ({
    id: -1 - i,
    workout_date: "1970-01-01",
    category: b.category,
    exercise_id: null,
    custom_exercise: b.exercise,
    exercises: null,
    set_number: 1,
    weight_kg: b.weight,
    reps: b.max_reps,
  }));
}
