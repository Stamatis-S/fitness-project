CREATE OR REPLACE FUNCTION public.get_dashboard_summary(p_week_start date)
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path TO 'public', 'pg_temp'
AS $$
  WITH l AS (
    SELECT wl.workout_date, wl.category, wl.weight_kg, wl.reps,
           COALESCE(NULLIF(wl.custom_exercise, ''), e.name) AS ex_name
    FROM public.workout_logs wl
    LEFT JOIN public.exercises e ON e.id = wl.exercise_id
    WHERE wl.user_id = auth.uid()
  ),
  h AS (
    SELECT CASE WHEN ex_name = 'ΤΡΟΧΑΛΙΑ' AND category::text = 'ΤΡΙΚΕΦΑΛΑ' THEN 'PUSH DOWN ΤΡΟΧΑΛΙΑ' ELSE ex_name END AS n,
           category, weight_kg, reps, workout_date
    FROM l WHERE ex_name IS NOT NULL AND ex_name <> ''
  )
  SELECT jsonb_build_object(
    'total_sets', (SELECT count(*) FROM l),
    'total_volume', (SELECT COALESCE(sum(COALESCE(weight_kg,0) * COALESCE(reps,0)), 0) FROM l),
    'workout_dates', (SELECT COALESCE(jsonb_agg(d ORDER BY d), '[]'::jsonb) FROM (SELECT DISTINCT workout_date AS d FROM l) x),
    'top_category', (SELECT category FROM l GROUP BY category ORDER BY count(*) DESC LIMIT 1),
    'top_exercise', (SELECT jsonb_build_object('name', ex_name, 'sets', count(*)) FROM l WHERE ex_name IS NOT NULL AND ex_name <> '' GROUP BY ex_name ORDER BY count(*) DESC LIMIT 1),
    'max_weight', (SELECT jsonb_build_object('name', ex_name, 'weight', weight_kg) FROM l WHERE ex_name IS NOT NULL AND ex_name <> '' AND weight_kg > 0 ORDER BY weight_kg DESC LIMIT 1),
    'history_bests', (
      SELECT COALESCE(jsonb_agg(jsonb_build_object('exercise', n, 'category', category, 'weight', weight_kg, 'max_reps', max_reps)), '[]'::jsonb)
      FROM (
        SELECT n, (array_agg(category))[1] AS category, weight_kg, max(reps) FILTER (WHERE reps > 0) AS max_reps
        FROM h
        WHERE workout_date < p_week_start
          AND n IN (SELECT n FROM h WHERE workout_date >= p_week_start)
        GROUP BY n, weight_kg
      ) z
    )
  );
$$;
REVOKE EXECUTE ON FUNCTION public.get_dashboard_summary(date) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_dashboard_summary(date) TO authenticated, service_role;