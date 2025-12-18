import { createBrowserClient } from '@supabase/ssr';

// Use environment variables for security
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error('Missing Supabase environment variables. Check .env.local file.');
}

export const supabase = createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY);
