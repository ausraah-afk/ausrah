'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/src/lib/supabase';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    Legend,
    AreaChart,
    Area
} from 'recharts';

// Interfaces
interface DashboardStats {
    totalBookings: number;
    pendingBookings: number;
    activeExperts: number;
    newSubmissions: number;
    revenue: number;
}

interface BookingTrend {
    name: string;
    bookings: number;
    dateVals: number;
}

interface DistributionItem {
    name: string;
    value: number;
    [key: string]: any;
}

interface TopExpert {
    name: string;
    count: number;
}

interface RecentActivityItem {
    id: string;
    client_name: string;
    session_type: string;
    created_at: string;
    status: string;
    experts: { name: string; image_url?: string } | null;
}

interface RechartsPayload {
    name: string;
    value: number | string;
    payload: any;
    color?: string;
}

// Custom Tooltip for Recharts
const CustomTooltip = ({ active, payload, label }: { active?: boolean, payload?: RechartsPayload[], label?: string }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 border-0 shadow-lg rounded-3 text-end" style={{ direction: 'rtl' }}>
                <p className="mb-1 fw-bold text-dark">{label}</p>
                <div className="d-flex align-items-center gap-2 justify-content-end">
                    <span className="fw-bold text-primary">{payload[0].value}</span>
                    <span className="text-muted text-sm">{payload[0].name}</span>
                </div>
            </div>
        );
    }
    return null;
};

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats>({
        totalBookings: 0,
        pendingBookings: 0,
        activeExperts: 0,
        newSubmissions: 0,
        revenue: 0
    });
    const [bookingTrends, setBookingTrends] = useState<BookingTrend[]>([]);
    const [statusDistribution, setStatusDistribution] = useState<DistributionItem[]>([]);
    const [sessionDistribution, setSessionDistribution] = useState<DistributionItem[]>([]);
    const [topExperts, setTopExperts] = useState<TopExpert[]>([]);
    const [recentActivity, setRecentActivity] = useState<RecentActivityItem[]>([]);
    const [loading, setLoading] = useState(true);

    const COLORS = ['#008695', '#0d5dbf', '#28a745', '#ffc107', '#dc3545'];
    const SESSION_COLORS = ['#6f42c1', '#20c997'];

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // 1. Fetch Stats Counts
            const [
                { count: totalBookings },
                { count: pendingBookings },
                { count: activeExperts },
                { count: newSubmissions }
            ] = await Promise.all([
                supabase.from('bookings').select('*', { count: 'exact', head: true }),
                supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
                supabase.from('experts').select('*', { count: 'exact', head: true }).eq('is_active', true),
                supabase.from('form_submissions').select('*', { count: 'exact', head: true }).eq('status', 'new')
            ]);

            setStats({
                totalBookings: totalBookings || 0,
                pendingBookings: pendingBookings || 0,
                activeExperts: activeExperts || 0,
                newSubmissions: newSubmissions || 0,
                revenue: (totalBookings || 0) * 250 // Mocking 250 EGP per session
            });

            // 2. Fetch Booking Trends (Last 7 Days)
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            
            const { data: recentBookings } = await supabase
                .from('bookings')
                .select('created_at, status, session_type, experts(name)')
                .gte('created_at', sevenDaysAgo.toISOString());
            
            // --- Booking Trends ---
            const trendsMap: Record<string, number> = {};
            for (let i = 0; i < 7; i++) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                trendsMap[d.toLocaleDateString('ar-EG')] = 0;
            }
            recentBookings?.forEach(b => {
                const dateKey = new Date(b.created_at).toLocaleDateString('ar-EG');
                 if (trendsMap[dateKey] !== undefined) trendsMap[dateKey]++;
            });
            const trendsData: BookingTrend[] = Object.entries(trendsMap)
                .map(([name, value]) => ({ 
                    name, 
                    bookings: value, 
                    dateVals: new Date(name.replace(/١|٢|٣|٤|٥|٦|٧|٨|٩|٠/g, d => '0123456789'['١٢٣٤٥٦٧٨٩٠'.indexOf(d)])).getTime() 
                }))
                .sort((a, b) => a.dateVals - b.dateVals);
            setBookingTrends(trendsData);

            // --- Top Experts Calculation ---
            const expertCounts: Record<string, number> = {};
            recentBookings?.forEach(b => {
                // @ts-ignore
                const expertName = b.experts?.name || 'غير محدد';
                expertCounts[expertName] = (expertCounts[expertName] || 0) + 1;
            });
            const topExpertsData: TopExpert[] = Object.entries(expertCounts)
                .map(([name, count]) => ({ name, count }))
                .sort((a, b) => b.count - a.count)
                .slice(0, 5);
            setTopExperts(topExpertsData);

            // --- Status Distribution ---
            const statusMap: Record<string, number> = {};
            const { data: allBookings } = await supabase.from('bookings').select('status, session_type');
            
            allBookings?.forEach(b => {
                statusMap[b.status] = (statusMap[b.status] || 0) + 1;
            });
            const distributionData: DistributionItem[] = Object.entries(statusMap).map(([name, value]) => {
                 const labels: Record<string, string> = { 'pending': 'قيد الانتظار', 'confirmed': 'مؤكد', 'cancelled': 'ملغي', 'completed': 'مكتمل' };
                 return { name: labels[name] || name, value };
            });
            setStatusDistribution(distributionData);

            // --- Session Type Distribution ---
            const sessionMap: Record<string, number> = {};
            allBookings?.forEach(b => {
                const type = b.session_type || 'unknown';
                sessionMap[type] = (sessionMap[type] || 0) + 1;
            });
            const sessionData: DistributionItem[] = [
                { name: 'أونلاين', value: sessionMap['online'] || 0 },
                { name: 'حضوري', value: sessionMap['in_person'] || 0 }
            ];
            setSessionDistribution(sessionData);

             // 4. Recent Activity
             const { data: latest } = await supabase
                .from('bookings')
                .select('*, experts(name)')
                .order('created_at', { ascending: false })
                .limit(5);

             // Cast to match RecentActivityItem loosely, focusing on structure availability
             setRecentActivity(latest as any || []);

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="d-flex justify-content-center py-5 align-items-center" style={{ minHeight: '60vh' }}><div className="spinner-border text-primary" style={{width: '3rem', height: '3rem'}}></div></div>;

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.5,
                ease: "easeOut"
            }
        })
    };

    return (
        <div className="container-fluid pb-5">
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="row mb-5"
            >
                <div className="col-12">
                     <div className="d-flex justify-content-between align-items-end">
                        <div>
                            <h2 className="mb-2 fw-bold text-dark">لوحة التحكم</h2>
                            <p className="text-muted mb-0">نظرة شاملة على أداء منصة أُسرة والعمليات الجارية</p>
                        </div>
                        <div className="d-flex gap-2">
                             <button className="btn btn-light shadow-sm border" onClick={fetchDashboardData}>
                                <i className="fas fa-sync-alt text-primary"></i>
                             </button>
                             <Link href="/admin/bookings" className="btn btn-primary shadow-sm px-4">
                                <i className="fas fa-plus me-2"></i>
                                إدارة الحجوزات
                             </Link>
                        </div>
                     </div>
                </div>
            </motion.div>

            {/* Quick Stats Cards */}
            <div className="row g-4 mb-5">
                {[
                    { label: 'إجمالي الحجوزات', value: stats.totalBookings, sub: '+12% عن الشهر الماضي', icon: 'fa-calendar-check', color: '#fff', bg: 'linear-gradient(135deg, #008695 0%, #005f6b 100%)' },
                    { label: 'الإيرادات المقدرة', value: `${stats.revenue.toLocaleString()} ج.م`, sub: 'متوسط 250 ج.م/جلسة', icon: 'fa-wallet', color: '#fff', bg: 'linear-gradient(135deg, #0d5dbf 0%, #084298 100%)' },
                    { label: 'طلبات جديدة', value: stats.pendingBookings, sub: 'تحتاج اتخاذ إجراء', icon: 'fa-bell', color: '#333', bg: 'linear-gradient(135deg, #ffc107 0%, #ffca2c 100%)' },
                    { label: 'خبراء نشطين', value: stats.activeExperts, sub: 'جاهزين لاستقبال طلبات', icon: 'fa-user-tie', color: '#fff', bg: 'linear-gradient(135deg, #28a745 0%, #198754 100%)' },
                ].map((stat, idx) => (
                    <motion.div key={idx} custom={idx} initial="hidden" animate="visible" variants={cardVariants} className="col-md-3">
                        <div className="card border-0 shadow-sm h-100 overflow-hidden text-white" style={{ background: stat.bg, color: stat.color }}>
                            <div className="card-body p-4 position-relative">
                                <div className="d-flex justify-content-between align-items-start position-relative z-1">
                                    <div>
                                        <h6 className="opacity-75 mb-1">{stat.label}</h6>
                                        <h2 className="fw-bold mb-2">{stat.value}</h2>
                                        <span className="badge bg-white bg-opacity-25 fw-normal small">{stat.sub}</span>
                                    </div>
                                    <div className="p-3 bg-white bg-opacity-20 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                                        <i className={`fas ${stat.icon} fs-5`}></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Charts Section 1: Visual Trends */}
            <div className="row g-4 mb-5">
                {/* Booking Trends Area Chart */}
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="col-lg-8">
                    <div className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden">
                        <div className="card-header bg-white border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                            <div>
                                <h5 className="fw-bold mb-1">نمو الحجوزات</h5>
                                <p className="text-muted small mb-0">أداء الحجوزات خلال الـ 7 أيام الماضية</p>
                            </div>
                            <div className="dropdown">
                                <button className="btn btn-light btn-sm rounded-pill px-3" type="button"><i className="fas fa-ellipsis-h"></i></button>
                            </div>
                        </div>
                        <div className="card-body px-2 pb-0" style={{ height: '350px' }}>
                             <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={bookingTrends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#008695" stopOpacity={0.8}/>
                                            <stop offset="95%" stopColor="#008695" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="name" stroke="#adb5bd" fontSize={12} tickLine={false} axisLine={false} dy={5} />
                                    <YAxis stroke="#adb5bd" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#008695', strokeWidth: 1, strokeDasharray: '4 4' }} />
                                    <Area 
                                        type="monotone" 
                                        dataKey="bookings" 
                                        name="عدد الحجوزات"
                                        stroke="#008695" 
                                        strokeWidth={3}
                                        fillOpacity={1} 
                                        fill="url(#colorBookings)" 
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </motion.div>

                {/* Session Distribution Pie Chart */}
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} className="col-lg-4">
                    <div className="card border-0 shadow-sm h-100 rounded-4">
                         <div className="card-header bg-white border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-1">نوع الجلسات</h5>
                            <p className="text-muted small mb-0">تفضيلات العملاء (أونلاين/حضوري)</p>
                        </div>
                        <div className="card-body position-relative" style={{ height: '350px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={sessionDistribution}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                        startAngle={90}
                                        endAngle={-270}
                                    >
                                        {sessionDistribution.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={SESSION_COLORS[index % SESSION_COLORS.length]} strokeWidth={0} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend 
                                        verticalAlign="bottom" 
                                        height={36}
                                        iconType="circle"
                                        formatter={(value, entry: any) => <span className="text-dark fw-bold ms-2 me-3">{value} ({entry.payload.value})</span>}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            {/* Center Text */}
                            <div className="position-absolute start-50 top-50 translate-middle text-center" style={{ pointerEvents: 'none', marginTop: '-20px' }}>
                                <div className="text-muted small">الإجمالي</div>
                                <div className="fw-bold fs-3">{stats.totalBookings}</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Charts Section 2: Performance */}
            <div className="row g-4 mb-5">
                 {/* Top Experts Bar Chart */}
                 <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="col-lg-6">
                    <div className="card border-0 shadow-sm h-100 rounded-4">
                        <div className="card-header bg-white border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-1">الخبراء الأكثر طلباً</h5>
                            <p className="text-muted small mb-0">أعلى الخبراء تحقيقاً للحجوزات مؤخراً</p>
                        </div>
                        <div className="card-body" style={{ height: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={topExperts} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                                    <Tooltip cursor={{ fill: '#f8f9fa' }} content={<CustomTooltip />} />
                                    <Bar dataKey="count" name="عدد الحجوزات" fill="#008695" radius={[0, 10, 10, 0]} barSize={20} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                 </motion.div>

                 {/* Status Breakdown */}
                 <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="col-lg-6">
                    <div className="card border-0 shadow-sm h-100 rounded-4">
                        <div className="card-header bg-white border-0 pt-4 px-4">
                            <h5 className="fw-bold mb-1">تحليل حالات الحجز</h5>
                            <p className="text-muted small mb-0">توزيع الطلبات حسب الحالة الحالية</p>
                        </div>
                         <div className="card-body" style={{ height: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={statusDistribution}
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                        label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                                    >
                                        {statusDistribution.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={2} stroke="#fff" />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                 </motion.div>
            </div>

            {/* Recent Activity Table */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="row">
                <div className="col-12">
                     <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                        <div className="card-header bg-white border-0 pt-4 px-4 d-flex justify-content-between align-items-center">
                            <div>
                                <h5 className="fw-bold mb-1">سجل النشاطات</h5>
                                <p className="text-muted small mb-0">آخر 5 عمليات حجز تمت على المنصة</p>
                            </div>
                            <Link href="/admin/bookings" className="btn btn-sm btn-outline-primary rounded-pill px-3">
                                عرض الكل
                            </Link>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table align-middle table-hover mb-0">
                                    <thead className="bg-light bg-opacity-50">
                                        <tr>
                                            <th className="border-0 text-secondary text-uppercase small fw-bold py-3 ps-4">العميل</th>
                                            <th className="border-0 text-secondary text-uppercase small fw-bold py-3">النوع</th>
                                            <th className="border-0 text-secondary text-uppercase small fw-bold py-3">الخبير</th>
                                            <th className="border-0 text-secondary text-uppercase small fw-bold py-3">التاريخ</th>
                                            <th className="border-0 text-secondary text-uppercase small fw-bold py-3">الحالة</th>
                                            <th className="border-0 text-secondary text-uppercase small fw-bold py-3"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentActivity.length > 0 ? (
                                            recentActivity.map((booking: RecentActivityItem) => (
                                                <tr key={booking.id}>
                                                    <td className="ps-4">
                                                        <div className="fw-bold text-dark">{booking.client_name}</div>
                                                        <div className="text-muted small" style={{fontSize: '0.75rem'}}>ID: #{booking.id.slice(0,6)}</div>
                                                    </td>
                                                    <td>
                                                        {booking.session_type === 'online' ? (
                                                            <div className="d-flex align-items-center gap-2">
                                                                <span className="p-1 bg-purple-100 rounded-circle" style={{width: 8, height: 8, backgroundColor: '#d0bfff'}}></span>
                                                                <span className="small">أونلاين</span>
                                                            </div>
                                                        ) : (
                                                            <div className="d-flex align-items-center gap-2">
                                                                <span className="p-1 bg-teal-100 rounded-circle" style={{width: 8, height: 8, backgroundColor: '#96f2d7'}}></span>
                                                                <span className="small">حضوري</span>
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="bg-light rounded-2 me-2" style={{width: 32, height: 32, backgroundImage: 'url(/images/avatar-placeholder.png)', backgroundSize: 'cover'}}>
                                                                {!booking.experts?.image_url && <i className="fas fa-user text-muted m-2 small"></i>}
                                                            </div>
                                                            <span className="small fw-medium">{booking.experts?.name || 'غير محدد'}</span>
                                                        </div>
                                                    </td>
                                                     <td>
                                                        <div className="small text-muted"><i className="far fa-clock me-1"></i> {new Date(booking.created_at).toLocaleDateString('ar-EG')}</div>
                                                     </td>
                                                    <td>
                                                        {booking.status === 'confirmed' && <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3">مؤكد</span>}
                                                        {booking.status === 'pending' && <span className="badge bg-warning-subtle text-warning border border-warning-subtle rounded-pill px-3">انتظار</span>}
                                                        {booking.status === 'cancelled' && <span className="badge bg-danger-subtle text-danger border border-danger-subtle rounded-pill px-3">ملغي</span>}
                                                        {booking.status === 'completed' && <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3">مكتمل</span>}
                                                    </td>
                                                    <td className="text-end pe-4">
                                                        <Link href={`/admin/bookings/${booking.id}`} className="btn btn-sm btn-light rounded-circle shadow-sm d-inline-flex align-items-center justify-content-center" style={{ width: 32, height: 32 }}>
                                                            <i className="fas fa-chevron-left text-muted" style={{fontSize: 10}}></i>
                                                        </Link>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={6} className="text-center py-5">
                                                     <div className="d-flex flex-column align-items-center justify-content-center opacity-50">
                                                        <i className="fas fa-inbox fa-3x mb-3 text-muted"></i>
                                                        <p className="text-muted">لا توجد حجوزات حديثة لعرضها</p>
                                                     </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
