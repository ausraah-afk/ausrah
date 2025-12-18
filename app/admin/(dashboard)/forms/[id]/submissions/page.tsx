import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function getFormAndSubmissions(id: string) {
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

    // Fetch form to get field structure
    const { data: form, error: formError } = await supabase
        .from('forms')
        .select('*')
        .eq('id', id)
        .single();

    if (formError || !form) return null;

    // Fetch submissions
    const { data: submissions, error: subError } = await supabase
        .from('form_submissions')
        .select('*')
        .eq('form_id', id)
        .order('submitted_at', { ascending: false });

    return {
        form,
        submissions: submissions || []
    };
}

export default async function FormSubmissionsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const data = await getFormAndSubmissions(id);

    if (!data) {
        return notFound();
    }

    const { form, submissions } = data;
    const fields = form.fields as any[]; // Type this properly if possible

    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1">ردود: {form.title}</h2>
                    <p className="text-muted">إجمالي الردود: {submissions.length}</p>
                </div>
                <div>
                    <Link href="/admin/forms" className="btn btn-outline-secondary">
                        <i className="fas fa-arrow-right me-2"></i>
                        العودة للنماذج
                    </Link>
                </div>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover table-striped mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th style={{ width: '50px' }}>#</th>
                                    {fields.map((field: any) => (
                                        <th key={field.id}>{field.label}</th>
                                    ))}
                                    <th style={{ width: '150px' }}>تاريخ الإرسال</th>
                                </tr>
                            </thead>
                            <tbody>
                                {submissions.length === 0 ? (
                                    <tr>
                                        <td colSpan={fields.length + 2} className="text-center py-5 text-muted">
                                            <i className="fas fa-inbox fa-3x mb-3 d-block opacity-25"></i>
                                            لا توجد ردود حتى الآن
                                        </td>
                                    </tr>
                                ) : (
                                    submissions.map((submission, index) => (
                                        <tr key={submission.id}>
                                            <td>{submissions.length - index}</td>
                                            {fields.map((field: any) => {
                                                const value = submission.data[field.id];
                                                return (
                                                    <td key={field.id}>
                                                        {typeof value === 'object' ? JSON.stringify(value) : String(value || '-')}
                                                    </td>
                                                );
                                            })}
                                            <td>
                                                {new Date(submission.submitted_at).toLocaleString('ar-EG')}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
