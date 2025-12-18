import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import PublicFormClient from './PublicFormClient';

// Ensure this page is dynamic so it fetches fresh data
export const dynamic = 'force-dynamic';

async function getForm(slug: string) {
    const cookieStore = await cookies();

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                get(name: string) { return cookieStore.get(name)?.value },
            },
        }
    );


    const decodedSlug = decodeURIComponent(slug);
    console.log('Fetching form with slug:', decodedSlug);

    // Explicitly select columns to ensure we are not blocked by RLS on some hidden col
    const { data: form, error } = await supabase
        .from('forms')
        .select('id, title, description, fields, submit_button_text, success_message, is_template, status, slug')
        .eq('slug', decodedSlug)
        .eq('status', 'active')
        .single();

    if (error) {
        console.error('Error fetching form:', error);
    }

    if (!form) {
        console.warn('Form not found or validation failed for slug:', slug);
    } else {
        console.log('Form found:', form.title);
    }

    return form;
}


export default async function PublicFormPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const form = await getForm(slug);

    if (!form) {
        return notFound();
    }

    return (
        <div className="min-vh-100 bg-light py-5">
            {/* Using Bootstrap classes assuming global bootstrap is loaded, or fallback to simple styles */}
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-8 col-lg-6">
                        {/* Form Header */}
                        <div className="card shadow-sm border-0 border-top border-5 border-primary mb-4 rounded-3">
                            <div className="card-body p-4 text-center">
                                {/* Optional Logo */}
                                {/* <img src="/images/Logo.png" alt="Logo" height="50" className="mb-3" /> */}
                                <h1 className="h3 fw-bold mb-2">{form.title}</h1>
                                {form.description && <p className="text-muted mb-0 white-space-pre-line">{form.description}</p>}
                            </div>
                        </div>

                        {/* Form Client Component */}
                        <PublicFormClient form={form} />

                        <div className="text-center mt-4 text-muted small">
                            مدعوم بواسطة <Link href="/" className="text-decoration-none fw-bold">أُسرة</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
