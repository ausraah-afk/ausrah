'use client';

import FormBuilder from '@/src/components/admin/forms/FormBuilder';
import Link from 'next/link';

export default function NewFormPage() {
    return (
        <div className="container-fluid px-0">
            <div className="d-flex align-items-center mb-4">
                <Link href="/admin/forms" className="btn btn-outline-secondary me-3">
                    <i className="fas fa-arrow-right"></i>
                </Link>
                <h4 className="mb-0 fw-bold">إنشاء نموذج جديد</h4>
            </div>

            <FormBuilder />
        </div>
    );
}
