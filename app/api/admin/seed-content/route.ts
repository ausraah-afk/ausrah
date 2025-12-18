import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { SEED_CONTENT } from '@/src/data/seedContent';

export async function POST(request: Request) {
    const cookieStore = await cookies();

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            get(name: string) {
              return cookieStore.get(name)?.value
            },
            set(name: string, value: string, options: CookieOptions) {
              cookieStore.set({ name, value, ...options })
            },
            remove(name: string, options: CookieOptions) {
              cookieStore.set({ name, value: '', ...options })
            },
          },
        }
    );
    
    // Check Auth
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { page } = body;

        if (!page || !SEED_CONTENT[page]) {
            return NextResponse.json({ error: 'Invalid page or no seed data available' }, { status: 400 });
        }

        const sectionsToInsert = SEED_CONTENT[page].map(item => ({
            page,
            ...item,
            is_active: true
        }));

        const { error } = await supabase
            .from('page_sections')
            .upsert(sectionsToInsert, { onConflict: 'page, section_key' });

        if (error) throw error;

        return NextResponse.json({ success: true, count: sectionsToInsert.length });
    } catch (error: any) {
        console.error('Seed error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
