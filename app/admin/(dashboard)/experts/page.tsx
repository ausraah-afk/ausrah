'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/src/lib/supabase';
import Link from 'next/link';
import Image from 'next/image';

interface Expert {
    id: string;
    name: string;
    title: string;
    image_url: string | null;
    years_of_experience: string | null;
    is_active: boolean;
    created_at: string;
}

export default function ExpertsManagementPage() {
    const [experts, setExperts] = useState<Expert[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchExperts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('experts')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data) {
            setExperts(data);
        }
        setLoading(false);
    };

    useEffect(() => {
        // Use a flag to avoid setting state on unmounted component
        let mounted = true;

        if (mounted) {
            fetchExperts();
        }

        return () => {
            mounted = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const toggleActiveStatus = async (id: string, currentStatus: boolean) => {
        const { error } = await supabase
            .from('experts')
            .update({ is_active: !currentStatus })
            .eq('id', id);

        if (!error) {
            fetchExperts();
        }
    };

    const deleteExpert = async (id: string) => {
        if (confirm('هل أنت متأكد من حذف هذا الخبير؟')) {
            const { error } = await supabase
                .from('experts')
                .delete()
                .eq('id', id);

            if (!error) {
                fetchExperts();
            }
        }
    };

    const filteredExperts = experts.filter(expert =>
        expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        expert.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return (
            <div className="container-fluid">
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">جاري التحميل...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid">
            <div className="row mb-4">
                <div className="col-md-6">
                    <h2 className="mb-1">إدارة الخبراء</h2>
                    <p className="text-muted">إدارة قائمة الخبراء والاستشاريين</p>
                </div>
                <div className="col-md-6 text-end">
                    <Link href="/admin/experts/new" className="btn btn-primary">
                        <i className="fas fa-plus me-2"></i>
                        إضافة خبير جديد
                    </Link>
                </div>
            </div>

            {/* Search & Stats */}
            <div className="row mb-4">
                <div className="col-md-6">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="بحث عن خبير..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <div className="d-flex gap-3 justify-content-end">
                        <div className="stats-badge">
                            <span className="text-muted">الإجمالي:</span>
                            <strong className="ms-1">{experts.length}</strong>
                        </div>
                        <div className="stats-badge">
                            <span className="text-muted">نشط:</span>
                            <strong className="ms-1 text-success">
                                {experts.filter(e => e.is_active).length}
                            </strong>
                        </div>
                        <div className="stats-badge">
                            <span className="text-muted">غير نشط:</span>
                            <strong className="ms-1 text-danger">
                                {experts.filter(e => !e.is_active).length}
                            </strong>
                        </div>
                    </div>
                </div>
            </div>

            {/* Experts Table */}
            <div className="card border-0 shadow-sm">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th style={{ width: '80px' }}>الصورة</th>
                                    <th>الاسم</th>
                                    <th>التخصص</th>
                                    <th>سنوات الخبرة</th>
                                    <th>الحالة</th>
                                    <th>تاريخ الإضافة</th>
                                    <th style={{ width: '200px' }}>الإجراءات</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredExperts.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="text-center py-5 text-muted">
                                            <i className="fas fa-inbox fs-1 d-block mb-3"></i>
                                            لا يوجد خبراء
                                        </td>
                                    </tr>
                                ) : (
                                    filteredExperts.map((expert) => (
                                        <tr key={expert.id}>
                                            <td>
                                                <div className="expert-avatar">
                                                    {expert.image_url ? (
                                                        <Image
                                                            src={expert.image_url}
                                                            alt={expert.name}
                                                            width={50}
                                                            height={50}
                                                            className="rounded-circle"
                                                            style={{ objectFit: 'cover' }}
                                                        />
                                                    ) : (
                                                        <div className="avatar-placeholder">
                                                            <i className="fas fa-user"></i>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td>
                                                <strong>{expert.name}</strong>
                                            </td>
                                            <td>{expert.title}</td>
                                            <td>
                                                {expert.years_of_experience ? (
                                                    `${expert.years_of_experience} سنوات`
                                                ) : (
                                                    <span className="text-muted">-</span>
                                                )}
                                            </td>
                                            <td>
                                                <span
                                                    className={`badge ${expert.is_active ? 'bg-success' : 'bg-secondary'
                                                        }`}
                                                >
                                                    {expert.is_active ? 'نشط' : 'غير نشط'}
                                                </span>
                                            </td>
                                            <td className="text-muted small">
                                                {new Date(expert.created_at).toLocaleDateString('ar-EG')}
                                            </td>
                                            <td>
                                                <div className="btn-group btn-group-sm" role="group">
                                                    <Link
                                                        href={`/admin/experts/${expert.id}`}
                                                        className="btn btn-outline-primary"
                                                        title="تعديل"
                                                    >
                                                        <i className="fas fa-edit"></i>
                                                    </Link>
                                                    <button
                                                        onClick={() => toggleActiveStatus(expert.id, expert.is_active)}
                                                        className={`btn ${expert.is_active
                                                            ? 'btn-outline-warning'
                                                            : 'btn-outline-success'
                                                            }`}
                                                        title={expert.is_active ? 'إلغاء التفعيل' : 'تفعيل'}
                                                    >
                                                        <i
                                                            className={`fas ${expert.is_active ? 'fa-eye-slash' : 'fa-eye'
                                                                }`}
                                                        ></i>
                                                    </button>
                                                    <button
                                                        onClick={() => deleteExpert(expert.id)}
                                                        className="btn btn-outline-danger"
                                                        title="حذف"
                                                    >
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .stats-badge {
          padding: 0.5rem 1rem;
          background: white;
          border-radius: 8px;
          border: 1px solid #dee2e6;
        }

        .expert-avatar {
          width: 50px;
          height: 50px;
        }

        .avatar-placeholder {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: #f0f0f0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #999;
        }

        :global(.table td) {
          vertical-align: middle;
          padding: 0.75rem;
        }

        :global(.btn-group-sm .btn) {
          padding: 0.25rem 0.5rem;
          font-size: 0.875rem;
        }
      `}</style>
        </div>
    );
}
