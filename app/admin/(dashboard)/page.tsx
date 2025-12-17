'use client';

import { useAuth } from '@/src/contexts/AuthContext';
import Link from 'next/link';

export default function AdminDashboard() {
    const { user } = useAuth();

    const stats = [
        {
            title: 'الخبراء',
            value: '0',
            icon: 'fa-user-tie',
            link: '/admin/experts',
            color: '#008695'
        },
        {
            title: 'المحتوى',
            value: '0',
            icon: 'fa-book',
            link: '/admin/library',
            color: '#0d5dbf'
        },
        {
            title: 'الحجوزات',
            value: '0',
            icon: 'fa-calendar-check',
            link: '/admin/bookings',
            color: '#28a745'
        },
        {
            title: 'النماذج',
            value: '0',
            icon: 'fa-wpforms',
            link: '/admin/forms',
            color: '#ffc107'
        }
    ];

    const quickActions = [
        { title: 'إضافة خبير', icon: 'fa-plus', link: '/admin/experts/new', color: '#008695' },
        { title: 'إضافة محتوى', icon: 'fa-plus', link: '/admin/library/new', color: '#0d5dbf' },
        { title: 'إضافة إعلان', icon: 'fa-bullhorn', link: '/admin/announcements/new', color: '#28a745' },
        { title: 'إنشاء نموذج', icon: 'fa-file-alt', link: '/admin/forms/new', color: '#ffc107' },
    ];

    return (
        <div className="container-fluid">
            <div className="row mb-4">
                <div className="col-12">
                    <h2 className="mb-1">لوحة التحكم الرئيسية</h2>
                    <p className="text-muted">مرحباً بك في نظام إدارة موقع أُسرة</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="row g-4 mb-4">
                {stats.map((stat, index) => (
                    <div key={index} className="col-md-6 col-lg-3">
                        <Link href={stat.link} className="text-decoration-none">
                            <div className="card border-0 shadow-sm h-100 hover-card">
                                <div className="card-body">
                                    <div className="d-flex align-items-center">
                                        <div
                                            className="icon-box me-3"
                                            style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
                                        >
                                            <i className={`fas ${stat.icon} fs-4`}></i>
                                        </div>
                                        <div>
                                            <p className="text-muted mb-1 small">{stat.title}</p>
                                            <h3 className="mb-0">{stat.value}</h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>

            <div className="row g-4">
                {/* Quick Actions */}
                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white border-0">
                            <h5 className="mb-0">إجراءات سريعة</h5>
                        </div>
                        <div className="card-body">
                            <div className="row g-3">
                                {quickActions.map((action, index) => (
                                    <div key={index} className="col-6">
                                        <Link href={action.link} className="text-decoration-none">
                                            <div className="quick-action-card" style={{ borderColor: action.color }}>
                                                <i className={`fas ${action.icon} mb-2`} style={{ color: action.color }}></i>
                                                <p className="mb-0 small">{action.title}</p>
                                            </div>
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white border-0">
                            <h5 className="mb-0">النشاط الأخير</h5>
                        </div>
                        <div className="card-body">
                            <div className="text-center text-muted py-5">
                                <i className="fas fa-inbox fs-1 mb-3 d-block"></i>
                                <p>لا يوجد نشاط حديث</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .icon-box {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hover-card {
          transition: all 0.3s ease;
        }

        .hover-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1) !important;
        }

        .quick-action-card {
          border: 2px dashed;
          border-radius: 12px;
          padding: 1.2rem 0.8rem;
          text-align: center;
          transition: all 0.3s ease;
          background: #f8f9fa;
          cursor: pointer;
        }

        .quick-action-card:hover {
          background: white;
          border-style: solid;
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .quick-action-card i {
          font-size: 1.5rem;
        }

        .quick-action-card p {
          font-weight: 500;
          color: #333;
        }
      `}</style>
        </div>
    );
}
