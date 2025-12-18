'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/src/lib/supabase';
import { useRouter } from 'next/navigation';

export default function FormsPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [forms, setForms] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<'all' | 'templates'>('all');

    useEffect(() => {
        fetchForms();
    }, [activeTab]);

    const fetchForms = async () => {
        setLoading(true);
        try {
            let query = supabase
                .from('forms')
                .select('*')
                .order('created_at', { ascending: false });

            // Since we added is_template column, we can filter now.
            // If the column doesn't exist yet (migration pending), this might throw.
            // But we assume migration is run.
            if (activeTab === 'templates') {
                query = query.eq('is_template', true);
            }

            const { data, error } = await query;

            if (error) throw error;
            setForms(data || []);
        } catch (error) {
            console.error('Error fetching forms:', error);
        } finally {
            setLoading(false);
        }
    };

    const duplicateForm = async (form: any) => {
        if (!confirm(`هل أنت متأكد من نسخ النموذج "${form.name}"؟`)) return;

        try {
            // Using the SQL function if exists, or manual logic
            // Let's try calling the RPC first (needs migration_v8 to be applied)
            const { data, error } = await supabase.rpc('duplicate_form', {
                original_form_id: form.id,
                new_name: `${form.name} (نسخة)`,
                is_template_copy: false
            });

            if (error) {
                // Fallback client-side duplication if RPC fails (e.g. function not found)
                console.warn('RPC failed, falling back to client-side duplication', error);

                const newForm = {
                    name: `${form.name} (نسخة)`,
                    title: `${form.title} (نسخة)`,
                    description: form.description,
                    fields: form.fields,
                    is_template: false,
                    status: 'active',
                    slug: `${form.slug}-${Date.now()}` // careless slug gen
                };

                const { error: insertError } = await supabase.from('forms').insert([newForm]);
                if (insertError) throw insertError;
            }

            fetchForms();
            alert('تم نسخ النموذج بنجاح');
        } catch (err: any) {
            console.error('Error duplicating form:', err);
            alert('فشل نسخ النموذج');
        }
    };

    const deleteForm = async (id: string) => {
        if (!confirm('هل أنت متأكد من حذف هذا النموذج؟ هذا الإجراء لا يمكن التراجع عنه.')) return;

        try {
            const { error } = await supabase.from('forms').delete().eq('id', id);
            if (error) throw error;
            setForms(forms.filter(f => f.id !== id));
        } catch (err) {
            console.error('Delete error:', err);
            alert('فشل الحذف');
        }
    };

    return (
        <div className="card shadow-sm border-0">
            <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                    <i className="fas fa-wpforms me-2 text-primary"></i>
                    النماذج
                </h5>
                <Link href="/admin/forms/new" className="btn btn-primary btn-sm">
                    <i className="fas fa-plus me-2"></i>
                    نموذج جديد
                </Link>
            </div>

            {/* Tabs */}
            <div className="border-bottom px-3 pt-3">
                <ul className="nav nav-tabs border-0">
                    <li className="nav-item">
                        <button
                            className={`nav-link border-0 ${activeTab === 'all' ? 'active border-bottom border-primary border-3 text-primaryfw-bold' : 'text-muted'}`}
                            onClick={() => setActiveTab('all')}
                        >
                            كل النماذج
                        </button>
                    </li>
                    <li className="nav-item">
                        <button
                            className={`nav-link border-0 ${activeTab === 'templates' ? 'active border-bottom border-primary border-3 text-primary fw-bold' : 'text-muted'}`}
                            onClick={() => setActiveTab('templates')}
                        >
                            <i className="fas fa-star me-2 text-warning"></i>
                            القوالب الجاهزة
                        </button>
                    </li>
                </ul>
            </div>

            <div className="card-body">
                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status"></div>
                    </div>
                ) : forms.length === 0 ? (
                    <div className="text-center py-5 text-muted">
                        <i className="fas fa-inbox fa-3x mb-3 opacity-25"></i>
                        <p>لا توجد نماذج حتى الآن</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead className="table-light">
                                <tr>
                                    <th>الاسم</th>
                                    <th>الحالة</th>
                                    {/* <th className="text-center">الردود</th> Removed per user request */}
                                    <th>تاريخ الإنشاء</th>
                                    <th>الإجراءات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {forms.map(form => (
                                    <tr key={form.id}>
                                        <td>
                                            <div className="d-flex align-items-center">
                                                <div className={`rounded-circle p-2 me-2 ${form.is_template ? 'bg-warning bg-opacity-10 text-warning' : 'bg-primary bg-opacity-10 text-primary'}`}>
                                                    <i className={`fas ${form.is_template ? 'fa-star' : 'fa-poll-h'}`}></i>
                                                </div>
                                                <div>
                                                    <div className="fw-bold">{form.title}</div>
                                                    <div className="small text-muted">{form.submission_count || 0} استجابة</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`badge ${form.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
                                                {form.status === 'active' ? 'نشط' : 'مسودة'}
                                            </span>
                                        </td>
                                        {/* Removed duplicate count column */}
                                        <td>{new Date(form.created_at).toLocaleDateString('ar-EG')}</td>
                                        <td>

                                            {activeTab === 'templates' ? (
                                                <div className="d-flex gap-2">
                                                    <button
                                                        className="btn btn-success btn-sm px-3"
                                                        onClick={() => duplicateForm(form)}
                                                        title="استخدام هذا القالب لإنشاء نموذج جديد"
                                                    >
                                                        <i className="fas fa-plus-circle me-1"></i>
                                                        استخدام القالب
                                                    </button>
                                                    <Link
                                                        href={`/admin/forms/${form.id}`}
                                                        className="btn btn-outline-secondary btn-sm"
                                                        title="تعديل القالب"
                                                    >
                                                        <i className="fas fa-edit"></i>
                                                    </Link>
                                                    <button
                                                        className="btn btn-outline-danger btn-sm"
                                                        onClick={() => deleteForm(form.id)}
                                                        title="حذف القالب"
                                                    >
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="d-flex gap-2">
                                                    <Link
                                                        href={`/admin/forms/${form.id}/submissions`}
                                                        className="btn btn-outline-dark btn-sm"
                                                        title="الردود"
                                                    >
                                                        <i className="fas fa-list-alt me-1"></i>
                                                        الردود
                                                    </Link>
                                                    <button
                                                        className="btn btn-outline-secondary btn-sm"
                                                        onClick={() => window.open(`/forms/${form.slug}`, '_blank')}
                                                        title="معاينة"
                                                    >
                                                        <i className="fas fa-eye me-1"></i>
                                                        معاينة
                                                    </button>
                                                    <Link
                                                        href={`/admin/forms/${form.id}`}
                                                        className="btn btn-outline-primary btn-sm"
                                                        title="تعديل"
                                                    >
                                                        <i className="fas fa-edit me-1"></i>
                                                        تعديل
                                                    </Link>
                                                    <button
                                                        className="btn btn-outline-info btn-sm"
                                                        onClick={() => duplicateForm(form)}
                                                        title="نسخ"
                                                    >
                                                        <i className="fas fa-copy me-1"></i>
                                                        نسخ
                                                    </button>
                                                    <button
                                                        className="btn btn-outline-danger btn-sm"
                                                        onClick={() => deleteForm(form.id)}
                                                        title="حذف"
                                                    >
                                                        <i className="fas fa-trash me-1"></i>
                                                        حذف
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
