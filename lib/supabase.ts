import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseAnonKey;

// Public client for browser / anon operations
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client for server-side API routes
export const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

