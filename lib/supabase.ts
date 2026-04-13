import { createClient, SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

type GojoClient = SupabaseClient<Database>;

function createGojoClient(): GojoClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing Supabase environment variables. " +
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local"
    );
  }

  return createClient<Database>(supabaseUrl, supabaseAnonKey);
}

// Lazy singleton — instantiated at request time, not at build/import time
let _client: GojoClient | null = null;

export function getSupabase(): GojoClient {
  if (!_client) _client = createGojoClient();
  return _client;
}

// Legacy named export kept for backward compatibility
export const supabaseClient = { getClient: getSupabase };
