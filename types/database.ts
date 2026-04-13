export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      reservations: {
        Row: {
          id: string;
          created_at: string;
          name: string;
          email: string;
          phone: string;
          date: string;
          time: string;
          guests: number;
          special_requests: string | null;
          status: "pending" | "confirmed" | "cancelled";
        };
        Insert: {
          id?: string;
          created_at?: string;
          name: string;
          email: string;
          phone: string;
          date: string;
          time: string;
          guests: number;
          special_requests?: string | null;
          status?: "pending" | "confirmed" | "cancelled";
        };
        Update: {
          id?: string;
          created_at?: string;
          name?: string;
          email?: string;
          phone?: string;
          date?: string;
          time?: string;
          guests?: number;
          special_requests?: string | null;
          status?: "pending" | "confirmed" | "cancelled";
        };
        Relationships: [];
      };
      contact_messages: {
        Row: {
          id: string;
          created_at: string;
          name: string;
          email: string;
          subject: string;
          message: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          name: string;
          email: string;
          subject: string;
          message: string;
        };
        Update: {
          id?: string;
          created_at?: string;
          name?: string;
          email?: string;
          subject?: string;
          message?: string;
        };
        Relationships: [];
      };
      jobs: {
        Row: {
          id: string;
          created_at: string;
          title: string;
          description: string;
          requirements: string;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          created_at?: string;
          title: string;
          description: string;
          requirements: string;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          created_at?: string;
          title?: string;
          description?: string;
          requirements?: string;
          is_active?: boolean;
        };
        Relationships: [];
      };
      applications: {
        Row: {
          id: string;
          created_at: string;
          job_id: string | null;
          name: string;
          email: string;
          phone: string;
          motivation: string;
          cv_url: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          job_id?: string | null;
          name: string;
          email: string;
          phone: string;
          motivation: string;
          cv_url?: string | null;
        };
        Update: {
          id?: string;
          created_at?: string;
          job_id?: string | null;
          name?: string;
          email?: string;
          phone?: string;
          motivation?: string;
          cv_url?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "applications_job_id_fkey";
            columns: ["job_id"];
            referencedRelation: "jobs";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type Reservation = Database["public"]["Tables"]["reservations"]["Row"];
export type ReservationInsert =
  Database["public"]["Tables"]["reservations"]["Insert"];
export type ContactMessage =
  Database["public"]["Tables"]["contact_messages"]["Row"];
export type ContactMessageInsert =
  Database["public"]["Tables"]["contact_messages"]["Insert"];
