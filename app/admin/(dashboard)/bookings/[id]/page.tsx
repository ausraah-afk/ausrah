'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/src/lib/supabase';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function BookingDetailsPage() {
    const router = useRouter();
    const params = useParams();
    const bookingId = params?.id as string;
    
    const [booking, setBooking] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [adminNotes, setAdminNotes] = useState('');

    useEffect(() => {
        if (bookingId) {
            fetchBooking();
        }
    }, [bookingId]);

    const fetchBooking = async () => {
        try {
            console.log('Fetching booking:', bookingId);
            const { data, error } = await supabase
                .from('bookings')
                .select(`
                    *,
                    experts (
                        name,
                        title
                    )
                `)
                .eq('id', bookingId)
                .single();

            if (error) throw error;
            setBooking(data);
            setAdminNotes(data.admin_notes || '');
        } catch (error: any) {
            console.error('Error fetching booking:', error);
            // Show detailed error in UI for debugging
            alert(`حدث خطأ أثناء تحميل بيانات الحجز:\n${error.message || JSON.stringify(error)}`);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (newStatus: string) => {
        if (!confirm('هل أنت متأكد من تغيير حالة الحجز؟')) return;
        setUpdating(true);
        try {
            const { error } = await supabase
                .from('bookings')
                .update({ status: newStatus })
                .eq('id', bookingId);

            if (error) throw error;
            setBooking({ ...booking, status: newStatus });
            alert('تم تحديث الحالة بنجاح');
        } catch (error) {
            console.error('Error updating status:', error);
            alert('فشل تحديث الحالة');
        } finally {
            setUpdating(false);
        }
    };

    const saveNotes = async () => {
        setUpdating(true);
        try {
            const { error } = await supabase
                .from('bookings')
                .update({ admin_notes: adminNotes })
                .eq('id', bookingId);

            if (error) throw error;
            alert('تم حفظ الملاحظات بنجاح');
        } catch (error) {
            console.error('Error saving notes:', error);
            alert('فشل حفظ الملاحظات');
        } finally {
            setUpdating(false);
        }
    };

    if (loading) return <div className="text-center py-5"><div className="spinner-border"></div></div>;
    if (!booking) return <div className="text-center py-5">الحجز غير موجود</div>;

    const getStatusBadge = (status: string) => {
        const statuses: any = {
            'pending': { label: 'قيد الانتظار', class: 'bg-warning' },
            'confirmed': { label: 'تم التأكيد', class: 'bg-success' },
            'cancelled': { label: 'ملغي', class: 'bg-danger' },
            'completed': { label: 'مكتمل', class: 'bg-info' }
        };
        const s = statuses[status] || { label: status, class: 'bg-secondary' };
        return <span className={`badge ${s.class}`}>{s.label}</span>;
    };

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center gap-3">
                    <Link href="/admin/bookings" className="btn btn-outline-secondary rounded-circle" style={{ width: '40px', height: '40px' }}>
                        <i className="fas fa-arrow-right"></i>
                    </Link>
                    <div>
                        <h2 className="fw-bold mb-0">تفاصيل الحجز</h2>
                        <span className="text-muted small">#{booking.id.slice(0, 8)}</span>
                    </div>
                </div>
                <div className="d-flex gap-2">
                    <button 
                        className="btn btn-danger" 
                        onClick={() => updateStatus('cancelled')}
                        disabled={updating || booking.status === 'cancelled'}
                    >
                        إلغاء الحجز
                    </button>
                    <button 
                        className="btn btn-success" 
                        onClick={() => updateStatus('confirmed')}
                        disabled={updating || booking.status === 'confirmed'}
                    >
                        تأكيد الحجز
                    </button>
                    <button 
                        className="btn btn-info text-white" 
                        onClick={() => updateStatus('completed')}
                        disabled={updating || booking.status === 'completed'}
                    >
                        اكتمل
                    </button>
                </div>
            </div>

            <div className="row g-4">
                {/* Client Info */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-white border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0 text-primary">
                                <i className="fas fa-user me-2"></i>
                                بيانات العميل
                            </h5>
                        </div>
                        <div className="card-body px-4">
                            <div className="mb-3">
                                <label className="text-muted small">الاسم</label>
                                <div className="fw-bold fs-5">{booking.client_name}</div>
                            </div>
                            <div className="mb-3">
                                <label className="text-muted small">البريد الإلكتروني</label>
                                <div>
                                    <a href={`mailto:${booking.client_email}`} className="text-decoration-none">
                                        {booking.client_email}
                                    </a>
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="text-muted small">رقم الهاتف</label>
                                <div dir="ltr" className="text-end w-100 text-start-ar">
                                    <a href={`tel:${booking.client_phone}`} className="text-decoration-none fw-bold">
                                        {booking.client_phone}
                                    </a>
                                    <a 
                                        href={`https://wa.me/${booking.client_phone?.replace(/\D/g, '')}`} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="btn btn-success btn-sm ms-2 rounded-pill"
                                    >
                                        <i className="fab fa-whatsapp"></i> واتساب
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Session Info */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-white border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0 text-info">
                                <i className="fas fa-clock me-2"></i>
                                تفاصيل الجلسة
                            </h5>
                        </div>
                        <div className="card-body px-4">
                            <div className="row">
                                <div className="col-6 mb-3">
                                    <label className="text-muted small">الحالة</label>
                                    <div>{getStatusBadge(booking.status)}</div>
                                </div>
                                <div className="col-6 mb-3">
                                    <label className="text-muted small">التاريخ المفضل</label>
                                    <div className="fw-bold">{booking.preferred_date || 'غير محدد'}</div>
                                </div>
                                <div className="col-6 mb-3">
                                    <label className="text-muted small">النوع</label>
                                    <div className="fw-bold">{booking.session_type === 'online' ? 'أونلاين' : 'حضوري'}</div>
                                </div>
                                <div className="col-6 mb-3">
                                    <label className="text-muted small">الخبير المطلوب</label>
                                    <div className="fw-bold">{booking.experts?.name || 'غير محدد (أي خبير متاح)'}</div>
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="text-muted small">نبذة عن الموضوع / الرسالة</label>
                                <div className="p-3 bg-light rounded-3 text-break">
                                    {booking.client_message || 'لا توجد رسالة'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Admin Actions */}
                <div className="col-12">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-0 text-secondary">
                                <i className="fas fa-cog me-2"></i>
                                إجراءات وملاحظات الإدارة
                            </h5>
                        </div>
                        <div className="card-body px-4">
                            <div className="mb-3">
                                <label className="form-label fw-bold">ملاحظات داخلية</label>
                                <textarea 
                                    className="form-control" 
                                    rows={3}
                                    placeholder="أضف ملاحظات للإدارة فقط (لا تظهر للعميل)..."
                                    value={adminNotes}
                                    onChange={(e) => setAdminNotes(e.target.value)}
                                ></textarea>
                            </div>
                            <div className="d-flex justify-content-end">
                                <button 
                                    className="btn btn-primary" 
                                    onClick={saveNotes}
                                    disabled={updating}
                                >
                                    حفظ الملاحظات
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
