'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/src/lib/supabase';
import { Announcement } from '@/src/types/database';

export default function AnnouncementsPage() {
    const [items, setItems] = useState<Announcement[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnnouncements();
    }, []);

    const fetchAnnouncements = async () => {
        try {
            const { data, error } = await supabase
                .from('announcements')
                .select('*')
                .order('priority', { ascending: false });

            if (error) throw error;
            setItems(data || []);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleActive = async (id: string, currentStatus: boolean) => {
        try {
            const { error } = await supabase
                .from('announcements')
                .update({ is_active: !currentStatus })
                .eq('id', id);

            if (error) throw error;
            setItems(items.map(item => item.id === id ? { ...item, is_active: !currentStatus } : item));
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const deleteAnnouncement = async (id: string) => {
        if (!confirm('هل أنت متأكد؟')) return;
        try {
            const { error } = await supabase.from('announcements').delete().eq('id', id);
            if (error) throw error;
            setItems(items.filter(item => item.id !== id));
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">إدارة الإعلانات</h3>
                <Link href="/admin/announcements/new" className="btn btn-primary">
                    <i className="fas fa-plus me-2"></i>إضافة إعلان
                </Link>
            </div>

            <div className="card shadow-sm border-0">
                <div className="card-body">
                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border"></div>
                        </div>
                    ) : items.length === 0 ? (
                        <div className="text-center py-5 text-muted">
                            <i className="fas fa-bullhorn fa-3x mb-3 d-block opacity-25"></i>
                            <p>لا توجد إعلانات</p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="table-light">
                                    <tr>
                                        <th>العنوان</th>
                                        <th style={{ width: '120px' }}>النوع</th>
                                        <th style={{ width: '150px' }}>المواقع</th>
                                        <th style={{ width: '80px' }} className="text-center">الأولوية</th>
                                        <th style={{ width: '100px' }} className="text-center">نشط</th>
                                        <th style={{ width: '150px' }} className="text-end">الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((item) => (
                                        <tr key={item.id}>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div
                                                        className="me-2 rounded"
                                                        style={{
                                                            width: '40px',
                                                            height: '40px',
                                                            backgroundColor: item.background_color,
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            color: item.text_color
                                                        }}
                                                    >
                                                        {item.icon && <i className={item.icon}></i>}
                                                    </div>
                                                    <div>
                                                        <div className="fw-medium">{item.title}</div>
                                                        <div className="small text-muted text-truncate" style={{ maxWidth: '300px' }}>
                                                            {item.message}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className="badge bg-secondary">{item.type}</span>
                                            </td>
                                            <td>
                                                <div className="small">
                                                    {item.position.join(', ')}
                                                </div>
                                            </td>
                                            <td className="text-center">{item.priority}</td>
                                            <td className="text-center">
                                                <div className="form-check form-switch d-flex justify-content-center">
                                                    <input
                                                        type="checkbox"
                                                        className="form-check-input"
                                                        checked={item.is_active}
                                                        onChange={() => toggleActive(item.id, item.is_active)}
                                                    />
                                                </div>
                                            </td>
                                            <td className="text-end">
                                                <div className="btn-group btn-group-sm">
                                                    <Link href={`/admin/announcements/${item.id}`} className="btn btn-outline-primary">
                                                        <i className="fas fa-edit"></i>
                                                    </Link>
                                                    <button className="btn btn-outline-danger" onClick={() => deleteAnnouncement(item.id)}>
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
