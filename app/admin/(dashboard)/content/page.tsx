'use client';

import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/src/lib/supabase';
import { PageSection } from '@/src/types/database';

export default function ContentPage() {
    const [sections, setSections] = useState<PageSection[]>([]);
    const [loading, setLoading] = useState(true);
    const [activePage, setActivePage] = useState('home');
    const [editingSection, setEditingSection] = useState<PageSection | null>(null);


    const fetchSections = useCallback(async () => {
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('page_sections')
                .select('*')
                .eq('page', activePage)
                .order('display_order');

            if (error) throw error;
            setSections(data || []);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    }, [activePage]);

    useEffect(() => {
        fetchSections();
    }, [fetchSections]);

    const handleSave = async (section: PageSection) => {
        try {
            const { error } = await supabase
                .from('page_sections')
                .update({
                    content_ar: section.content_ar,
                    content_en: section.content_en,
                    is_active: section.is_active,
                })
                .eq('id', section.id);

            if (error) throw error;
            alert('تم الحفظ بنجاح');
            setEditingSection(null);
            fetchSections();
        } catch (error: any) {
            alert(error.message || 'خطأ في الحفظ');
        }
    };

    const handleSeed = async () => {
        if (!confirm(`هل تريد إضافة المحتوى الافتراضي لصفحة ${pages.find(p => p.key === activePage)?.label}؟`)) return;
        
        setLoading(true);
        try {
            const res = await fetch('/api/admin/seed-content', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ page: activePage })
            });
            
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            
            alert('تم إضافة المحتوى بنجاح');
            fetchSections();
        } catch (error: any) {
            alert(error.message || 'فشل إضافة المحتوى');
        } finally {
            setLoading(false);
        }
    };

    const pages = [
        { key: 'home', label: 'الصفحة الرئيسية' },
        { key: 'footer', label: 'التذييل' },
        { key: 'about', label: 'عن أُسرة' },
        { key: 'contact', label: 'اتصل بنا' },
    ];

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">إدارة محتوى الصفحات</h3>
            </div>

            {/* Page Tabs */}
            <ul className="nav nav-tabs mb-4">
                {pages.map((page) => (
                    <li key={page.key} className="nav-item">
                        <button
                            className={`nav-link ${activePage === page.key ? 'active' : ''}`}
                            onClick={() => setActivePage(page.key)}
                        >
                            {page.label}
                        </button>
                    </li>
                ))}
            </ul>

            {/* Sections List */}
            <div className="card shadow-sm border-0">
                <div className="card-body">
                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border"></div>
                        </div>
                    ) : sections.length === 0 ? (
                        <div className="text-center py-5 text-muted">
                            <i className="fas fa-file-alt fa-3x mb-3 d-block opacity-25"></i>
                            <p>لا يوجد محتوى لهذه الصفحة</p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="table-light">
                                    <tr>
                                        <th style={{ width: '250px' }}>المفتاح</th>
                                        <th>المحتوى العربي</th>
                                        <th style={{ width: '100px' }} className="text-center">نشط</th>
                                        <th style={{ width: '100px' }} className="text-end">إجراءات</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sections.map((section) => (
                                        <tr key={section.id}>
                                            <td>
                                                <code className="small">{section.section_key}</code>
                                            </td>
                                            <td>
                                                <div className="text-truncate" style={{ maxWidth: '400px' }}>
                                                    {section.content_ar}
                                                </div>
                                            </td>
                                            <td className="text-center">
                                                {section.is_active ? (
                                                    <span className="badge bg-success">نشط</span>
                                                ) : (
                                                    <span className="badge bg-secondary">معطل</span>
                                                )}
                                            </td>
                                            <td className="text-end">
                                                <button
                                                    className="btn btn-sm btn-outline-primary"
                                                    onClick={() => setEditingSection(section)}
                                                >
                                                    <i className="fas fa-edit"></i> تعديل
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Edit Modal */}
            {editingSection && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">تعديل: {editingSection.section_key}</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setEditingSection(null)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">المحتوى العربي</label>
                                    <textarea
                                        className="form-control"
                                        rows={5}
                                        value={editingSection.content_ar || ''}
                                        onChange={(e) =>
                                            setEditingSection({
                                                ...editingSection,
                                                content_ar: e.target.value,
                                            })
                                        }
                                        style={{ direction: 'rtl' }}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">المحتوى الإنجليزي (اختياري)</label>
                                    <textarea
                                        className="form-control"
                                        rows={5}
                                        value={editingSection.content_en || ''}
                                        onChange={(e) =>
                                            setEditingSection({
                                                ...editingSection,
                                                content_en: e.target.value,
                                            })
                                        }
                                        style={{ direction: 'ltr' }}
                                    />
                                </div>
                                <div className="form-check">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="active"
                                        checked={editingSection.is_active}
                                        onChange={(e) =>
                                            setEditingSection({
                                                ...editingSection,
                                                is_active: e.target.checked,
                                            })
                                        }
                                    />
                                    <label className="form-check-label" htmlFor="active">
                                        نشط
                                    </label>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setEditingSection(null)}
                                >
                                    إلغاء
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => handleSave(editingSection)}
                                >
                                    حفظ التغييرات
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
