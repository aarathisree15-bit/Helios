import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || 'https://xhjyiqumiutkoffguaha.supabase.co';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_MwGdX7sK9XVl4nEM36tL9w_xA-Q53t-';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
