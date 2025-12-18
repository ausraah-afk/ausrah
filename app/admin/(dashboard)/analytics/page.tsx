'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/src/lib/supabase';
import Link from 'next/link';

export default function AnalyticsPage() {
    const [stats, setStats] = useState({
        bookings: 0,
        experts: 0,
        submissions: 0,
        views: 0
    });
    const [recentBookings, setRecentBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            // Parallel fetching for performance
            const [
                { count: bookingsCount },
                { count: expertsCount },
                { count: submissionsCount },
                { count: viewsCount },
                { data: recent }
            ] = await Promise.all([
                supabase.from('bookings').select('*', { count: 'exact', head: true }),
                supabase.from('experts').select('*', { count: 'exact', head: true }).eq('is_active', true),
                supabase.from('form_submissions').select('*', { count: 'exact', head: true }),
                supabase.from('page_views').select('*', { count: 'exact', head: true }), // Assuming page_views is populated
                supabase.from('bookings').select('*, experts(name)').order('created_at', { ascending: false }).limit(5)
            ]);

            setStats({
                bookings: bookingsCount || 0,
                experts: expertsCount || 0,
                submissions: submissionsCount || 0,
                views: viewsCount || 0
            });
            setRecentBookings(recent || []);
        } catch (error) {
            console.error('Error fetching analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center py-5"><div className="spinner-border"></div></div>;

    return (
        <div className="container-fluid py-4">
            <h2 className="mb-4 fw-bold">لوحة المعلومات والإحصائيات</h2>

            {/* Stats Cards */}
            <div className="row g-4 mb-5">
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100 bg-primary text-white">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="opacity-75">إجمالي الحجوزات</h6>
                                    <h2 className="fw-bold mb-0">{stats.bookings}</h2>
                                </div>
                                <i className="fas fa-calendar-check fa-2x opacity-50"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100 bg-success text-white">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="opacity-75">الخبراء متاحين</h6>
                                    <h2 className="fw-bold mb-0">{stats.experts}</h2>
                                </div>
                                <i className="fas fa-user-md fa-2x opacity-50"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100 bg-info text-white">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="opacity-75">نماذج مرسلة</h6>
                                    <h2 className="fw-bold mb-0">{stats.submissions}</h2>
                                </div>
                                <i className="fas fa-file-alt fa-2x opacity-50"></i>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card border-0 shadow-sm h-100 bg-secondary text-white">
                        <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h6 className="opacity-75">زيارات الموقع</h6>
                                    <h2 className="fw-bold mb-0">{stats.views}</h2>
                                </div>
                                <i className="fas fa-eye fa-2x opacity-50"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Bookings Table */}
            <div className="card border-0 shadow-sm">
                <div className="card-header bg-white border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0">أحدث الحجوزات</h5>
                    <Link href="/admin/bookings" className="btn btn-sm btn-outline-primary rounded-pill">
                        عرض الكل
                    </Link>
                </div>
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table align-middle">
                            <thead className="bg-light">
                                <tr>
                                    <th className="border-0">العميل</th>
                                    <th className="border-0">الخبير</th>
                                    <th className="border-0">التاريخ</th>
                                    <th className="border-0">الحالة</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentBookings.length > 0 ? (
                                    recentBookings.map((booking: any) => (
                                        <tr key={booking.id}>
                                            <td className="fw-bold">{booking.client_name}</td>
                                            <td>{booking.experts?.name || '-'}</td>
                                            <td>{new Date(booking.created_at).toLocaleDateString('ar-EG')}</td>
                                            <td>
                                                <span className={`badge ${booking.status === 'confirmed' ? 'bg-success' : booking.status === 'cancelled' ? 'bg-danger' : 'bg-warning'}`}>
                                                    {booking.status === 'confirmed' ? 'مؤكد' : booking.status === 'cancelled' ? 'ملغي' : 'قيد الانتظار'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={4} className="text-center py-4 text-muted">
                                            لا توجد حجوزات حديثة
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
