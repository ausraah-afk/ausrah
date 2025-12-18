'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/src/lib/supabase';
import { Booking, BookingStatus } from '@/src/types/database';

interface BookingWithExpert extends Booking {
    expert: { name: string } | null;
}

export default function BookingsPage() {
    const [bookings, setBookings] = useState<BookingWithExpert[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<{ status?: BookingStatus }>({});

    useEffect(() => {
        fetchBookings();
    }, [filter]);

    const fetchBookings = async () => {
        try {
            let query = supabase.from('bookings').select('*, expert:expert_id(name)').order('created_at', { ascending: false });
            if (filter.status) query = query.eq('status', filter.status);

            const { data, error } = await query;
            if (error) throw error;
            setBookings(data || []);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status: BookingStatus) => {
        const badges: Record<BookingStatus, { class: string; text: string }> = {
            pending: { class: 'bg-warning', text: 'قيد الانتظار' },
            confirmed: { class: 'bg-success', text: 'مؤكد' },
            cancelled: { class: 'bg-danger', text: 'ملغي' },
            completed: { class: 'bg-info', text: 'مكتمل' },
        };
        return badges[status];
    };

    return (
        <div>
            <div className="d-flex justify-content-between mb-4">
                <h3 className="mb-0">إدارة الحجوزات</h3>
            </div>

            <div className="card shadow-sm border-0 mb-4">
                <div className="card-body">
                    <div className="row g-2">
                        <div className="col-md-3">
                            <select className="form-select" value={filter.status || ''} onChange={(e) => setFilter({ status: e.target.value as BookingStatus || undefined })}>
                                <option value="">كل الحالات</option>
                                <option value="pending">قيد الانتظار</option>
                                <option value="confirmed">مؤكد</option>
                                <option value="cancelled">ملغي</option>
                                <option value="completed">مكتمل</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card shadow-sm border-0">
                <div className="card-body">
                    {loading ? (
                        <div className="text-center py-5"><div className="spinner-border"></div></div>
                    ) : bookings.length === 0 ? (
                        <div className="text-center py-5 text-muted">
                            <i className="fas fa-calendar-times fa-3x mb-3 d-block opacity-25"></i>
                            <p>لا توجد حجوزات</p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="table-light">
                                    <tr>
                                        <th>العميل</th>
                                        <th>الخبير</th>
                                        <th>التاريخ المفضل</th>
                                        <th>النوع</th>
                                        <th>الحالة</th>
                                        <th className="text-end">الإجراءات</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings.map((booking) => (
                                        <tr key={booking.id}>
                                            <td>
                                                <div className="fw-medium">{booking.client_name}</div>
                                                <div className="small text-muted">{booking.client_email}</div>
                                                <div className="small text-muted">{booking.client_phone}</div>
                                            </td>
                                            <td>{booking.expert?.name || '-'}</td>
                                            <td>
                                                {booking.preferred_date && new Date(booking.preferred_date).toLocaleDateString('ar-EG')}
                                                {booking.preferred_time && <div className="small text-muted">{booking.preferred_time}</div>}
                                            </td>
                                            <td>
                                                <span className="badge bg-secondary">{booking.session_type === 'online' ? 'أونلاين' : 'حضوري'}</span>
                                            </td>
                                            <td>
                                                <span className={`badge ${getStatusBadge(booking.status).class}`}>
                                                    {getStatusBadge(booking.status).text}
                                                </span>
                                            </td>
                                            <td className="text-end">
                                                <Link href={`/admin/bookings/${booking.id}`} className="btn btn-sm btn-outline-primary">
                                                    <i className="fas fa-eye"></i> عرض
                                                </Link>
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
