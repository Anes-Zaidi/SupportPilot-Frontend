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
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      actions: {
        Row: {
          action_type: Database["public"]["Enums"]["actiontype"]
          author_id: string | null
          configuration: Json
          copilot_id: number
          created_at: string
          description: string
          id: number
          inputs: Json
          name: string
          state: Database["public"]["Enums"]["actionstate"]
          updated_at: string
          workspace_id: number
        }
        Insert: {
          action_type: Database["public"]["Enums"]["actiontype"]
          author_id?: string | null
          configuration?: Json
          copilot_id: number
          created_at?: string
          description: string
          id?: number
          inputs: Json
          name: string
          state?: Database["public"]["Enums"]["actionstate"]
          updated_at?: string
          workspace_id: number
        }
        Update: {
          action_type?: Database["public"]["Enums"]["actiontype"]
          author_id?: string | null
          configuration?: Json
          copilot_id?: number
          created_at?: string
          description?: string
          id?: number
          inputs?: Json
          name?: string
          state?: Database["public"]["Enums"]["actionstate"]
          updated_at?: string
          workspace_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "actions_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profile"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actions_copilot_id_fkey"
            columns: ["copilot_id"]
            isOneToOne: false
            referencedRelation: "copilot_config"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "actions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "business"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliate: {
        Row: {
          affiliations: string[]
          id: string
        }
        Insert: {
          affiliations: string[]
          id: string
        }
        Update: {
          affiliations?: string[]
          id?: string
        }
        Relationships: []
      }
      api_keys: {
        Row: {
          business_id: number
          created_at: string | null
          created_by: string | null
          encrypted_key: string
          id: string
          key_hash: string
          last_used: string | null
          name: string
          permissions: Json
          status: string
          type: Database["public"]["Enums"]["api_key_type"]
        }
        Insert: {
          business_id: number
          created_at?: string | null
          created_by?: string | null
          encrypted_key: string
          id?: string
          key_hash: string
          last_used?: string | null
          name: string
          permissions?: Json
          status?: string
          type: Database["public"]["Enums"]["api_key_type"]
        }
        Update: {
          business_id?: number
          created_at?: string | null
          created_by?: string | null
          encrypted_key?: string
          id?: string
          key_hash?: string
          last_used?: string | null
          name?: string
          permissions?: Json
          status?: string
          type?: Database["public"]["Enums"]["api_key_type"]
        }
        Relationships: [
          {
            foreignKeyName: "api_keys_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business"
            referencedColumns: ["id"]
          },
        ]
      }
      business: {
        Row: {
          author_id: string
          created_at: string
          id: number
          name: string | null
          plan_id: number
        }
        Insert: {
          author_id: string
          created_at?: string
          id?: number
          name?: string | null
          plan_id?: number
        }
        Update: {
          author_id?: string
          created_at?: string
          id?: number
          name?: string | null
          plan_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "business_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: true
            referencedRelation: "profile"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_business_plan"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      business_details: {
        Row: {
          address: string | null
          business_id: number
          copilot_id: number
          domain: string | null
          email: string | null
          faq: Json | null
          id: number
          identity: string | null
          name: string | null
          phone_number: string | null
          policies: Json | null
          uploaded_files: Json | null
          website: string | null
          work_hours: Json | null
        }
        Insert: {
          address?: string | null
          business_id: number
          copilot_id: number
          domain?: string | null
          email?: string | null
          faq?: Json | null
          id?: number
          identity?: string | null
          name?: string | null
          phone_number?: string | null
          policies?: Json | null
          uploaded_files?: Json | null
          website?: string | null
          work_hours?: Json | null
        }
        Update: {
          address?: string | null
          business_id?: number
          copilot_id?: number
          domain?: string | null
          email?: string | null
          faq?: Json | null
          id?: number
          identity?: string | null
          name?: string | null
          phone_number?: string | null
          policies?: Json | null
          uploaded_files?: Json | null
          website?: string | null
          work_hours?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "business_details_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_details_copilot_id_fkey"
            columns: ["copilot_id"]
            isOneToOne: true
            referencedRelation: "copilot_config"
            referencedColumns: ["id"]
          },
        ]
      }
      channels: {
        Row: {
          copilot_id: number
          created_at: string
          external_id: string | null
          id: number
          metadata: Json | null
          name: string | null
          status: Database["public"]["Enums"]["ChannelStatus"]
          token: string | null
          token_expires_at: string | null
          type: Database["public"]["Enums"]["ChannelType"] | null
          user_id: string | null
          workspace_id: number | null
        }
        Insert: {
          copilot_id: number
          created_at?: string
          external_id?: string | null
          id?: number
          metadata?: Json | null
          name?: string | null
          status?: Database["public"]["Enums"]["ChannelStatus"]
          token?: string | null
          token_expires_at?: string | null
          type?: Database["public"]["Enums"]["ChannelType"] | null
          user_id?: string | null
          workspace_id?: number | null
        }
        Update: {
          copilot_id?: number
          created_at?: string
          external_id?: string | null
          id?: number
          metadata?: Json | null
          name?: string | null
          status?: Database["public"]["Enums"]["ChannelStatus"]
          token?: string | null
          token_expires_at?: string | null
          type?: Database["public"]["Enums"]["ChannelType"] | null
          user_id?: string | null
          workspace_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "channels_copilot_id_fkey"
            columns: ["copilot_id"]
            isOneToOne: false
            referencedRelation: "copilot_config"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channels_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profile"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channels_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "business"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          channel: Database["public"]["Enums"]["ChannelType"]
          copilot_id: number | null
          id: number
          last_message: string
          last_message_author_type:
            | Database["public"]["Enums"]["MessageAuthorType"]
            | null
          last_message_sent_at: string
          sender_id: string
          sender_name: string | null
          sender_profile_picture: string | null
          workspace_id: number | null
        }
        Insert: {
          channel: Database["public"]["Enums"]["ChannelType"]
          copilot_id?: number | null
          id?: number
          last_message: string
          last_message_author_type?:
            | Database["public"]["Enums"]["MessageAuthorType"]
            | null
          last_message_sent_at: string
          sender_id: string
          sender_name?: string | null
          sender_profile_picture?: string | null
          workspace_id?: number | null
        }
        Update: {
          channel?: Database["public"]["Enums"]["ChannelType"]
          copilot_id?: number | null
          id?: number
          last_message?: string
          last_message_author_type?:
            | Database["public"]["Enums"]["MessageAuthorType"]
            | null
          last_message_sent_at?: string
          sender_id?: string
          sender_name?: string | null
          sender_profile_picture?: string | null
          workspace_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "conversations_copilot_id_fkey"
            columns: ["copilot_id"]
            isOneToOne: false
            referencedRelation: "copilot_config"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "business"
            referencedColumns: ["id"]
          },
        ]
      }
      copilot_analytics: {
        Row: {
          business_id: number | null
          copilot_id: number
          id: number
          messages_number: number
        }
        Insert: {
          business_id?: number | null
          copilot_id: number
          id?: number
          messages_number?: number
        }
        Update: {
          business_id?: number | null
          copilot_id?: number
          id?: number
          messages_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "copilot_analytics_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "copilot_analytics_copilot_id_fkey"
            columns: ["copilot_id"]
            isOneToOne: false
            referencedRelation: "copilot_config"
            referencedColumns: ["id"]
          },
        ]
      }
      copilot_config: {
        Row: {
          business_id: number
          created_at: string
          human_fallback_cases: string[] | null
          human_fallback_message: string | null
          id: number
          is_active: boolean
          language_preference: string | null
          model: Database["public"]["Enums"]["models"]
          name: string | null
          prompt: string | null
          temperature: number
          use_emojis: boolean | null
          use_markdown: boolean
        }
        Insert: {
          business_id: number
          created_at?: string
          human_fallback_cases?: string[] | null
          human_fallback_message?: string | null
          id?: number
          is_active?: boolean
          language_preference?: string | null
          model?: Database["public"]["Enums"]["models"]
          name?: string | null
          prompt?: string | null
          temperature?: number
          use_emojis?: boolean | null
          use_markdown?: boolean
        }
        Update: {
          business_id?: number
          created_at?: string
          human_fallback_cases?: string[] | null
          human_fallback_message?: string | null
          id?: number
          is_active?: boolean
          language_preference?: string | null
          model?: Database["public"]["Enums"]["models"]
          name?: string | null
          prompt?: string | null
          temperature?: number
          use_emojis?: boolean | null
          use_markdown?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "copilot_config_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business"
            referencedColumns: ["id"]
          },
        ]
      }
      demo_requests: {
        Row: {
          additional_info: string | null
          business_type: string | null
          created_at: string
          email: string
          expected_conversations: string | null
          id: number
          name: string
          prefered_time: string | null
        }
        Insert: {
          additional_info?: string | null
          business_type?: string | null
          created_at?: string
          email: string
          expected_conversations?: string | null
          id?: number
          name: string
          prefered_time?: string | null
        }
        Update: {
          additional_info?: string | null
          business_type?: string | null
          created_at?: string
          email?: string
          expected_conversations?: string | null
          id?: number
          name?: string
          prefered_time?: string | null
        }
        Relationships: []
      }
      integrations: {
        Row: {
          access_token: string
          api_endpoint: string | null
          api_key: string
          api_secret: string | null
          api_version: string | null
          business_id: number
          created_at: string
          id: number
          platform: Database["public"]["Enums"]["platform"]
          scopes: string[] | null
          store_url: string | null
          updated_at: string | null
        }
        Insert: {
          access_token: string
          api_endpoint?: string | null
          api_key: string
          api_secret?: string | null
          api_version?: string | null
          business_id: number
          created_at?: string
          id?: number
          platform: Database["public"]["Enums"]["platform"]
          scopes?: string[] | null
          store_url?: string | null
          updated_at?: string | null
        }
        Update: {
          access_token?: string
          api_endpoint?: string | null
          api_key?: string
          api_secret?: string | null
          api_version?: string | null
          business_id?: number
          created_at?: string
          id?: number
          platform?: Database["public"]["Enums"]["platform"]
          scopes?: string[] | null
          store_url?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "integrations_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: true
            referencedRelation: "business"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          author_type: Database["public"]["Enums"]["MessageAuthorType"]
          conversation_id: number
          has_error: boolean | null
          id: number
          message: string
          sender_id: string
          sent_at: string
        }
        Insert: {
          author_type: Database["public"]["Enums"]["MessageAuthorType"]
          conversation_id: number
          has_error?: boolean | null
          id?: number
          message: string
          sender_id: string
          sent_at: string
        }
        Update: {
          author_type?: Database["public"]["Enums"]["MessageAuthorType"]
          conversation_id?: number
          has_error?: boolean | null
          id?: number
          message?: string
          sender_id?: string
          sent_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          actions_limit: number
          channels: Database["public"]["Enums"]["ChannelType"][]
          copilots_limit: number
          id: number
          knowledge_base_size: number
          messages_limit: number
          name: string
        }
        Insert: {
          actions_limit?: number
          channels?: Database["public"]["Enums"]["ChannelType"][]
          copilots_limit: number
          id?: number
          knowledge_base_size: number
          messages_limit: number
          name: string
        }
        Update: {
          actions_limit?: number
          channels?: Database["public"]["Enums"]["ChannelType"][]
          copilots_limit?: number
          id?: number
          knowledge_base_size?: number
          messages_limit?: number
          name?: string
        }
        Relationships: []
      }
      profile: {
        Row: {
          avatar: string | null
          beta_access_granted: boolean
          created_at: string
          email: string | null
          id: string
          name: string | null
          plan_id: number
          requested_beta_access: boolean
          updated_at: string | null
        }
        Insert: {
          avatar?: string | null
          beta_access_granted?: boolean
          created_at?: string
          email?: string | null
          id: string
          name?: string | null
          plan_id?: number
          requested_beta_access?: boolean
          updated_at?: string | null
        }
        Update: {
          avatar?: string | null
          beta_access_granted?: boolean
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          plan_id?: number
          requested_beta_access?: boolean
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      query_metrics: {
        Row: {
          actual_processing_path: string | null
          agent_type: string | null
          ai_processing_completed_at: string | null
          ai_processing_started_at: string | null
          ai_processing_time: number | null
          ai_response_text: string | null
          author_type: Database["public"]["Enums"]["MessageAuthorType"]
          business_id: number
          cached_data_sufficient: boolean | null
          channel: Database["public"]["Enums"]["ChannelType"]
          classification_confidence: number | null
          classification_reasoning: string | null
          conjunction_penalty_applied: number | null
          copilot_id: number
          created_at: string | null
          data_fetch_successful: boolean | null
          data_fetch_time: number | null
          error_message: string | null
          error_occurred: boolean | null
          id: string
          intent_verification_time: number | null
          is_business_related: boolean | null
          length_penalty_applied: number | null
          matched_patterns: Json | null
          message_length: number | null
          post_ai_processing_time: number | null
          pre_ai_processing_time: number | null
          query_text: string
          query_verification_time: number | null
          rag_processing_time: number | null
          request_id: string
          request_received_at: string
          response_generation_time: number | null
          response_length: number | null
          response_sent_at: string | null
          sender_id: string
          sender_name: string | null
          sender_profile_picture: string | null
          suggested_response_type: string | null
          total_processing_time: number | null
          updated_at: string | null
          used_fast_path: boolean | null
        }
        Insert: {
          actual_processing_path?: string | null
          agent_type?: string | null
          ai_processing_completed_at?: string | null
          ai_processing_started_at?: string | null
          ai_processing_time?: number | null
          ai_response_text?: string | null
          author_type: Database["public"]["Enums"]["MessageAuthorType"]
          business_id: number
          cached_data_sufficient?: boolean | null
          channel: Database["public"]["Enums"]["ChannelType"]
          classification_confidence?: number | null
          classification_reasoning?: string | null
          conjunction_penalty_applied?: number | null
          copilot_id: number
          created_at?: string | null
          data_fetch_successful?: boolean | null
          data_fetch_time?: number | null
          error_message?: string | null
          error_occurred?: boolean | null
          id?: string
          intent_verification_time?: number | null
          is_business_related?: boolean | null
          length_penalty_applied?: number | null
          matched_patterns?: Json | null
          message_length?: number | null
          post_ai_processing_time?: number | null
          pre_ai_processing_time?: number | null
          query_text: string
          query_verification_time?: number | null
          rag_processing_time?: number | null
          request_id: string
          request_received_at: string
          response_generation_time?: number | null
          response_length?: number | null
          response_sent_at?: string | null
          sender_id: string
          sender_name?: string | null
          sender_profile_picture?: string | null
          suggested_response_type?: string | null
          total_processing_time?: number | null
          updated_at?: string | null
          used_fast_path?: boolean | null
        }
        Update: {
          actual_processing_path?: string | null
          agent_type?: string | null
          ai_processing_completed_at?: string | null
          ai_processing_started_at?: string | null
          ai_processing_time?: number | null
          ai_response_text?: string | null
          author_type?: Database["public"]["Enums"]["MessageAuthorType"]
          business_id?: number
          cached_data_sufficient?: boolean | null
          channel?: Database["public"]["Enums"]["ChannelType"]
          classification_confidence?: number | null
          classification_reasoning?: string | null
          conjunction_penalty_applied?: number | null
          copilot_id?: number
          created_at?: string | null
          data_fetch_successful?: boolean | null
          data_fetch_time?: number | null
          error_message?: string | null
          error_occurred?: boolean | null
          id?: string
          intent_verification_time?: number | null
          is_business_related?: boolean | null
          length_penalty_applied?: number | null
          matched_patterns?: Json | null
          message_length?: number | null
          post_ai_processing_time?: number | null
          pre_ai_processing_time?: number | null
          query_text?: string
          query_verification_time?: number | null
          rag_processing_time?: number | null
          request_id?: string
          request_received_at?: string
          response_generation_time?: number | null
          response_length?: number | null
          response_sent_at?: string | null
          sender_id?: string
          sender_name?: string | null
          sender_profile_picture?: string | null
          suggested_response_type?: string | null
          total_processing_time?: number | null
          updated_at?: string | null
          used_fast_path?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "query_metrics_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "business"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "query_metrics_copilot_id_fkey"
            columns: ["copilot_id"]
            isOneToOne: false
            referencedRelation: "copilot_config"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_usage: {
        Row: {
          actions_count: number
          actions_limit: number
          author_id: string
          channels: Database["public"]["Enums"]["ChannelType"][]
          copilots_limit: number
          copilots_number: number
          id: number
          knowledge_base_size: number
          knowledge_base_size_limit: number
          messages: number
          messages_limit: number
          plan_expiration: string
          plan_id: number
          plan_name: string
        }
        Insert: {
          actions_count?: number
          actions_limit?: number
          author_id: string
          channels: Database["public"]["Enums"]["ChannelType"][]
          copilots_limit: number
          copilots_number: number
          id: number
          knowledge_base_size: number
          knowledge_base_size_limit: number
          messages: number
          messages_limit: number
          plan_expiration: string
          plan_id: number
          plan_name: string
        }
        Update: {
          actions_count?: number
          actions_limit?: number
          author_id?: string
          channels?: Database["public"]["Enums"]["ChannelType"][]
          copilots_limit?: number
          copilots_number?: number
          id?: number
          knowledge_base_size?: number
          knowledge_base_size_limit?: number
          messages?: number
          messages_limit?: number
          plan_expiration?: string
          plan_id?: number
          plan_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_usage_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_usage_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: true
            referencedRelation: "profile"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_usage_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "business"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      affiliate_with_count: {
        Row: {
          affiliations: string[] | null
          affiliations_count: number | null
          id: string | null
        }
        Insert: {
          affiliations?: string[] | null
          affiliations_count?: never
          id?: string | null
        }
        Update: {
          affiliations?: string[] | null
          affiliations_count?: never
          id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      affiliates_ordered: {
        Args: { n: number }
        Returns: {
          affiliations: string[]
          id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "affiliate"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      apply_plan_to_workspace_usage: {
        Args: { target_plan_id: number }
        Returns: undefined
      }
      create_missing_user_usage_records: { Args: never; Returns: number }
      create_user_usage_for_existing_profiles: { Args: never; Returns: number }
      increment_field: {
        Args: {
          amount?: number
          column_name: string
          row_id: string
          table_name: string
        }
        Returns: undefined
      }
    }
    Enums: {
      actionstate: "Active" | "Unacticve" | "Error"
      actiontype: "Webhook" | "Email" | "SMS"
      api_key_type: "anon" | "private"
      ChannelStatus: "active" | "revoked" | "expired" | "error"
      ChannelType:
        | "Facebook"
        | "Instagram"
        | "WhatsApp"
        | "WebWidget"
        | "Playground"
        | "API"
      MessageAuthorType: "lead" | "human_agent" | "copilot"
      models: "qwen-max" | "qwen-turbo" | "gpt-4o" | "gpt-5"
      platform: "shopify" | "woocommerce" | "youcan"
      ProductCategory: "accessories"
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
    Enums: {
      actionstate: ["Active", "Unacticve", "Error"],
      actiontype: ["Webhook", "Email", "SMS"],
      api_key_type: ["anon", "private"],
      ChannelStatus: ["active", "revoked", "expired", "error"],
      ChannelType: [
        "Facebook",
        "Instagram",
        "WhatsApp",
        "WebWidget",
        "Playground",
        "API",
      ],
      MessageAuthorType: ["lead", "human_agent", "copilot"],
      models: ["qwen-max", "qwen-turbo", "gpt-4o", "gpt-5"],
      platform: ["shopify", "woocommerce", "youcan"],
      ProductCategory: ["accessories"],
    },
  },
} as const
