
import { createClient } from '@supabase/supabase-js';

// Keys from config.js
const SUPABASE_URL = 'https://qzvbscqakqroqbkpmgad.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF6dmJzY3Fha3Fyb3Fia3BtZ2FkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzNzY2MzEsImV4cCI6MjA4MDk1MjYzMX0.ZwhEP9pbi4_iQEZAI9nKJhTBfVi2zG8-tDD2oEjC63I';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
