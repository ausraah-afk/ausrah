'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import FormBuilder from '@/src/components/admin/forms/FormBuilder';
import Link from 'next/link';
import { supabase } from '@/src/lib/supabase';

export default function EditFormPage() {
    const params = useParams();
    const [form, setForm] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            fetchForm(params.id as string);
        }
    }, [params.id]);

    const fetchForm = async (id: string) => {
        try {
            const { data, error } = await supabase
                .from('forms')
                .select('*')
                .eq('id', id)
                .single();

            if (error) throw error;
            setForm(data);
        } catch (error) {
            console.error('Error fetching form:', error);
            // alert('Error loading form');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="text-center py-5"><div className="spinner-border"></div></div>;
    }

    if (!form) {
        return <div className="alert alert-danger">لم يتم العثور على النموذج</div>;
    }

    return (
        <div className="container-fluid px-0">
            <div className="d-flex align-items-center mb-4 justify-content-between">
                <div className="d-flex align-items-center">
                    <Link href="/admin/forms" className="btn btn-outline-secondary me-3">
                        <i className="fas fa-arrow-right"></i>
                    </Link>
                    <div>
                        <h4 className="mb-0 fw-bold">تعديل النموذج</h4>
                        <span className="text-muted small">{form.title}</span>
                    </div>
                </div>

                <a href={`/forms/${form.slug}`} target="_blank" className="btn btn-outline-primary btn-sm">
                    <i className="fas fa-external-link-alt me-2"></i>
                    معاينة مباشر
                </a>
            </div>

            <FormBuilder initialData={form} />
        </div>
    );
}
