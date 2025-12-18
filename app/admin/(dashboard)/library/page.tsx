'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import { supabase } from '@/src/lib/supabase';
import { LibraryItem, ContentType, ContentStatus } from '@/src/types/database';

export default function LibraryPage() {
    const [items, setItems] = useState<LibraryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<{
        type?: ContentType;
        status?: ContentStatus;
        search?: string;
    }>({});

    const fetchLibraryItems = useCallback(async () => {
        setLoading(true);
        try {
            let query = supabase
                .from('library_items')
                .select('*')
                .order('created_at', { ascending: false });

            if (filter.type) {
                query = query.eq('type', filter.type);
            }
            if (filter.status) {
                query = query.eq('status', filter.status);
            }
            if (filter.search) {
                query = query.ilike('title', `%${filter.search}%`);
            }

            const { data, error } = await query;

            if (error) throw error;
            setItems(data || []);
        } catch (error) {
            console.error('Error fetching library items:', error);
            alert('خطأ في تحميل المكتبة');
        } finally {
            setLoading(false);
        }
    }, [filter]);

    useEffect(() => {
        fetchLibraryItems();
    }, [fetchLibraryItems]);

    const deleteItem = async (id: string) => {
        if (!confirm('هل أنت متأكد من حذف هذا العنصر؟')) return;

        try {
            const { error } = await supabase
                .from('library_items')
                .delete()
                .eq('id', id);

            if (error) throw error;

            setItems(items.filter(item => item.id !== id));
            alert('تم الحذف بنجاح');
        } catch (error) {
            console.error('Error deleting item:', error);
            alert('خطأ في الحذف');
        }
    };

    const getTypeIcon = (type: ContentType) => {
        const icons: Record<ContentType, string> = {
            video: 'fa-video',
            podcast: 'fa-podcast',
            article: 'fa-file-alt',
            workshop: 'fa-chalkboard-teacher',
            event: 'fa-calendar-alt',
        };
        return icons[type];
    };

    const getTypeName = (type: ContentType) => {
        const names: Record<ContentType, string> = {
            video: 'فيديو',
            podcast: 'بودكاست',
            article: 'مقال',
            workshop: 'ورشة عمل',
            event: 'حدث',
        };
        return names[type];
    };

    const getStatusBadge = (status: ContentStatus) => {
        const badges: Record<ContentStatus, { class: string; text: string }> = {
            draft: { class: 'bg-secondary', text: 'مسودة' },
            published: { class: 'bg-success', text: 'منشور' },
            archived: { class: 'bg-warning', text: 'مؤرشف' },
        };
        return badges[status];
    };

    return (
        <div className="library-admin">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="mb-0">إدارة المكتبة</h3>
                <div className="dropdown">
                    <button className="btn btn-primary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                        <i className="fas fa-plus me-2"></i>
                        إضافة جديد
                    </button>
                    <ul className="dropdown-menu">
                        <li><Link className="dropdown-item" href="/admin/library/new?type=video">
                            <i className="fas fa-video me-2"></i>فيديو
                        </Link></li>
                        <li><Link className="dropdown-item" href="/admin/library/new?type=podcast">
                            <i className="fas fa-podcast me-2"></i>بودكاست
                        </Link></li>
                        <li><Link className="dropdown-item" href="/admin/library/new?type=article">
                            <i className="fas fa-file-alt me-2"></i>مقال
                        </Link></li>
                        <li><Link className="dropdown-item" href="/admin/library/new?type=workshop">
                            <i className="fas fa-chalkboard-teacher me-2"></i>ورشة عمل
                        </Link></li>
                        <li><Link className="dropdown-item" href="/admin/library/new?type=event">
                            <i className="fas fa-calendar-alt me-2"></i>حدث
                        </Link></li>
                    </ul>
                </div>
            </div>

            {/* Filters */}
            <div className="card shadow-sm border-0 mb-4">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-4">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="بحث..."
                                value={filter.search || ''}
                                onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                            />
                        </div>
                        <div className="col-md-3">
                            <select
                                className="form-select"
                                value={filter.type || ''}
                                onChange={(e) => setFilter({ ...filter, type: e.target.value as ContentType || undefined })}
                            >
                                <option value="">كل الأنواع</option>
                                <option value="video">فيديو</option>
                                <option value="podcast">بودكاست</option>
                                <option value="article">مقال</option>
                                <option value="workshop">ورشة عمل</option>
                                <option value="event">حدث</option>
                            </select>
                        </div>
                        <div className="col-md-3">
                            <select
                                className="form-select"
                                value={filter.status || ''}
                                onChange={(e) => setFilter({ ...filter, status: e.target.value as ContentStatus || undefined })}
                            >
                                <option value="">كل الحالات</option>
                                <option value="draft">مسودة</option>
                                <option value="published">منشور</option>
                                <option value="archived">مؤرشف</option>
                            </select>
                        </div>
                        <div className="col-md-2">
                            <button
                                className="btn btn-outline-secondary w-100"
                                onClick={() => setFilter({})}
                            >
                                إعادة تعيين
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Items List */}
            <div className="card shadow-sm border-0">
                <div className="card-body">
                    {loading ? (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">جاري التحميل...</span>
                            </div>
                        </div>
                    ) : items.length === 0 ? (
                        <div className="text-center py-5 text-muted">
                            <i className="fas fa-inbox fa-3x mb-3 d-block opacity-25"></i>
                            <p>لا توجد عناصر في المكتبة</p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="table-light">
                                    <tr>
                                        <th style={{ width: '60px' }}></th>
                                        <th>العنوان</th>
                                        <th style={{ width: '120px' }}>النوع</th>
                                        <th style={{ width: '120px' }}>الحالة</th>
                                        <th style={{ width: '100px' }} className="text-center">المشاهدات</th>
                                        <th style={{ width: '100px' }} className="text-center">مميز</th>
                                        <th style={{ width: '180px' }} className="text-end">الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map((item) => (
                                        <tr key={item.id}>
                                            <td>
                                                {item.thumbnail_url ? (
                                                    <div style={{ position: 'relative', width: '50px', height: '50px' }}>
                                                        <NextImage
                                                            src={item.thumbnail_url}
                                                            alt={item.title}
                                                            fill
                                                            className="rounded"
                                                            style={{ objectFit: 'cover' }}
                                                        />
                                                    </div>
                                                ) : (
                                                    <div
                                                        className="bg-light rounded d-flex align-items-center justify-content-center"
                                                        style={{ width: '50px', height: '50px' }}
                                                    >
                                                        <i className={`fas ${getTypeIcon(item.type)} text-muted`}></i>
                                                    </div>
                                                )}
                                            </td>
                                            <td>
                                                <div className="fw-medium">{item.title}</div>
                                                {item.description && (
                                                    <div className="small text-muted text-truncate" style={{ maxWidth: '300px' }}>
                                                        {item.description}
                                                    </div>
                                                )}
                                            </td>
                                            <td>
                                                <i className={`fas ${getTypeIcon(item.type)} me-2 text-muted`}></i>
                                                {getTypeName(item.type)}
                                            </td>
                                            <td>
                                                <span className={`badge ${getStatusBadge(item.status).class}`}>
                                                    {getStatusBadge(item.status).text}
                                                </span>
                                            </td>
                                            <td className="text-center">
                                                <i className="fas fa-eye text-muted me-1"></i>
                                                {item.view_count}
                                            </td>
                                            <td className="text-center">
                                                {item.featured && (
                                                    <i className="fas fa-star text-warning"></i>
                                                )}
                                            </td>
                                            <td className="text-end">
                                                <div className="btn-group btn-group-sm">
                                                    <Link
                                                        href={`/admin/library/${item.id}`}
                                                        className="btn btn-outline-primary"
                                                    >
                                                        <i className="fas fa-edit"></i>
                                                    </Link>
                                                    <button
                                                        className="btn btn-outline-danger"
                                                        onClick={() => deleteItem(item.id)}
                                                    >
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
