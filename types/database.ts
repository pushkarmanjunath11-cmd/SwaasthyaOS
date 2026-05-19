export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      bookings: {
        Row: {
          id: string;
          created_at: string;
          customer_name: string;
          customer_email: string;
          customer_phone: string;
          service: string;
          staff_name: string;
          booking_date: string;
          booking_time: string;
          status: "pending" | "confirmed" | "cancelled" | "completed";
          notes: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          customer_name: string;
          customer_email: string;
          customer_phone: string;
          service: string;
          staff_name: string;
          booking_date: string;
          booking_time: string;
          status?: "pending" | "confirmed" | "cancelled" | "completed";
          notes?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["bookings"]["Insert"]>;
      };
      customers: {
        Row: {
          id: string;
          created_at: string;
          name: string;
          email: string;
          phone: string;
          membership_type: "basic" | "premium" | "elite" | null;
          membership_expires: string | null;
          total_sessions: number;
          last_visit: string | null;
          avatar_url: string | null;
          health_notes: string | null;
        };
        Insert: Omit<Database["public"]["Tables"]["customers"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["customers"]["Insert"]>;
      };
      staff: {
        Row: {
          id: string;
          name: string;
          role: string;
          email: string;
          phone: string;
          specialization: string[];
          avatar_url: string | null;
          is_active: boolean;
        };
        Insert: Omit<Database["public"]["Tables"]["staff"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["staff"]["Insert"]>;
      };
    };
  };
}

export type Booking = Database["public"]["Tables"]["bookings"]["Row"];
export type BookingInsert = Database["public"]["Tables"]["bookings"]["Insert"];
export type Customer = Database["public"]["Tables"]["customers"]["Row"];
export type Staff = Database["public"]["Tables"]["staff"]["Row"];
