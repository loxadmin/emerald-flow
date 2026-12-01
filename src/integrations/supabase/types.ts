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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      activation_reminder_log: {
        Row: {
          advertiser_id: string
          created_at: string
          email: string
          error: string | null
          id: string
          sent_on: string
          status: string
          subtype: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          created_at?: string
          email: string
          error?: string | null
          id?: string
          sent_on?: string
          status?: string
          subtype?: string | null
        }
        Update: {
          advertiser_id?: string
          created_at?: string
          email?: string
          error?: string | null
          id?: string
          sent_on?: string
          status?: string
          subtype?: string | null
        }
        Relationships: []
      }
      ad_packages: {
        Row: {
          advertiser_subtypes: Database["public"]["Enums"]["advertiser_subtype"][]
          category_group_id: string | null
          category_id: string | null
          created_at: string
          description: string | null
          discount_pct: number | null
          duration_days: number | null
          duration_options: number[]
          id: string
          image_url: string | null
          is_active: boolean
          max_links: number
          max_units: number
          min_units: number
          mode: string
          name: string
          package_type: string
          platform_support: string[]
          sort_order: number
          swift_churn_discount_pct: number
          swift_churn_units: number
          swift_trial_free_days: number
          swift_trial_units: number
          unit_label: string | null
          unit_price_usd: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          advertiser_subtypes?: Database["public"]["Enums"]["advertiser_subtype"][]
          category_group_id?: string | null
          category_id?: string | null
          created_at?: string
          description?: string | null
          discount_pct?: number | null
          duration_days?: number | null
          duration_options?: number[]
          id?: string
          image_url?: string | null
          is_active?: boolean
          max_links?: number
          max_units?: number
          min_units?: number
          mode?: string
          name: string
          package_type?: string
          platform_support?: string[]
          sort_order?: number
          swift_churn_discount_pct?: number
          swift_churn_units?: number
          swift_trial_free_days?: number
          swift_trial_units?: number
          unit_label?: string | null
          unit_price_usd?: number | null
          updated_at?: string
        }
        Update: {
          advertiser_subtypes?: Database["public"]["Enums"]["advertiser_subtype"][]
          category_group_id?: string | null
          category_id?: string | null
          created_at?: string
          description?: string | null
          discount_pct?: number | null
          duration_days?: number | null
          duration_options?: number[]
          id?: string
          image_url?: string | null
          is_active?: boolean
          max_links?: number
          max_units?: number
          min_units?: number
          mode?: string
          name?: string
          package_type?: string
          platform_support?: string[]
          sort_order?: number
          swift_churn_discount_pct?: number
          swift_churn_units?: number
          swift_trial_free_days?: number
          swift_trial_units?: number
          unit_label?: string | null
          unit_price_usd?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_packages_category_group_id_fkey"
            columns: ["category_group_id"]
            isOneToOne: false
            referencedRelation: "category_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_packages_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_2fa_codes: {
        Row: {
          code_hash: string
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          user_id: string
        }
        Update: {
          code_hash?: string
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      admin_probe_log: {
        Row: {
          browser: string | null
          city: string | null
          country: string | null
          created_at: string
          device_id: string | null
          device_os: string | null
          device_type: string | null
          id: string
          ip_address: string | null
          path: string
          referer: string | null
          region: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_id?: string | null
          device_os?: string | null
          device_type?: string | null
          id?: string
          ip_address?: string | null
          path?: string
          referer?: string | null
          region?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_id?: string | null
          device_os?: string | null
          device_type?: string | null
          id?: string
          ip_address?: string | null
          path?: string
          referer?: string | null
          region?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      admin_settings: {
        Row: {
          description: string | null
          id: string
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          description?: string | null
          id?: string
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      advertiser_categories: {
        Row: {
          advertiser_id: string
          advertiser_subtype:
            | Database["public"]["Enums"]["advertiser_subtype"]
            | null
          advertiser_type: Database["public"]["Enums"]["advertiser_type"] | null
          category_id: string
          created_at: string
          id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          advertiser_subtype?:
            | Database["public"]["Enums"]["advertiser_subtype"]
            | null
          advertiser_type?:
            | Database["public"]["Enums"]["advertiser_type"]
            | null
          category_id: string
          created_at?: string
          id?: string
          status?: string
        }
        Update: {
          advertiser_id?: string
          advertiser_subtype?:
            | Database["public"]["Enums"]["advertiser_subtype"]
            | null
          advertiser_type?:
            | Database["public"]["Enums"]["advertiser_type"]
            | null
          category_id?: string
          created_at?: string
          id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "advertiser_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      advertiser_websites: {
        Row: {
          advertiser_id: string
          created_at: string
          domain: string
          id: string
          is_verified: boolean
          otp_code: string | null
          otp_expires_at: string | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          created_at?: string
          domain: string
          id?: string
          is_verified?: boolean
          otp_code?: string | null
          otp_expires_at?: string | null
        }
        Update: {
          advertiser_id?: string
          created_at?: string
          domain?: string
          id?: string
          is_verified?: boolean
          otp_code?: string | null
          otp_expires_at?: string | null
        }
        Relationships: []
      }
      affiliate_earnings: {
        Row: {
          affiliate_id: string
          amount_usd: number
          created_at: string
          description: string | null
          id: string
          referral_id: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          affiliate_id: string
          amount_usd: number
          created_at?: string
          description?: string | null
          id?: string
          referral_id?: string | null
          type: string
        }
        Update: {
          affiliate_id?: string
          amount_usd?: number
          created_at?: string
          description?: string | null
          id?: string
          referral_id?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_earnings_affiliate_id_fkey"
            columns: ["affiliate_id"]
            isOneToOne: false
            referencedRelation: "affiliates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "affiliate_earnings_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: false
            referencedRelation: "affiliate_referrals"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliate_referrals: {
        Row: {
          advertiser_email: string | null
          advertiser_id: string
          affiliate_id: string
          bonus_usd: number
          campaign_value_usd: number
          commission_usd: number
          created_at: string
          deadline: string
          first_deposit_usd: number | null
          id: string
          qualified_at: string | null
          source_id: string | null
          source_type: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          advertiser_email?: string | null
          advertiser_id: string
          affiliate_id: string
          bonus_usd?: number
          campaign_value_usd?: number
          commission_usd?: number
          created_at?: string
          deadline?: string
          first_deposit_usd?: number | null
          id?: string
          qualified_at?: string | null
          source_id?: string | null
          source_type?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          advertiser_email?: string | null
          advertiser_id?: string
          affiliate_id?: string
          bonus_usd?: number
          campaign_value_usd?: number
          commission_usd?: number
          created_at?: string
          deadline?: string
          first_deposit_usd?: number | null
          id?: string
          qualified_at?: string | null
          source_id?: string | null
          source_type?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_referrals_affiliate_id_fkey"
            columns: ["affiliate_id"]
            isOneToOne: false
            referencedRelation: "affiliates"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliate_withdrawals: {
        Row: {
          admin_notes: string | null
          affiliate_id: string
          amount_usd: number
          created_at: string
          destination: NonNullable<Json>
          id: string
          method: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          affiliate_id: string
          amount_usd: number
          created_at?: string
          destination?: NonNullable<Json>
          id?: string
          method: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          affiliate_id?: string
          amount_usd?: number
          created_at?: string
          destination?: NonNullable<Json>
          id?: string
          method?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_withdrawals_affiliate_id_fkey"
            columns: ["affiliate_id"]
            isOneToOne: false
            referencedRelation: "affiliates"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliates: {
        Row: {
          balance_usd: number
          bonus_cycles_won: number
          bonus_program_active: boolean
          closed_at: string | null
          code: string
          created_at: string
          cycle_campaign_value_usd: number
          cycle_end: string
          cycle_start: string
          email: string
          full_name: string
          id: string
          invited_by: string | null
          locked_bonus_usd: number
          payout_details: NonNullable<Json>
          payout_method: string | null
          phone: string | null
          qualified_at: string | null
          qualify_deadline: string
          setup_code: string | null
          setup_code_expires_at: string | null
          setup_code_used_at: string | null
          signup_bonus_usd: number
          status: string
          updated_at: string
          user_id: string
          withdrawable: boolean
        }
        ComputedFields: never
        Insert: {
          balance_usd?: number
          bonus_cycles_won?: number
          bonus_program_active?: boolean
          closed_at?: string | null
          code: string
          created_at?: string
          cycle_campaign_value_usd?: number
          cycle_end?: string
          cycle_start?: string
          email?: string
          full_name?: string
          id?: string
          invited_by?: string | null
          locked_bonus_usd?: number
          payout_details?: NonNullable<Json>
          payout_method?: string | null
          phone?: string | null
          qualified_at?: string | null
          qualify_deadline?: string
          setup_code?: string | null
          setup_code_expires_at?: string | null
          setup_code_used_at?: string | null
          signup_bonus_usd?: number
          status?: string
          updated_at?: string
          user_id: string
          withdrawable?: boolean
        }
        Update: {
          balance_usd?: number
          bonus_cycles_won?: number
          bonus_program_active?: boolean
          closed_at?: string | null
          code?: string
          created_at?: string
          cycle_campaign_value_usd?: number
          cycle_end?: string
          cycle_start?: string
          email?: string
          full_name?: string
          id?: string
          invited_by?: string | null
          locked_bonus_usd?: number
          payout_details?: NonNullable<Json>
          payout_method?: string | null
          phone?: string | null
          qualified_at?: string | null
          qualify_deadline?: string
          setup_code?: string | null
          setup_code_expires_at?: string | null
          setup_code_used_at?: string | null
          signup_bonus_usd?: number
          status?: string
          updated_at?: string
          user_id?: string
          withdrawable?: boolean
        }
        Relationships: []
      }
      api_keys: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          key: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          key: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          key?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_keys_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      blogs: {
        Row: {
          content: string | null
          created_at: string
          excerpt: string | null
          id: string
          is_published: boolean
          meta_description: string | null
          meta_title: string | null
          slug: string
          title: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          is_published?: boolean
          meta_description?: string | null
          meta_title?: string | null
          slug: string
          title: string
        }
        Update: {
          content?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          is_published?: boolean
          meta_description?: string | null
          meta_title?: string | null
          slug?: string
          title?: string
        }
        Relationships: []
      }
      business_verifications: {
        Row: {
          admin_notes: string | null
          advertiser_id: string
          created_at: string
          document_type: string
          document_url: string
          id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          advertiser_id: string
          created_at?: string
          document_type?: string
          document_url: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          advertiser_id?: string
          created_at?: string
          document_type?: string
          document_url?: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      campaign_migrations: {
        Row: {
          advertiser_id: string
          campaign_id: string | null
          created_at: string
          created_by: string | null
          id: string
          migration_date: string
          notes: string | null
          package_order_id: string | null
          source_name: string
          source_type: string
          switch_order_id: string | null
          updated_at: string
          users_migrated: number
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          campaign_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          migration_date?: string
          notes?: string | null
          package_order_id?: string | null
          source_name: string
          source_type?: string
          switch_order_id?: string | null
          updated_at?: string
          users_migrated?: number
        }
        Update: {
          advertiser_id?: string
          campaign_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          migration_date?: string
          notes?: string | null
          package_order_id?: string | null
          source_name?: string
          source_type?: string
          switch_order_id?: string | null
          updated_at?: string
          users_migrated?: number
        }
        Relationships: [
          {
            foreignKeyName: "campaign_migrations_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_migrations_package_order_id_fkey"
            columns: ["package_order_id"]
            isOneToOne: false
            referencedRelation: "package_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_migrations_switch_order_id_fkey"
            columns: ["switch_order_id"]
            isOneToOne: false
            referencedRelation: "switch_offer_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_questions: {
        Row: {
          campaign_id: string
          correct_answer: boolean
          created_at: string
          id: string
          question: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          correct_answer: boolean
          created_at?: string
          id?: string
          question: string
        }
        Update: {
          campaign_id?: string
          correct_answer?: boolean
          created_at?: string
          id?: string
          question?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_questions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_script_health: {
        Row: {
          campaign_id: string
          campaign_tracker_install_id: string | null
          domain: string | null
          flagged_at: string | null
          flagged_reason: string | null
          id: string
          install_integrity: string | null
          integrity_message: string | null
          last_ping_at: string | null
          last_script_signature: string | null
          last_tracker_version: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          campaign_tracker_install_id?: string | null
          domain?: string | null
          flagged_at?: string | null
          flagged_reason?: string | null
          id?: string
          install_integrity?: string | null
          integrity_message?: string | null
          last_ping_at?: string | null
          last_script_signature?: string | null
          last_tracker_version?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          campaign_tracker_install_id?: string | null
          domain?: string | null
          flagged_at?: string | null
          flagged_reason?: string | null
          id?: string
          install_integrity?: string | null
          integrity_message?: string | null
          last_ping_at?: string | null
          last_script_signature?: string | null
          last_tracker_version?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_script_health_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: true
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_script_health_campaign_tracker_install_id_fkey"
            columns: ["campaign_tracker_install_id"]
            isOneToOne: false
            referencedRelation: "campaign_tracker_installs"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_sources: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          type: Database["public"]["Enums"]["source_type"]
          url: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          type?: Database["public"]["Enums"]["source_type"]
          url: string
          verified?: boolean
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          type?: Database["public"]["Enums"]["source_type"]
          url?: string
          verified?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "campaign_sources_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_tracker_installs: {
        Row: {
          api_key_snapshot: string | null
          campaign_id: string
          created_at: string
          id: string
          installed_at: string | null
          release_id: string
          snippet: string | null
          status: string
          tracker_release_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          api_key_snapshot?: string | null
          campaign_id: string
          created_at?: string
          id?: string
          installed_at?: string | null
          release_id: string
          snippet?: string | null
          status?: string
          tracker_release_id?: string | null
          updated_at?: string | null
        }
        Update: {
          api_key_snapshot?: string | null
          campaign_id?: string
          created_at?: string
          id?: string
          installed_at?: string | null
          release_id?: string
          snippet?: string | null
          status?: string
          tracker_release_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_tracker_installs_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: true
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_tracker_installs_release_id_fkey"
            columns: ["release_id"]
            isOneToOne: false
            referencedRelation: "tracker_releases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_tracker_installs_tracker_release_id_fkey"
            columns: ["tracker_release_id"]
            isOneToOne: false
            referencedRelation: "tracker_releases"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_upgrade_notices: {
        Row: {
          acknowledged: boolean
          campaign_id: string
          created_at: string
          from_version: string | null
          id: string
          message: string | null
          severity: string
          to_version: string
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean
          campaign_id: string
          created_at?: string
          from_version?: string | null
          id?: string
          message?: string | null
          severity?: string
          to_version: string
        }
        Update: {
          acknowledged?: boolean
          campaign_id?: string
          created_at?: string
          from_version?: string | null
          id?: string
          message?: string | null
          severity?: string
          to_version?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_upgrade_notices_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_verification_cases: {
        Row: {
          admin_notes: string | null
          advertiser_id: string
          campaign_id: string | null
          created_at: string
          id: string
          package_order_id: string | null
          requested_documents: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          source: string
          status: string
          switch_order_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          advertiser_id: string
          campaign_id?: string | null
          created_at?: string
          id?: string
          package_order_id?: string | null
          requested_documents?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source: string
          status?: string
          switch_order_id?: string | null
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          advertiser_id?: string
          campaign_id?: string | null
          created_at?: string
          id?: string
          package_order_id?: string | null
          requested_documents?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source?: string
          status?: string
          switch_order_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_verification_cases_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_verification_cases_package_order_id_fkey"
            columns: ["package_order_id"]
            isOneToOne: false
            referencedRelation: "package_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_verification_cases_switch_order_id_fkey"
            columns: ["switch_order_id"]
            isOneToOne: false
            referencedRelation: "switch_offer_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_verification_documents: {
        Row: {
          case_id: string
          created_at: string
          document_type: string
          file_name: string
          id: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          created_at?: string
          document_type: string
          file_name: string
          id?: string
          storage_path: string
        }
        Update: {
          case_id?: string
          created_at?: string
          document_type?: string
          file_name?: string
          id?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_verification_documents_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "campaign_verification_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          ad_type: Database["public"]["Enums"]["advertiser_type"] | null
          advertiser_id: string
          app_link: string | null
          approval_notified_at: string | null
          auto_activation_at: string
          budget_remaining: number
          campaign_mode: string
          completed_at: string | null
          created_at: string
          email_notifications_enabled: boolean
          extra_escrow_buffer: number
          id: string
          integration_type: string
          integration_verified: boolean
          is_draft: boolean
          name: string
          notified_event_count: number
          offer_text: string | null
          platform_type: string
          price_download: number
          price_purchase: number
          price_signup: number
          promo_media_path: string | null
          promo_media_type: string | null
          promo_media_url: string | null
          selected_milestones: string[]
          status: Database["public"]["Enums"]["campaign_status"]
          target_countries: string[] | null
          target_states: string[] | null
          target_users: number
          total_cost: number
          website_id: string | null
        }
        ComputedFields: never
        Insert: {
          ad_type?: Database["public"]["Enums"]["advertiser_type"] | null
          advertiser_id: string
          app_link?: string | null
          approval_notified_at?: string | null
          auto_activation_at?: string
          budget_remaining?: number
          campaign_mode?: string
          completed_at?: string | null
          created_at?: string
          email_notifications_enabled?: boolean
          extra_escrow_buffer?: number
          id?: string
          integration_type?: string
          integration_verified?: boolean
          is_draft?: boolean
          name: string
          notified_event_count?: number
          offer_text?: string | null
          platform_type?: string
          price_download?: number
          price_purchase?: number
          price_signup?: number
          promo_media_path?: string | null
          promo_media_type?: string | null
          promo_media_url?: string | null
          selected_milestones?: string[]
          status?: Database["public"]["Enums"]["campaign_status"]
          target_countries?: string[] | null
          target_states?: string[] | null
          target_users?: number
          total_cost?: number
          website_id?: string | null
        }
        Update: {
          ad_type?: Database["public"]["Enums"]["advertiser_type"] | null
          advertiser_id?: string
          app_link?: string | null
          approval_notified_at?: string | null
          auto_activation_at?: string
          budget_remaining?: number
          campaign_mode?: string
          completed_at?: string | null
          created_at?: string
          email_notifications_enabled?: boolean
          extra_escrow_buffer?: number
          id?: string
          integration_type?: string
          integration_verified?: boolean
          is_draft?: boolean
          name?: string
          notified_event_count?: number
          offer_text?: string | null
          platform_type?: string
          price_download?: number
          price_purchase?: number
          price_signup?: number
          promo_media_path?: string | null
          promo_media_type?: string | null
          promo_media_url?: string | null
          selected_milestones?: string[]
          status?: Database["public"]["Enums"]["campaign_status"]
          target_countries?: string[] | null
          target_states?: string[] | null
          target_users?: number
          total_cost?: number
          website_id?: string | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          description: string | null
          goal_options: string[]
          group_id: string | null
          id: string
          is_active: boolean
          is_partnership: boolean
          mode: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          goal_options?: string[]
          group_id?: string | null
          id?: string
          is_active?: boolean
          is_partnership?: boolean
          mode?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          goal_options?: string[]
          group_id?: string | null
          id?: string
          is_active?: boolean
          is_partnership?: boolean
          mode?: string
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "category_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      category_change_requests: {
        Row: {
          admin_notes: string | null
          advertiser_id: string
          created_at: string
          current_category_id: string
          id: string
          reason: string
          requested_category_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          advertiser_id: string
          created_at?: string
          current_category_id: string
          id?: string
          reason: string
          requested_category_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          advertiser_id?: string
          created_at?: string
          current_category_id?: string
          id?: string
          reason?: string
          requested_category_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      category_groups: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          name: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      clicks: {
        Row: {
          created_at: string
          id: string
          ip: string | null
          referral_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip?: string | null
          referral_id: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ip?: string | null
          referral_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clicks_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: false
            referencedRelation: "referrals"
            referencedColumns: ["id"]
          },
        ]
      }
      company_signature: {
        Row: {
          company_name: string
          created_at: string
          id: string
          representative_name: string
          representative_position: string
          signature_path: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          company_name: string
          created_at?: string
          id?: string
          representative_name: string
          representative_position: string
          signature_path: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          company_name?: string
          created_at?: string
          id?: string
          representative_name?: string
          representative_position?: string
          signature_path?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      competitor_apps: {
        Row: {
          category: string | null
          created_at: string
          id: string
          is_active: boolean
          logo_path: string | null
          logo_url: string | null
          name: string
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          logo_path?: string | null
          logo_url?: string | null
          name: string
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          logo_path?: string | null
          logo_url?: string | null
          name?: string
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          admin_reply: string | null
          created_at: string | null
          email: string
          id: string
          is_read: boolean | null
          message: string
          name: string
          replied_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_reply?: string | null
          created_at?: string | null
          email: string
          id?: string
          is_read?: boolean | null
          message: string
          name: string
          replied_at?: string | null
        }
        Update: {
          admin_reply?: string | null
          created_at?: string | null
          email?: string
          id?: string
          is_read?: boolean | null
          message?: string
          name?: string
          replied_at?: string | null
        }
        Relationships: []
      }
      creative_campaigns: {
        Row: {
          advertiser_id: string
          campaign_id: string
          created_at: string
          event_types: string[]
          id: string
          media_link: string
          media_type: string
          min_interactions: number
          placement_fee: number
          rate_per_interaction: number
          subscriber_rate: number | null
          target_subscribers: number | null
          transcription: string | null
          transcription_confirmed: boolean | null
          updated_at: string
          viewer_rate: number | null
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          campaign_id: string
          created_at?: string
          event_types?: string[]
          id?: string
          media_link: string
          media_type: string
          min_interactions?: number
          placement_fee?: number
          rate_per_interaction?: number
          subscriber_rate?: number | null
          target_subscribers?: number | null
          transcription?: string | null
          transcription_confirmed?: boolean | null
          updated_at?: string
          viewer_rate?: number | null
        }
        Update: {
          advertiser_id?: string
          campaign_id?: string
          created_at?: string
          event_types?: string[]
          id?: string
          media_link?: string
          media_type?: string
          min_interactions?: number
          placement_fee?: number
          rate_per_interaction?: number
          subscriber_rate?: number | null
          target_subscribers?: number | null
          transcription?: string | null
          transcription_confirmed?: boolean | null
          updated_at?: string
          viewer_rate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "creative_campaigns_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      email_templates: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          name: string
          subject: string
          updated_at: string
          variables: string[]
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          subject: string
          updated_at?: string
          variables?: string[]
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          subject?: string
          updated_at?: string
          variables?: string[]
        }
        Relationships: []
      }
      events: {
        Row: {
          amount: number | null
          campaign_id: string
          created_at: string
          event_type: Database["public"]["Enums"]["event_type"]
          external_user_id: string
          id: string
          ip: string | null
          referral_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          campaign_id: string
          created_at?: string
          event_type: Database["public"]["Enums"]["event_type"]
          external_user_id: string
          id?: string
          ip?: string | null
          referral_id?: string | null
        }
        Update: {
          amount?: number | null
          campaign_id?: string
          created_at?: string
          event_type?: Database["public"]["Enums"]["event_type"]
          external_user_id?: string
          id?: string
          ip?: string | null
          referral_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: false
            referencedRelation: "referrals"
            referencedColumns: ["id"]
          },
        ]
      }
      extension_clicks: {
        Row: {
          campaign_id: string
          created_at: string
          destination_url: string
          ext_user_id: string
          id: string
          ip: string | null
          status: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          destination_url: string
          ext_user_id: string
          id?: string
          ip?: string | null
          status?: string
          user_agent?: string | null
        }
        Update: {
          campaign_id?: string
          created_at?: string
          destination_url?: string
          ext_user_id?: string
          id?: string
          ip?: string | null
          status?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "extension_clicks_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      extension_conversions: {
        Row: {
          click_id: string
          created_at: string
          event_type: string
          id: string
          rewarded: boolean
          status: string
        }
        ComputedFields: never
        Insert: {
          click_id: string
          created_at?: string
          event_type: string
          id?: string
          rewarded?: boolean
          status?: string
        }
        Update: {
          click_id?: string
          created_at?: string
          event_type?: string
          id?: string
          rewarded?: boolean
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "extension_conversions_click_id_fkey"
            columns: ["click_id"]
            isOneToOne: false
            referencedRelation: "extension_clicks"
            referencedColumns: ["id"]
          },
        ]
      }
      extension_rewards: {
        Row: {
          campaign_id: string
          click_id: string | null
          created_at: string
          ext_user_id: string
          id: string
          points: number
          reward_type: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          click_id?: string | null
          created_at?: string
          ext_user_id: string
          id?: string
          points?: number
          reward_type: string
        }
        Update: {
          campaign_id?: string
          click_id?: string | null
          created_at?: string
          ext_user_id?: string
          id?: string
          points?: number
          reward_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "extension_rewards_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "extension_rewards_click_id_fkey"
            columns: ["click_id"]
            isOneToOne: false
            referencedRelation: "extension_clicks"
            referencedColumns: ["id"]
          },
        ]
      }
      external_referral_programs: {
        Row: {
          activation_fee_paid: boolean
          admin_notes: string | null
          admin_referral_code: string | null
          admin_referral_link: string | null
          advertiser_id: string
          campaign_id: string
          compensation_structure: string
          created_at: string
          id: string
          referral_guide: string
          registration_link: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activation_fee_paid?: boolean
          admin_notes?: string | null
          admin_referral_code?: string | null
          admin_referral_link?: string | null
          advertiser_id: string
          campaign_id: string
          compensation_structure?: string
          created_at?: string
          id?: string
          referral_guide?: string
          registration_link?: string
          status?: string
          updated_at?: string
        }
        Update: {
          activation_fee_paid?: boolean
          admin_notes?: string | null
          admin_referral_code?: string | null
          admin_referral_link?: string | null
          advertiser_id?: string
          campaign_id?: string
          compensation_structure?: string
          created_at?: string
          id?: string
          referral_guide?: string
          registration_link?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "external_referral_programs_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      letters_of_intent: {
        Row: {
          admin_notes: string | null
          advertiser_id: string
          advertiser_signature_path: string
          agreement_id: string
          approved_at: string | null
          business_email: string
          campaign_goal: string
          campaign_launched_at: string | null
          company_name: string
          contact_person: string
          country: string
          created_at: string
          current_progress: number
          custom_duration_text: string | null
          custom_goal_text: string | null
          customer_goal: number
          duration_days: number | null
          generated_at: string | null
          id: string
          job_title: string
          karbali_company_name_snapshot: string | null
          karbali_rep_name_snapshot: string | null
          karbali_rep_position_snapshot: string | null
          karbali_signature_path_snapshot: string | null
          notes: string | null
          pdf_path: string | null
          phone: string
          products: string[]
          rejected_at: string | null
          status: Database["public"]["Enums"]["loi_status"]
          threshold_reached_at: string | null
          updated_at: string
          website: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          advertiser_id: string
          advertiser_signature_path: string
          agreement_id: string
          approved_at?: string | null
          business_email: string
          campaign_goal: string
          campaign_launched_at?: string | null
          company_name: string
          contact_person: string
          country: string
          created_at?: string
          current_progress?: number
          custom_duration_text?: string | null
          custom_goal_text?: string | null
          customer_goal: number
          duration_days?: number | null
          generated_at?: string | null
          id?: string
          job_title: string
          karbali_company_name_snapshot?: string | null
          karbali_rep_name_snapshot?: string | null
          karbali_rep_position_snapshot?: string | null
          karbali_signature_path_snapshot?: string | null
          notes?: string | null
          pdf_path?: string | null
          phone: string
          products?: string[]
          rejected_at?: string | null
          status?: Database["public"]["Enums"]["loi_status"]
          threshold_reached_at?: string | null
          updated_at?: string
          website: string
        }
        Update: {
          admin_notes?: string | null
          advertiser_id?: string
          advertiser_signature_path?: string
          agreement_id?: string
          approved_at?: string | null
          business_email?: string
          campaign_goal?: string
          campaign_launched_at?: string | null
          company_name?: string
          contact_person?: string
          country?: string
          created_at?: string
          current_progress?: number
          custom_duration_text?: string | null
          custom_goal_text?: string | null
          customer_goal?: number
          duration_days?: number | null
          generated_at?: string | null
          id?: string
          job_title?: string
          karbali_company_name_snapshot?: string | null
          karbali_rep_name_snapshot?: string | null
          karbali_rep_position_snapshot?: string | null
          karbali_signature_path_snapshot?: string | null
          notes?: string | null
          pdf_path?: string | null
          phone?: string
          products?: string[]
          rejected_at?: string | null
          status?: Database["public"]["Enums"]["loi_status"]
          threshold_reached_at?: string | null
          updated_at?: string
          website?: string
        }
        Relationships: []
      }
      manual_events: {
        Row: {
          campaign_id: string
          count: number
          created_at: string
          event_type: string
          id: string
          notes: string | null
          purchase_amount: number | null
          recorded_by: string
          total_deducted: number
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          count?: number
          created_at?: string
          event_type: string
          id?: string
          notes?: string | null
          purchase_amount?: number | null
          recorded_by: string
          total_deducted?: number
        }
        Update: {
          campaign_id?: string
          count?: number
          created_at?: string
          event_type?: string
          id?: string
          notes?: string | null
          purchase_amount?: number | null
          recorded_by?: string
          total_deducted?: number
        }
        Relationships: [
          {
            foreignKeyName: "manual_events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      migration_opportunities: {
        Row: {
          category: string | null
          completion_rate: number
          created_at: string
          current_brand: string
          current_brand_logo_path: string | null
          eligible_users: number
          estimated_cost_usd: number
          estimated_duration_days: number
          id: string
          is_active: boolean
          target_brand: string
          target_brand_logo_path: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          completion_rate?: number
          created_at?: string
          current_brand: string
          current_brand_logo_path?: string | null
          eligible_users?: number
          estimated_cost_usd?: number
          estimated_duration_days?: number
          id?: string
          is_active?: boolean
          target_brand: string
          target_brand_logo_path?: string | null
          updated_at?: string
        }
        Update: {
          category?: string | null
          completion_rate?: number
          created_at?: string
          current_brand?: string
          current_brand_logo_path?: string | null
          eligible_users?: number
          estimated_cost_usd?: number
          estimated_duration_days?: number
          id?: string
          is_active?: boolean
          target_brand?: string
          target_brand_logo_path?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      milestones: {
        Row: {
          created_at: string
          default_order: number
          description: string | null
          id: string
          is_active: boolean
          is_commission_based: boolean
          name: string
          requires_duration: boolean
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_order?: number
          description?: string | null
          id?: string
          is_active?: boolean
          is_commission_based?: boolean
          name: string
          requires_duration?: boolean
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_order?: number
          description?: string | null
          id?: string
          is_active?: boolean
          is_commission_based?: boolean
          name?: string
          requires_duration?: boolean
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      offerwall_interactions: {
        Row: {
          attempt_number: number
          campaign_id: string
          charge_amount: number
          created_at: string
          external_user_id: string
          id: string
          is_correct: boolean
          points_earned: number
          question_id: string
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          campaign_id: string
          charge_amount?: number
          created_at?: string
          external_user_id: string
          id?: string
          is_correct: boolean
          points_earned?: number
          question_id: string
        }
        Update: {
          attempt_number?: number
          campaign_id?: string
          charge_amount?: number
          created_at?: string
          external_user_id?: string
          id?: string
          is_correct?: boolean
          points_earned?: number
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "offerwall_interactions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offerwall_interactions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "campaign_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      offline_offers: {
        Row: {
          admin_notes: string | null
          advertiser_id: string
          business_address: string
          business_email: string
          business_phone: string
          created_at: string
          description: string | null
          id: string
          moq_unit: Database["public"]["Enums"]["moq_unit"]
          moq_value: number
          product_name: string
          reviewed_at: string | null
          state: string
          status: string
          submission_fee: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          advertiser_id: string
          business_address: string
          business_email: string
          business_phone: string
          created_at?: string
          description?: string | null
          id?: string
          moq_unit: Database["public"]["Enums"]["moq_unit"]
          moq_value: number
          product_name: string
          reviewed_at?: string | null
          state: string
          status?: string
          submission_fee?: number
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          advertiser_id?: string
          business_address?: string
          business_email?: string
          business_phone?: string
          created_at?: string
          description?: string | null
          id?: string
          moq_unit?: Database["public"]["Enums"]["moq_unit"]
          moq_value?: number
          product_name?: string
          reviewed_at?: string | null
          state?: string
          status?: string
          submission_fee?: number
          updated_at?: string
        }
        Relationships: []
      }
      offline_orders: {
        Row: {
          accept_deadline: string
          accepted_at: string | null
          admin_notes: string | null
          advertiser_id: string
          buyer_email: string | null
          buyer_name: string
          buyer_phone: string | null
          commission_amount: number
          commission_rate: number
          confirmed_at: string | null
          created_at: string
          fulfill_deadline: string | null
          fulfilled_at: string | null
          id: string
          notification_sent_at: string | null
          offer_id: string
          quantity: number
          status: Database["public"]["Enums"]["offline_order_status"]
          total_amount: number
          unit_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accept_deadline?: string
          accepted_at?: string | null
          admin_notes?: string | null
          advertiser_id: string
          buyer_email?: string | null
          buyer_name: string
          buyer_phone?: string | null
          commission_amount?: number
          commission_rate?: number
          confirmed_at?: string | null
          created_at?: string
          fulfill_deadline?: string | null
          fulfilled_at?: string | null
          id?: string
          notification_sent_at?: string | null
          offer_id: string
          quantity: number
          status?: Database["public"]["Enums"]["offline_order_status"]
          total_amount: number
          unit_price: number
          updated_at?: string
        }
        Update: {
          accept_deadline?: string
          accepted_at?: string | null
          admin_notes?: string | null
          advertiser_id?: string
          buyer_email?: string | null
          buyer_name?: string
          buyer_phone?: string | null
          commission_amount?: number
          commission_rate?: number
          confirmed_at?: string | null
          created_at?: string
          fulfill_deadline?: string | null
          fulfilled_at?: string | null
          id?: string
          notification_sent_at?: string | null
          offer_id?: string
          quantity?: number
          status?: Database["public"]["Enums"]["offline_order_status"]
          total_amount?: number
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "offline_orders_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "offline_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      package_milestones: {
        Row: {
          commission_pct: number | null
          created_at: string
          id: string
          milestone_id: string
          package_id: string
          price_usd: number | null
          pricing_type: string
          step_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commission_pct?: number | null
          created_at?: string
          id?: string
          milestone_id: string
          package_id: string
          price_usd?: number | null
          pricing_type?: string
          step_order?: number
          updated_at?: string
        }
        Update: {
          commission_pct?: number | null
          created_at?: string
          id?: string
          milestone_id?: string
          package_id?: string
          price_usd?: number | null
          pricing_type?: string
          step_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "package_milestones_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_milestones_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "ad_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      package_order_deliveries: {
        Row: {
          charged_usd: number
          competitor_breakdown: Json | null
          created_at: string
          delivered_by: string | null
          delivery_date: string
          engagement_metrics: Json | null
          fresh_users: number
          id: string
          milestone_id: string | null
          notes: string | null
          order_id: string
          swift_action_key: string | null
          total_txn_amount: number | null
          txn_rows: Json | null
          updated_at: string
          users_delivered: number
        }
        ComputedFields: never
        Insert: {
          charged_usd?: number
          competitor_breakdown?: Json | null
          created_at?: string
          delivered_by?: string | null
          delivery_date?: string
          engagement_metrics?: Json | null
          fresh_users?: number
          id?: string
          milestone_id?: string | null
          notes?: string | null
          order_id: string
          swift_action_key?: string | null
          total_txn_amount?: number | null
          txn_rows?: Json | null
          updated_at?: string
          users_delivered?: number
        }
        Update: {
          charged_usd?: number
          competitor_breakdown?: Json | null
          created_at?: string
          delivered_by?: string | null
          delivery_date?: string
          engagement_metrics?: Json | null
          fresh_users?: number
          id?: string
          milestone_id?: string | null
          notes?: string | null
          order_id?: string
          swift_action_key?: string | null
          total_txn_amount?: number | null
          txn_rows?: Json | null
          updated_at?: string
          users_delivered?: number
        }
        Relationships: [
          {
            foreignKeyName: "package_order_deliveries_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_order_deliveries_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "package_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      package_orders: {
        Row: {
          admin_edit_note: string | null
          admin_notes: string | null
          advertiser_id: string
          app_links: string[]
          created_at: string
          duration_days: number
          ends_at: string | null
          escrow_spent_usd: number
          id: string
          is_trial: boolean
          milestone_breakdown: Json | null
          offer_text: string | null
          package_id: string | null
          package_name: string
          package_type: string
          payment_method: string
          payment_reference: string | null
          platform: string | null
          promo_media_path: string | null
          promo_media_type: string | null
          promo_media_url: string | null
          proposed_actions: Json | null
          proposed_total_usd: number | null
          refunded_at: string | null
          refunded_usd: number
          reviewed_at: string | null
          reviewed_by: string | null
          selected_milestone_ids: string[] | null
          starts_at: string | null
          status: string
          swift_actions: Json | null
          swift_base_price_usd: number | null
          target_countries: string[] | null
          target_milestone_id: string | null
          target_states: string[] | null
          total_amount_usd: number
          trial_variant: string | null
          unit_label: string
          unit_price_usd: number
          units: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_edit_note?: string | null
          admin_notes?: string | null
          advertiser_id: string
          app_links?: string[]
          created_at?: string
          duration_days: number
          ends_at?: string | null
          escrow_spent_usd?: number
          id?: string
          is_trial?: boolean
          milestone_breakdown?: Json | null
          offer_text?: string | null
          package_id?: string | null
          package_name: string
          package_type?: string
          payment_method: string
          payment_reference?: string | null
          platform?: string | null
          promo_media_path?: string | null
          promo_media_type?: string | null
          promo_media_url?: string | null
          proposed_actions?: Json | null
          proposed_total_usd?: number | null
          refunded_at?: string | null
          refunded_usd?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          selected_milestone_ids?: string[] | null
          starts_at?: string | null
          status?: string
          swift_actions?: Json | null
          swift_base_price_usd?: number | null
          target_countries?: string[] | null
          target_milestone_id?: string | null
          target_states?: string[] | null
          total_amount_usd: number
          trial_variant?: string | null
          unit_label: string
          unit_price_usd: number
          units: number
          updated_at?: string
        }
        Update: {
          admin_edit_note?: string | null
          admin_notes?: string | null
          advertiser_id?: string
          app_links?: string[]
          created_at?: string
          duration_days?: number
          ends_at?: string | null
          escrow_spent_usd?: number
          id?: string
          is_trial?: boolean
          milestone_breakdown?: Json | null
          offer_text?: string | null
          package_id?: string | null
          package_name?: string
          package_type?: string
          payment_method?: string
          payment_reference?: string | null
          platform?: string | null
          promo_media_path?: string | null
          promo_media_type?: string | null
          promo_media_url?: string | null
          proposed_actions?: Json | null
          proposed_total_usd?: number | null
          refunded_at?: string | null
          refunded_usd?: number
          reviewed_at?: string | null
          reviewed_by?: string | null
          selected_milestone_ids?: string[] | null
          starts_at?: string | null
          status?: string
          swift_actions?: Json | null
          swift_base_price_usd?: number | null
          target_countries?: string[] | null
          target_milestone_id?: string | null
          target_states?: string[] | null
          total_amount_usd?: number
          trial_variant?: string | null
          unit_label?: string
          unit_price_usd?: number
          units?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "package_orders_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "ad_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "package_orders_target_milestone_id_fkey"
            columns: ["target_milestone_id"]
            isOneToOne: false
            referencedRelation: "milestones"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          company_name: string | null
          created_at: string
          created_by_admin: boolean
          deleted_at: string | null
          deleted_by: string | null
          email: string
          full_name: string | null
          id: string
          is_blocked: boolean
          terms_accepted_at: string | null
          website: string | null
          whatsapp_otp_code: string | null
          whatsapp_otp_expires_at: string | null
          whatsapp_phone: string | null
          whatsapp_verified: boolean
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          company_name?: string | null
          created_at?: string
          created_by_admin?: boolean
          deleted_at?: string | null
          deleted_by?: string | null
          email: string
          full_name?: string | null
          id: string
          is_blocked?: boolean
          terms_accepted_at?: string | null
          website?: string | null
          whatsapp_otp_code?: string | null
          whatsapp_otp_expires_at?: string | null
          whatsapp_phone?: string | null
          whatsapp_verified?: boolean
        }
        Update: {
          avatar_url?: string | null
          company_name?: string | null
          created_at?: string
          created_by_admin?: boolean
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string
          full_name?: string | null
          id?: string
          is_blocked?: boolean
          terms_accepted_at?: string | null
          website?: string | null
          whatsapp_otp_code?: string | null
          whatsapp_otp_expires_at?: string | null
          whatsapp_phone?: string | null
          whatsapp_verified?: boolean
        }
        Relationships: []
      }
      quiz_change_requests: {
        Row: {
          admin_notes: string | null
          advertiser_id: string
          campaign_id: string
          created_at: string
          id: string
          question_id: string
          reason: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          advertiser_id: string
          campaign_id: string
          created_at?: string
          id?: string
          question_id: string
          reason: string
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          advertiser_id?: string
          campaign_id?: string
          created_at?: string
          id?: string
          question_id?: string
          reason?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          count: number
          key: string
          updated_at: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          key: string
          updated_at?: string
          window_start: string
        }
        Update: {
          count?: number
          key?: string
          updated_at?: string
          window_start?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          campaign_id: string
          code: string
          created_at: string
          id: string
          redirect_url: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          code: string
          created_at?: string
          id?: string
          redirect_url?: string | null
        }
        Update: {
          campaign_id?: string
          code?: string
          created_at?: string
          id?: string
          redirect_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "referrals_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      roast_boost_deliveries: {
        Row: {
          amount_released: number
          comments: string | null
          comments_count: number
          created_at: string
          created_by: string | null
          id: string
          likes: number
          new_followers: number
          note: string | null
          order_id: string
          post_id: string | null
          reposts: number
          shares: number
        }
        ComputedFields: never
        Insert: {
          amount_released?: number
          comments?: string | null
          comments_count?: number
          created_at?: string
          created_by?: string | null
          id?: string
          likes?: number
          new_followers?: number
          note?: string | null
          order_id: string
          post_id?: string | null
          reposts?: number
          shares?: number
        }
        Update: {
          amount_released?: number
          comments?: string | null
          comments_count?: number
          created_at?: string
          created_by?: string | null
          id?: string
          likes?: number
          new_followers?: number
          note?: string | null
          order_id?: string
          post_id?: string | null
          reposts?: number
          shares?: number
        }
        Relationships: [
          {
            foreignKeyName: "roast_boost_deliveries_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "roast_boost_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roast_boost_deliveries_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "roast_boost_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      roast_boost_orders: {
        Row: {
          admin_notes: string | null
          advertiser_id: string
          created_at: string
          daily_cost: number
          daily_fee_per_user: number
          days: number
          ends_at: string | null
          escrow_balance: number
          follower_cost: number
          followers: number
          followers_delivered: number
          id: string
          offer_media_path: string | null
          offer_media_type: string | null
          offer_media_url: string | null
          offer_text: string | null
          page_url: string
          platform: string
          price_per_1000: number
          starts_at: string | null
          status: string
          subtype: string
          total_cost: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          advertiser_id: string
          created_at?: string
          daily_cost: number
          daily_fee_per_user: number
          days: number
          ends_at?: string | null
          escrow_balance: number
          follower_cost: number
          followers: number
          followers_delivered?: number
          id?: string
          offer_media_path?: string | null
          offer_media_type?: string | null
          offer_media_url?: string | null
          offer_text?: string | null
          page_url: string
          platform: string
          price_per_1000: number
          starts_at?: string | null
          status?: string
          subtype: string
          total_cost: number
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          advertiser_id?: string
          created_at?: string
          daily_cost?: number
          daily_fee_per_user?: number
          days?: number
          ends_at?: string | null
          escrow_balance?: number
          follower_cost?: number
          followers?: number
          followers_delivered?: number
          id?: string
          offer_media_path?: string | null
          offer_media_type?: string | null
          offer_media_url?: string | null
          offer_text?: string | null
          page_url?: string
          platform?: string
          price_per_1000?: number
          starts_at?: string | null
          status?: string
          subtype?: string
          total_cost?: number
          updated_at?: string
        }
        Relationships: []
      }
      roast_boost_posts: {
        Row: {
          created_at: string
          id: string
          order_id: string
          post_url: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          post_url: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          post_url?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "roast_boost_posts_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "roast_boost_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      roast_boost_pricing: {
        Row: {
          daily_fee_per_user: number
          is_active: boolean
          min_days: number
          min_followers: number
          platforms: string[]
          price_per_1000: number
          subtype: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          daily_fee_per_user?: number
          is_active?: boolean
          min_days?: number
          min_followers?: number
          platforms?: string[]
          price_per_1000?: number
          subtype: string
          updated_at?: string
        }
        Update: {
          daily_fee_per_user?: number
          is_active?: boolean
          min_days?: number
          min_followers?: number
          platforms?: string[]
          price_per_1000?: number
          subtype?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_content: {
        Row: {
          content: string | null
          id: string
          is_visible: boolean | null
          section_key: string
          sort_order: number | null
          subtitle: string | null
          title: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          id?: string
          is_visible?: boolean | null
          section_key: string
          sort_order?: number | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          content?: string | null
          id?: string
          is_visible?: boolean | null
          section_key?: string
          sort_order?: number | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      swift_churn_feedback: {
        Row: {
          advertiser_id: string
          converted: boolean
          created_at: string
          id: string
          note: string | null
          offer_shown: boolean
          package_id: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          converted?: boolean
          created_at?: string
          id?: string
          note?: string | null
          offer_shown?: boolean
          package_id: string
          reason: string
        }
        Update: {
          advertiser_id?: string
          converted?: boolean
          created_at?: string
          id?: string
          note?: string | null
          offer_shown?: boolean
          package_id?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "swift_churn_feedback_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "ad_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      swift_daily_actions: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          price_per_user_per_day: number
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          price_per_user_per_day?: number
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          price_per_user_per_day?: number
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      swift_package_actions: {
        Row: {
          action_id: string
          created_at: string
          id: string
          package_id: string
          price_override_usd: number | null
        }
        ComputedFields: never
        Insert: {
          action_id: string
          created_at?: string
          id?: string
          package_id: string
          price_override_usd?: number | null
        }
        Update: {
          action_id?: string
          created_at?: string
          id?: string
          package_id?: string
          price_override_usd?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "swift_package_actions_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "swift_daily_actions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "swift_package_actions_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "ad_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      swift_price_tiers: {
        Row: {
          created_at: string
          id: string
          max_units: number
          min_units: number
          package_id: string
          price_per_user_usd: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          max_units: number
          min_units: number
          package_id: string
          price_per_user_usd: number
        }
        Update: {
          created_at?: string
          id?: string
          max_units?: number
          min_units?: number
          package_id?: string
          price_per_user_usd?: number
        }
        Relationships: [
          {
            foreignKeyName: "swift_price_tiers_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "ad_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      switch_offer_orders: {
        Row: {
          admin_notes: string | null
          advertiser_id: string
          batch_size: number
          competitor_app_id: string | null
          competitor_app_name: string | null
          completed_at: string | null
          created_at: string
          flat_price_usd: number
          id: string
          offer_id: string
          offer_text: string | null
          offer_title: string
          promo_media_path: string | null
          promo_media_type: string | null
          promo_media_url: string | null
          starts_at: string
          status: string
          target_link: string | null
          updated_at: string
          users_delivered: number
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          advertiser_id: string
          batch_size: number
          competitor_app_id?: string | null
          competitor_app_name?: string | null
          completed_at?: string | null
          created_at?: string
          flat_price_usd: number
          id?: string
          offer_id: string
          offer_text?: string | null
          offer_title: string
          promo_media_path?: string | null
          promo_media_type?: string | null
          promo_media_url?: string | null
          starts_at?: string
          status?: string
          target_link?: string | null
          updated_at?: string
          users_delivered?: number
        }
        Update: {
          admin_notes?: string | null
          advertiser_id?: string
          batch_size?: number
          competitor_app_id?: string | null
          competitor_app_name?: string | null
          completed_at?: string | null
          created_at?: string
          flat_price_usd?: number
          id?: string
          offer_id?: string
          offer_text?: string | null
          offer_title?: string
          promo_media_path?: string | null
          promo_media_type?: string | null
          promo_media_url?: string | null
          starts_at?: string
          status?: string
          target_link?: string | null
          updated_at?: string
          users_delivered?: number
        }
        Relationships: [
          {
            foreignKeyName: "switch_offer_orders_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "switch_offers"
            referencedColumns: ["id"]
          },
        ]
      }
      switch_offers: {
        Row: {
          advertiser_subtypes: Database["public"]["Enums"]["advertiser_subtype"][]
          batch_size: number
          competitor_app_id: string | null
          created_at: string
          description: string | null
          flat_price_usd: number
          id: string
          is_active: boolean
          platform: string
          target_link_required: boolean
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          advertiser_subtypes?: Database["public"]["Enums"]["advertiser_subtype"][]
          batch_size: number
          competitor_app_id?: string | null
          created_at?: string
          description?: string | null
          flat_price_usd: number
          id?: string
          is_active?: boolean
          platform?: string
          target_link_required?: boolean
          title: string
          updated_at?: string
        }
        Update: {
          advertiser_subtypes?: Database["public"]["Enums"]["advertiser_subtype"][]
          batch_size?: number
          competitor_app_id?: string | null
          created_at?: string
          description?: string | null
          flat_price_usd?: number
          id?: string
          is_active?: boolean
          platform?: string
          target_link_required?: boolean
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "switch_offers_competitor_app_id_fkey"
            columns: ["competitor_app_id"]
            isOneToOne: false
            referencedRelation: "competitor_apps"
            referencedColumns: ["id"]
          },
        ]
      }
      switch_order_metrics: {
        Row: {
          created_at: string
          delivered_by: string | null
          deposits_count: number
          id: string
          kyc_completed: number
          notes: string | null
          order_id: string
          profiles_created: number
          signups: number
          total_txn_amount: number
          txn_rows: Json | null
          updated_at: string
          users_switched: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivered_by?: string | null
          deposits_count?: number
          id?: string
          kyc_completed?: number
          notes?: string | null
          order_id: string
          profiles_created?: number
          signups?: number
          total_txn_amount?: number
          txn_rows?: Json | null
          updated_at?: string
          users_switched?: number
        }
        Update: {
          created_at?: string
          delivered_by?: string | null
          deposits_count?: number
          id?: string
          kyc_completed?: number
          notes?: string | null
          order_id?: string
          profiles_created?: number
          signups?: number
          total_txn_amount?: number
          txn_rows?: Json | null
          updated_at?: string
          users_switched?: number
        }
        Relationships: [
          {
            foreignKeyName: "switch_order_metrics_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "switch_offer_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      tracker_releases: {
        Row: {
          bundle_path: string
          changelog: string | null
          created_at: string
          force_upgrade: boolean
          id: string
          is_stable: boolean
          release_policy: string
          version: string
        }
        ComputedFields: never
        Insert: {
          bundle_path: string
          changelog?: string | null
          created_at?: string
          force_upgrade?: boolean
          id?: string
          is_stable?: boolean
          release_policy?: string
          version: string
        }
        Update: {
          bundle_path?: string
          changelog?: string | null
          created_at?: string
          force_upgrade?: boolean
          id?: string
          is_stable?: boolean
          release_policy?: string
          version?: string
        }
        Relationships: []
      }
      tracking_sessions: {
        Row: {
          advertiser_id: string | null
          campaign_id: string | null
          first_seen_at: string
          id: string
          last_seen_at: string
          metadata: Json | null
          referral_code: string | null
          referral_id: string | null
          tid: string
        }
        ComputedFields: never
        Insert: {
          advertiser_id?: string | null
          campaign_id?: string | null
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          metadata?: Json | null
          referral_code?: string | null
          referral_id?: string | null
          tid: string
        }
        Update: {
          advertiser_id?: string | null
          campaign_id?: string | null
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          metadata?: Json | null
          referral_code?: string | null
          referral_id?: string | null
          tid?: string
        }
        Relationships: [
          {
            foreignKeyName: "tracking_sessions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tracking_sessions_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: false
            referencedRelation: "referrals"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount: number
          campaign_id: string
          created_at: string
          description: string | null
          event_id: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          campaign_id: string
          created_at?: string
          description?: string | null
          event_id?: string | null
          id?: string
        }
        Update: {
          amount?: number
          campaign_id?: string
          created_at?: string
          description?: string | null
          event_id?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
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
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      users_tracking: {
        Row: {
          campaign_id: string
          external_user_id: string
          first_seen_at: string
          id: string
          referral_id: string | null
          referred_by: string | null
          tid: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          external_user_id: string
          first_seen_at?: string
          id?: string
          referral_id?: string | null
          referred_by?: string | null
          tid?: string | null
        }
        Update: {
          campaign_id?: string
          external_user_id?: string
          first_seen_at?: string
          id?: string
          referral_id?: string | null
          referred_by?: string | null
          tid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "users_tracking_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "users_tracking_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: false
            referencedRelation: "referrals"
            referencedColumns: ["id"]
          },
        ]
      }
      wallet_transactions: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          id: string
          reference: string | null
          status: string
          type: string
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          id?: string
          reference?: string | null
          status?: string
          type: string
          wallet_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          reference?: string | null
          status?: string
          type?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_transactions_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      wallets: {
        Row: {
          advertiser_id: string
          balance: number
          bonus_granted_total_usd: number
          bonus_usd: number
          created_at: string
          currency: string
          escrow_spent_total_usd: number
          first_1k_bonus_granted: boolean
          flutterwave_bank_name: string | null
          flutterwave_barter_id: string | null
          flutterwave_nuban: string | null
          flutterwave_psa_reference: string | null
          id: string
          is_activated: boolean
          paystack_customer_code: string | null
          paystack_dva_account_number: string | null
          paystack_dva_bank_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          advertiser_id: string
          balance?: number
          bonus_granted_total_usd?: number
          bonus_usd?: number
          created_at?: string
          currency?: string
          escrow_spent_total_usd?: number
          first_1k_bonus_granted?: boolean
          flutterwave_bank_name?: string | null
          flutterwave_barter_id?: string | null
          flutterwave_nuban?: string | null
          flutterwave_psa_reference?: string | null
          id?: string
          is_activated?: boolean
          paystack_customer_code?: string | null
          paystack_dva_account_number?: string | null
          paystack_dva_bank_name?: string | null
          updated_at?: string
        }
        Update: {
          advertiser_id?: string
          balance?: number
          bonus_granted_total_usd?: number
          bonus_usd?: number
          created_at?: string
          currency?: string
          escrow_spent_total_usd?: number
          first_1k_bonus_granted?: boolean
          flutterwave_bank_name?: string | null
          flutterwave_barter_id?: string | null
          flutterwave_nuban?: string | null
          flutterwave_psa_reference?: string | null
          id?: string
          is_activated?: boolean
          paystack_customer_code?: string | null
          paystack_dva_account_number?: string | null
          paystack_dva_bank_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      webhook_events: {
        Row: {
          created_at: string
          error: string | null
          event_id: string
          event_type: string | null
          id: string
          payload: Json | null
          processed_at: string | null
          provider: string
          reference: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          event_id: string
          event_type?: string | null
          id?: string
          payload?: Json | null
          processed_at?: string | null
          provider: string
          reference?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          error?: string | null
          event_id?: string
          event_type?: string | null
          id?: string
          payload?: Json | null
          processed_at?: string | null
          provider?: string
          reference?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      withdrawal_requests: {
        Row: {
          admin_notes: string | null
          advertiser_id: string
          amount_usd: number
          created_at: string
          destination: NonNullable<Json>
          id: string
          method: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          advertiser_id: string
          amount_usd: number
          created_at?: string
          destination?: NonNullable<Json>
          id?: string
          method: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          advertiser_id?: string
          amount_usd?: number
          created_at?: string
          destination?: NonNullable<Json>
          id?: string
          method?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_offline_order: { Args: { _order_id: string }; Returns: Json }
      add_roast_boost_post: {
        Args: { _order_id: string; _post_url: string }
        Returns: string
      }
      admin_credit_wallet: {
        Args: { _amount: number; _description: string; _wallet_id: string }
        Returns: Json
      }
      admin_edit_swift_order: {
        Args: { _actions: Json; _note: string; _order_id: string }
        Returns: Json
      }
      advertiser_can_use_package: {
        Args: { _package_id: string; _user: string }
        Returns: boolean
      }
      approve_letter_of_intent: {
        Args: { _loi_id: string; _pdf_path: string }
        Returns: Json
      }
      attach_affiliate_referral: { Args: { _code: string }; Returns: Json }
      auto_activate_pending_campaigns: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      charge_sale_commission: {
        Args: { _order_id: string; _sale_amount_usd: number }
        Returns: Json
      }
      complete_expired_package_orders: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      confirm_offline_order: {
        Args: { _notes: string; _order_id: string }
        Returns: Json
      }
      consume_rate_limit: {
        Args: { _key: string; _limit: number; _window_seconds: number }
        Returns: Json
      }
      credit_affiliate_campaign: {
        Args: {
          _advertiser: string
          _source_id: string
          _source_type: string
          _value: number
        }
        Returns: undefined
      }
      end_campaign_early: { Args: { _campaign_id: string }; Returns: Json }
      ensure_campaign_verification_case: {
        Args: {
          _campaign_id?: string
          _package_order_id?: string
          _source: string
          _switch_order_id?: string
        }
        Returns: Json
      }
      evaluate_affiliate_bonus_cycles: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      expire_stale_affiliates: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      expire_stale_offline_orders: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      expire_stale_pending_wallet_transactions: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      finalize_package_order: { Args: { _order_id: string }; Returns: number }
      fulfill_offline_order: { Args: { _order_id: string }; Returns: Json }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      karbali_normalize_subtype: {
        Args: { _subtype: string }
        Returns: Database["public"]["Enums"]["advertiser_subtype"]
      }
      karbali_subtype_to_group_slug: {
        Args: { _subtype: string }
        Returns: string
      }
      karbali_subtype_to_type: {
        Args: { _subtype: string }
        Returns: Database["public"]["Enums"]["advertiser_type"]
      }
      mark_loi_threshold_reached: { Args: { _loi_id: string }; Returns: Json }
      mark_roast_boost_post_sent: {
        Args: { _post_id: string }
        Returns: undefined
      }
      maybe_complete_campaign: {
        Args: { _campaign_id: string }
        Returns: undefined
      }
      maybe_complete_package_order: {
        Args: { _order_id: string }
        Returns: undefined
      }
      note_escrow_spend: {
        Args: { _advertiser_id: string; _amount: number }
        Returns: undefined
      }
      package_order_milestone_price: {
        Args: { _milestone_id: string; _order_id: string }
        Returns: number
      }
      process_payment_webhook: {
        Args: {
          _event_id: string
          _event_type: string
          _is_activation?: boolean
          _payload?: Json
          _provider: string
          _reference: string
        }
        Returns: Json
      }
      purchase_package_v2: {
        Args: {
          _duration_days: number
          _links: string[]
          _package_id: string
          _platform: string
          _selected_milestone_ids: string[]
          _units: number
        }
        Returns: Json
      }
      purchase_package_v2_with_offer: {
        Args: {
          _duration_days: number
          _links: string[]
          _offer: Json
          _package_id: string
          _platform: string
          _selected_milestone_ids: string[]
          _units: number
        }
        Returns: Json
      }
      purchase_package_with_wallet: {
        Args: { _links: string[]; _package_id: string; _units: number }
        Returns: Json
      }
      purchase_roast_boost: {
        Args: {
          _days: number
          _followers: number
          _offer: Json
          _page_url: string
          _platform: string
        }
        Returns: Json
      }
      purchase_swift_package: {
        Args: {
          _action_ids: string[]
          _custom: Json
          _duration_days: number
          _links: string[]
          _package_id: string
          _platform: string
          _units: number
        }
        Returns: Json
      }
      purchase_swift_package_with_offer: {
        Args: {
          _action_ids: string[]
          _custom: Json
          _duration_days: number
          _links: string[]
          _offer: Json
          _package_id: string
          _platform: string
          _units: number
        }
        Returns: Json
      }
      purchase_swift_trial: {
        Args: {
          _links: string[]
          _package_id: string
          _platform: string
          _variant: string
        }
        Returns: Json
      }
      purchase_swift_trial_with_offer: {
        Args: {
          _links: string[]
          _offer: Json
          _package_id: string
          _platform: string
          _variant: string
        }
        Returns: Json
      }
      purchase_switch_offer: {
        Args: { _offer_id: string; _target_link: string }
        Returns: Json
      }
      purchase_switch_offer_with_offer: {
        Args: { _offer: Json; _offer_id: string; _target_link: string }
        Returns: Json
      }
      qualify_affiliate_referral: {
        Args: { _advertiser: string; _source_id: string; _source_type: string }
        Returns: undefined
      }
      reconcile_daily: {
        Args: { _from?: string; _to?: string }
        Returns: {
          credits: number
          day: string
          debits: number
          net: number
          txn_count: number
        }[]
      }
      reconcile_escrow: {
        Args: Record<PropertyKey, never>
        Returns: {
          advertiser_email: string
          consumed: number
          drift: number
          entity_id: string
          escrowed: number
          kind: string
          name: string
          refunded: number
          remaining: number
          status: string
        }[]
      }
      reconcile_wallets: {
        Args: Record<PropertyKey, never>
        Returns: {
          advertiser_id: string
          balance: number
          credits: number
          debits: number
          drift: number
          email: string
          ledger_balance: number
          txn_count: number
          wallet_id: string
        }[]
      }
      record_package_delivery:
        | {
            Args: {
              _competitor_breakdown?: Json
              _delivery_date: string
              _milestone_id: string
              _notes: string
              _order_id: string
              _txn_rows: Json
              _users_delivered: number
            }
            Returns: Json
          }
        | {
            Args: {
              _competitor_breakdown?: Json
              _delivery_date: string
              _engagement_metrics?: Json
              _fresh_users?: number
              _milestone_id: string
              _notes: string
              _order_id: string
              _txn_rows: Json
              _users_delivered: number
            }
            Returns: Json
          }
      record_roast_boost_delivery: {
        Args: {
          _amount: number
          _comments: string
          _comments_count: number
          _complete: boolean
          _likes: number
          _new_followers: number
          _note: string
          _order_id: string
          _post_id: string
          _reposts: number
          _shares: number
        }
        Returns: Json
      }
      record_swift_delivery: {
        Args: {
          _action_key: string
          _delivery_date: string
          _notes: string
          _order_id: string
          _users_delivered: number
        }
        Returns: Json
      }
      record_switch_metrics: {
        Args: {
          _deposits_count: number
          _kyc_completed: number
          _notes: string
          _order_id: string
          _profiles_created: number
          _signups: number
          _txn_rows: Json
          _users_switched: number
        }
        Returns: Json
      }
      refund_campaign_escrow: {
        Args: { _campaign_id: string }
        Returns: number
      }
      register_affiliate: {
        Args: { _full_name: string; _phone: string }
        Returns: Json
      }
      reject_letter_of_intent: {
        Args: { _loi_id: string; _notes: string }
        Returns: Json
      }
      request_affiliate_withdrawal: {
        Args: { _amount: number; _destination: Json; _method: string }
        Returns: Json
      }
      request_withdrawal: {
        Args: { _amount: number; _destination: Json; _method: string }
        Returns: Json
      }
      respond_swift_order_edit: {
        Args: { _accept: boolean; _order_id: string }
        Returns: Json
      }
      review_affiliate_withdrawal: {
        Args: { _approve: boolean; _withdrawal_id: string }
        Returns: Json
      }
      review_offline_offer: {
        Args: { _approve: boolean; _notes: string; _offer_id: string }
        Returns: Json
      }
      review_package_order: {
        Args: { _approve: boolean; _notes: string; _order_id: string }
        Returns: Json
      }
      review_roast_boost: {
        Args: { _approve: boolean; _notes: string; _order_id: string }
        Returns: Json
      }
      review_withdrawal_request: {
        Args: { _approve: boolean; _notes?: string; _request_id: string }
        Returns: Json
      }
      run_financial_selftest: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      set_order_offer: {
        Args: {
          _kind: string
          _order_id: string
          _path: string
          _text: string
          _type: string
          _url: string
        }
        Returns: Json
      }
      set_package_order_promo: {
        Args: { _order_id: string; _path: string; _type: string; _url: string }
        Returns: Json
      }
      submit_letter_of_intent: {
        Args: {
          _business_email: string
          _campaign_goal: string
          _company_name: string
          _contact_person: string
          _country: string
          _custom_duration_text: string
          _custom_goal_text: string
          _customer_goal: number
          _duration_days: number
          _job_title: string
          _notes: string
          _phone: string
          _products: string[]
          _signature_path: string
          _website: string
        }
        Returns: Json
      }
      submit_offline_offer: { Args: { _offer_id: string }; Returns: Json }
      swift_actions_daily_rate: { Args: { _actions: Json }; Returns: number }
      swift_package_used: {
        Args: { _package_id: string; _user: string }
        Returns: boolean
      }
      swift_unit_price: {
        Args: { _package_id: string; _units: number }
        Returns: number
      }
      topup_campaign_escrow: {
        Args: { _amount: number; _campaign_id: string }
        Returns: Json
      }
      update_loi_progress: {
        Args: { _current: number; _loi_id: string }
        Returns: Json
      }
      update_switch_order_delivery: {
        Args: {
          _notes: string
          _order_id: string
          _status: string
          _users_delivered: number
        }
        Returns: Json
      }
      wallet_txn_direction: { Args: { _type: string }; Returns: number }
    }
    Enums: {
      advertiser_subtype:
        | "musician"
        | "youtuber"
        | "app"
        | "website"
        | "ecommerce"
        | "service"
        | "real_estate"
        | "oil_gas"
        | "distributor"
        | "social_media_creator"
        | "online_vendor"
        | "realtor"
        | "fintech"
        | "food_beverage"
        | "household_items"
        | "telecom"
      advertiser_type: "engagement" | "performance" | "commerce" | "offline"
      app_role: "admin" | "user" | "super_admin"
      campaign_status:
        | "pending"
        | "active"
        | "rejected"
        | "completed"
        | "paused"
        | "ended"
      event_type: "download" | "signup" | "purchase"
      loi_status:
        | "pending_admin_approval"
        | "approved"
        | "rejected"
        | "threshold_reached"
        | "campaign_launched"
      moq_unit: "liter" | "kg" | "piece"
      offline_order_status:
        | "pending_acceptance"
        | "accepted"
        | "fulfilled_by_advertiser"
        | "confirmed_by_admin"
        | "expired"
        | "rejected"
      source_type: "web" | "android" | "ios"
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
      advertiser_subtype: [
        "musician",
        "youtuber",
        "app",
        "website",
        "ecommerce",
        "service",
        "real_estate",
        "oil_gas",
        "distributor",
        "social_media_creator",
        "online_vendor",
        "realtor",
        "fintech",
        "food_beverage",
        "household_items",
        "telecom",
      ],
      advertiser_type: ["engagement", "performance", "commerce", "offline"],
      app_role: ["admin", "user", "super_admin"],
      campaign_status: [
        "pending",
        "active",
        "rejected",
        "completed",
        "paused",
        "ended",
      ],
      event_type: ["download", "signup", "purchase"],
      loi_status: [
        "pending_admin_approval",
        "approved",
        "rejected",
        "threshold_reached",
        "campaign_launched",
      ],
      moq_unit: ["liter", "kg", "piece"],
      offline_order_status: [
        "pending_acceptance",
        "accepted",
        "fulfilled_by_advertiser",
        "confirmed_by_admin",
        "expired",
        "rejected",
      ],
      source_type: ["web", "android", "ios"],
    },
  },
} as const
