export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          display_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          display_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          display_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      problems: {
        Row: {
          id: string
          owner_id: string
          title: string
          slug: string
          problem: string
          context: string | null
          root_cause: string | null
          investigation: string | null
          solution: string
          visibility: 'PRIVATE' | 'PUBLIC'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          owner_id: string
          title: string
          slug: string
          problem: string
          context?: string | null
          root_cause?: string | null
          investigation?: string | null
          solution: string
          visibility?: 'PRIVATE' | 'PUBLIC'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          owner_id?: string
          title?: string
          slug?: string
          problem?: string
          context?: string | null
          root_cause?: string | null
          investigation?: string | null
          solution?: string
          visibility?: 'PRIVATE' | 'PUBLIC'
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      tags: {
        Row: {
          id: string
          name: string
          normalized_name: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          normalized_name: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          normalized_name?: string
          created_at?: string
        }
        Relationships: []
      }
      problem_tags: {
        Row: { problem_id: string; tag_id: string }
        Insert: { problem_id: string; tag_id: string }
        Update: { problem_id?: string; tag_id?: string }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: {
      save_problem_with_tags: {
        Args: {
          p_problem_id: string | null
          p_owner_id: string
          p_title: string
          p_problem: string
          p_context: string | null
          p_root_cause: string | null
          p_investigation: string | null
          p_solution: string
          p_visibility: 'PRIVATE' | 'PUBLIC'
          p_slug: string | null
          p_tags: string[]
        }
        Returns: Json
      }
    }
    Enums: { problem_visibility: 'PRIVATE' | 'PUBLIC' }
    CompositeTypes: Record<string, never>
  }
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
