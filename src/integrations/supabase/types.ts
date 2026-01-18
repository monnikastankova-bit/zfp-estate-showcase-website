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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      origin_submissions: {
        Row: {
          additional_info: string | null
          area_size: string | null
          attachment_paths: Json | null
          building_permit: boolean | null
          cadastral_area: string | null
          company: string | null
          created_at: string
          email: string
          full_name: string
          has_authorities_statements: boolean | null
          has_budgets: boolean | null
          has_issued_decisions: boolean | null
          has_ongoing_proceedings: boolean | null
          has_project_documentation: boolean | null
          id: string
          land_registry_number: string | null
          locality_description: string | null
          marketing_consent: boolean | null
          municipality: string | null
          note: string | null
          owner: string | null
          parcel_numbers: string | null
          phone: string
          project_intent_description: string | null
          project_name: string | null
          purchase_price: string | null
          purchase_subject: string | null
          role: string | null
          zoning_decision: boolean | null
          zoning_plan_use: string | null
          zoning_study_required: boolean | null
        }
        Insert: {
          additional_info?: string | null
          area_size?: string | null
          attachment_paths?: Json | null
          building_permit?: boolean | null
          cadastral_area?: string | null
          company?: string | null
          created_at?: string
          email: string
          full_name: string
          has_authorities_statements?: boolean | null
          has_budgets?: boolean | null
          has_issued_decisions?: boolean | null
          has_ongoing_proceedings?: boolean | null
          has_project_documentation?: boolean | null
          id?: string
          land_registry_number?: string | null
          locality_description?: string | null
          marketing_consent?: boolean | null
          municipality?: string | null
          note?: string | null
          owner?: string | null
          parcel_numbers?: string | null
          phone: string
          project_intent_description?: string | null
          project_name?: string | null
          purchase_price?: string | null
          purchase_subject?: string | null
          role?: string | null
          zoning_decision?: boolean | null
          zoning_plan_use?: string | null
          zoning_study_required?: boolean | null
        }
        Update: {
          additional_info?: string | null
          area_size?: string | null
          attachment_paths?: Json | null
          building_permit?: boolean | null
          cadastral_area?: string | null
          company?: string | null
          created_at?: string
          email?: string
          full_name?: string
          has_authorities_statements?: boolean | null
          has_budgets?: boolean | null
          has_issued_decisions?: boolean | null
          has_ongoing_proceedings?: boolean | null
          has_project_documentation?: boolean | null
          id?: string
          land_registry_number?: string | null
          locality_description?: string | null
          marketing_consent?: boolean | null
          municipality?: string | null
          note?: string | null
          owner?: string | null
          parcel_numbers?: string | null
          phone?: string
          project_intent_description?: string | null
          project_name?: string | null
          purchase_price?: string | null
          purchase_subject?: string | null
          role?: string | null
          zoning_decision?: boolean | null
          zoning_plan_use?: string | null
          zoning_study_required?: boolean | null
        }
        Relationships: []
      }
      translations: {
        Row: {
          created_at: string
          entity_id: string
          entity_type: string
          field_key: string
          id: string
          lang: string
          text: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          entity_id: string
          entity_type: string
          field_key: string
          id?: string
          lang: string
          text: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          entity_id?: string
          entity_type?: string
          field_key?: string
          id?: string
          lang?: string
          text?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
