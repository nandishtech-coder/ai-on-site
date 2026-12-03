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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      bots: {
        Row: {
          avatar_key: string
          crawl_error: string | null
          crawl_stage: string | null
          crawl_status: string
          created_at: string
          domain: string
          greeting_message: string
          id: string
          is_active: boolean
          last_crawled_at: string | null
          lead_capture_enabled: boolean
          message_count: number
          name: string
          notification_email: string | null
          pages_crawled: number
          plan: string
          primary_color: string
          show_branding: boolean
          system_prompt: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_key?: string
          crawl_error?: string | null
          crawl_stage?: string | null
          crawl_status?: string
          created_at?: string
          domain: string
          greeting_message?: string
          id?: string
          is_active?: boolean
          last_crawled_at?: string | null
          lead_capture_enabled?: boolean
          message_count?: number
          name?: string
          notification_email?: string | null
          pages_crawled?: number
          plan?: string
          primary_color?: string
          show_branding?: boolean
          system_prompt?: string | null
          user_id: string
        }
        Update: {
          avatar_key?: string
          crawl_error?: string | null
          crawl_stage?: string | null
          crawl_status?: string
          created_at?: string
          domain?: string
          greeting_message?: string
          id?: string
          is_active?: boolean
          last_crawled_at?: string | null
          lead_capture_enabled?: boolean
          message_count?: number
          name?: string
          notification_email?: string | null
          pages_crawled?: number
          plan?: string
          primary_color?: string
          show_branding?: boolean
          system_prompt?: string | null
          user_id?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          answered_count: number
          bot_id: string
          created_at: string
          id: string
          messages: NonNullable<Json>
          updated_at: string
          visitor_email: string | null
        }
        ComputedFields: never
        Insert: {
          answered_count?: number
          bot_id: string
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          updated_at?: string
          visitor_email?: string | null
        }
        Update: {
          answered_count?: number
          bot_id?: string
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          updated_at?: string
          visitor_email?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversations_bot_id_fkey"
            columns: ["bot_id"]
            isOneToOne: false
            referencedRelation: "bots"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          address: string | null
          bot_id: string
          conversation_id: string | null
          created_at: string
          email: string | null
          id: string
          name: string | null
          phone: string | null
          question: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          bot_id: string
          conversation_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          question?: string | null
        }
        Update: {
          address?: string | null
          bot_id?: string
          conversation_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          question?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_bot_id_fkey"
            columns: ["bot_id"]
            isOneToOne: false
            referencedRelation: "bots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_settings: {
        Row: {
          id: number
          qr_image: string | null
          stripe_enabled: boolean
          updated_at: string
          upi_enabled: boolean
          upi_id: string | null
          upi_name: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          qr_image?: string | null
          stripe_enabled?: boolean
          updated_at?: string
          upi_enabled?: boolean
          upi_id?: string | null
          upi_name?: string | null
        }
        Update: {
          id?: number
          qr_image?: string | null
          stripe_enabled?: boolean
          updated_at?: string
          upi_enabled?: boolean
          upi_id?: string | null
          upi_name?: string | null
        }
        Relationships: []
      }
      site_chunks: {
        Row: {
          bot_id: string
          content: string
          created_at: string
          embedding: string | null
          id: string
          source: string
          title: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          bot_id: string
          content: string
          created_at?: string
          embedding?: string | null
          id?: string
          source?: string
          title?: string | null
          url: string
        }
        Update: {
          bot_id?: string
          content?: string
          created_at?: string
          embedding?: string | null
          id?: string
          source?: string
          title?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "site_chunks_bot_id_fkey"
            columns: ["bot_id"]
            isOneToOne: false
            referencedRelation: "bots"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_requests: {
        Row: {
          amount: string
          created_at: string
          email: string | null
          id: string
          note: string | null
          payment_reference: string
          plan: string
          reviewed_at: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: string
          created_at?: string
          email?: string | null
          id?: string
          note?: string | null
          payment_reference: string
          plan: string
          reviewed_at?: string | null
          status?: string
          user_id: string
        }
        Update: {
          amount?: string
          created_at?: string
          email?: string | null
          id?: string
          note?: string | null
          payment_reference?: string
          plan?: string
          reviewed_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      user_credits: {
        Row: {
          extra_messages: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          extra_messages?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          extra_messages?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_add_user_credits: {
        Args: { p_amount: number; p_user_id: string }
        Returns: number
      }
      admin_cancel_subscription: {
        Args: { p_user_id: string }
        Returns: boolean
      }
      admin_list_users_with_credits: {
        Args: Record<PropertyKey, never>
        Returns: {
          bots: number
          created_at: string
          email: string
          extra_credits: number
          id: string
          messages_used: number
          plan: string
        }[]
      }
      admin_report: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_review_subscription: {
        Args: { p_approve: boolean; p_request_id: string }
        Returns: boolean
      }
      admin_subscription_report: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_update_payment_settings: {
        Args: {
          p_qr_image: string
          p_stripe_enabled: boolean
          p_upi_enabled: boolean
          p_upi_id: string
          p_upi_name: string
        }
        Returns: boolean
      }
      begin_public_chat: {
        Args: { p_bot_id: string; p_preview?: boolean }
        Returns: {
          allowed: boolean
          conversation_id: string
        }[]
      }
      get_public_catalog_chunks: {
        Args: { p_bot_id: string }
        Returns: {
          content: string
          id: string
          title: string
          url: string
        }[]
      }
      get_public_chat_bot: { Args: { p_bot_id: string }; Returns: Json }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      match_site_chunks: {
        Args: {
          match_count?: number
          p_bot_id: string
          query_embedding: string
        }
        Returns: {
          content: string
          id: string
          similarity: number
          title: string
          url: string
        }[]
      }
      save_public_chat_conversation: {
        Args: {
          p_answer: string
          p_bot_id: string
          p_conversation_id: string
          p_messages: Json
        }
        Returns: boolean
      }
      save_public_lead: {
        Args: {
          p_bot_id: string
          p_conversation_id: string
          p_email: string
          p_name: string
          p_phone: string
          p_question: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
