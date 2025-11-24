import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

export let supabase: SupabaseClient | null = null;
export let isSupabaseConnected = false;

if (supabaseUrl && supabaseUrl !== 'YOUR_SUPABASE_URL' && supabaseAnonKey && supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY') {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
    isSupabaseConnected = true;
    console.info("%cSuccessfully connected to Supabase.", "color: #22c55e;");
  } catch (e) {
    console.error("Error initializing Supabase client:", e);
  }
} else {
  console.warn(
    "%cSupabase environment variables not set. Falling back to mock data mode. Please set SUPABASE_URL and SUPABASE_ANON_KEY for a full experience.",
    "color: #f97316; font-weight: bold;"
  );
}
