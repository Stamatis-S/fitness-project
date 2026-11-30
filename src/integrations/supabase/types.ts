export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      assistant_chats: {
        Row: {
          assistant_message: string
          created_at: string
          id: number
          user_id: string
          user_message: string
        }
        Insert: {
          assistant_message: string
          created_at?: string
          id?: number
          user_id: string
          user_message: string
        }
        Update: {
          assistant_message?: string
          created_at?: string
          id?: number
          user_id?: string
          user_message?: string
        }
        Relationships: []
      }
      comparison_history: {
        Row: {
          comparison_date: string | null
          id: number
          stats_a: Json | null
          stats_b: Json | null
          time_range: string | null
          user_id_a: string | null
          user_id_b: string | null
        }
        Insert: {
          comparison_date?: string | null
          id?: number
          stats_a?: Json | null
          stats_b?: Json | null
          time_range?: string | null
          user_id_a?: string | null
          user_id_b?: string | null
        }
        Update: {
          comparison_date?: string | null
          id?: number
          stats_a?: Json | null
          stats_b?: Json | null
          time_range?: string | null
          user_id_a?: string | null
          user_id_b?: string | null
        }
        Relationships: []
      }
      custom_exercises: {
        Row: {
          category: Database["public"]["Enums"]["exercise_category"]
          created_at: string
          id: number
          name: string
          user_id: string
        }
        Insert: {
          category: Database["public"]["Enums"]["exercise_category"]
          created_at?: string
          id?: number
          name: string
          user_id: string
        }
        Update: {
          category?: Database["public"]["Enums"]["exercise_category"]
          created_at?: string
          id?: number
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      exercise_difficulty: {
        Row: {
          created_at: string
          difficulty_factor: number
          exercise_name: string
          id: number
        }
        Insert: {
          created_at?: string
          difficulty_factor?: number
          exercise_name: string
          id?: number
        }
        Update: {
          created_at?: string
          difficulty_factor?: number
          exercise_name?: string
          id?: number
        }
        Relationships: []
      }
      exercises: {
        Row: {
          category: Database["public"]["Enums"]["exercise_category"]
          created_at: string
          id: number
          name: string
        }
        Insert: {
          category: Database["public"]["Enums"]["exercise_category"]
          created_at?: string
          id?: number
          name: string
        }
        Update: {
          category?: Database["public"]["Enums"]["exercise_category"]
          created_at?: string
          id?: number
          name?: string
        }
        Relationships: []
      }
      power_sets: {
        Row: {
          created_at: string
          exercise1_category: string
          exercise1_name: string
          exercise2_category: string
          exercise2_name: string
          id: number
          name: string
        }
        Insert: {
          created_at?: string
          exercise1_category: string
          exercise1_name: string
          exercise2_category: string
          exercise2_name: string
          id?: number
          name: string
        }
        Update: {
          created_at?: string
          exercise1_category?: string
          exercise1_name?: string
          exercise2_category?: string
          exercise2_name?: string
          id?: number
          name?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          fitness_level: string | null
          fitness_score: number | null
          id: string
          last_score_update: string | null
          profile_photo_url: string | null
          updated_at: string
          username: string | null
        }
        Insert: {
          created_at?: string
          fitness_level?: string | null
          fitness_score?: number | null
          id: string
          last_score_update?: string | null
          profile_photo_url?: string | null
          updated_at?: string
          username?: string | null
        }
        Update: {
          created_at?: string
          fitness_level?: string | null
          fitness_score?: number | null
          id?: string
          last_score_update?: string | null
          profile_photo_url?: string | null
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          assigned_at: string | null
          assigned_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          assigned_at?: string | null
          assigned_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string | null
          assigned_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      workout_cycles: {
        Row: {
          completed_at: string | null
          completed_days: number | null
          created_at: string
          id: number
          is_active: boolean | null
          last_notification_sent: string | null
          notifications_enabled: boolean | null
          start_date: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          completed_days?: number | null
          created_at?: string
          id?: number
          is_active?: boolean | null
          last_notification_sent?: string | null
          notifications_enabled?: boolean | null
          start_date: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          completed_days?: number | null
          created_at?: string
          id?: number
          is_active?: boolean | null
          last_notification_sent?: string | null
          notifications_enabled?: boolean | null
          start_date?: string
          user_id?: string
        }
        Relationships: []
      }
      workout_deletion_log: {
        Row: {
          created_at: string | null
          deleted_at: string | null
          deleted_user_id: string | null
          deleted_workout_date: string | null
          deleted_workout_id: number | null
          deletion_source: string | null
          id: number
        }
        Insert: {
          created_at?: string | null
          deleted_at?: string | null
          deleted_user_id?: string | null
          deleted_workout_date?: string | null
          deleted_workout_id?: number | null
          deletion_source?: string | null
          id?: number
        }
        Update: {
          created_at?: string | null
          deleted_at?: string | null
          deleted_user_id?: string | null
          deleted_workout_date?: string | null
          deleted_workout_id?: number | null
          deletion_source?: string | null
          id?: number
        }
        Relationships: []
      }
      workout_logs: {
        Row: {
          category: Database["public"]["Enums"]["exercise_category"]
          created_at: string
          custom_exercise: string | null
          exercise_id: number | null
          id: number
          reps: number | null
          set_number: number
          user_id: string
          weight_kg: number | null
          workout_date: string
        }
        Insert: {
          category: Database["public"]["Enums"]["exercise_category"]
          created_at?: string
          custom_exercise?: string | null
          exercise_id?: number | null
          id?: number
          reps?: number | null
          set_number: number
          user_id: string
          weight_kg?: number | null
          workout_date?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["exercise_category"]
          created_at?: string
          custom_exercise?: string | null
          exercise_id?: number | null
          id?: number
          reps?: number | null
          set_number?: number
          user_id?: string
          weight_kg?: number | null
          workout_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "workout_logs_exercise_id_fkey"
            columns: ["exercise_id"]
            isOneToOne: false
            referencedRelation: "exercises"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workout_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "leaderboard_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workout_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      workout_templates: {
        Row: {
          created_at: string
          description: string | null
          exercises: Json
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          exercises?: Json
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          exercises?: Json
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      leaderboard_profiles: {
        Row: {
          fitness_level: string | null
          fitness_score: number | null
          id: string | null
          profile_photo_url: string | null
          username: string | null
        }
        Insert: {
          fitness_level?: string | null
          fitness_score?: number | null
          id?: string | null
          profile_photo_url?: string | null
          username?: string | null
        }
        Update: {
          fitness_level?: string | null
          fitness_score?: number | null
          id?: string | null
          profile_photo_url?: string | null
          username?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      get_dashboard_summary: {
        Args: { p_week_start: string }
        Returns: Json
      }
      calculate_fitness_score: {
        Args: { user_id_param: string }
        Returns: number
      }
      get_dashboard_summary: { Args: { p_week_start: string }; Returns: Json }
      get_user_comparison_stats: {
        Args: { time_range?: string }
        Returns: {
          comparison_date: string
          estimated_calories: number
          max_weight: number
          pr_count: number
          total_volume: number
          total_workouts: number
          user_id: string
          username: string
        }[]
      }
      get_user_workout_stats: {
        Args: never
        Returns: {
          favorite_category: string
          max_weight: number
          total_volume: number
          total_workouts: number
          user_id: string
          username: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "user" | "moderator" | "admin"
      exercise_category:
        | "ΣΤΗΘΟΣ"
        | "ΠΛΑΤΗ"
        | "ΔΙΚΕΦΑΛΑ"
        | "ΤΡΙΚΕΦΑΛΑ"
        | "ΩΜΟΙ"
        | "ΠΟΔΙΑ"
        | "ΚΟΡΜΟΣ"
        | "CARDIO"
        | "POWER SETS"
      user_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["user", "moderator", "admin"],
      exercise_category: [
        "ΣΤΗΘΟΣ",
        "ΠΛΑΤΗ",
        "ΔΙΚΕΦΑΛΑ",
        "ΤΡΙΚΕΦΑΛΑ",
        "ΩΜΟΙ",
        "ΠΟΔΙΑ",
        "ΚΟΡΜΟΣ",
        "CARDIO",
        "POWER SETS",
      ],
      user_role: ["admin", "user"],
    },
  },
} as const
