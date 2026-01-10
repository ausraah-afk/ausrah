'use client';

import { useAuth } from '@/src/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, loading, signOut } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/admin/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8f9fa' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">جاري التحميل...</span>
                </div>
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <>
            <style jsx global>{`
        /* Hide main site header and footer for admin routes */
        body:has(.admin-wrapper) header,
        body:has(.admin-wrapper) footer {
          display: none !important;
        }
        
        body:has(.admin-wrapper) main {
          padding: 0 !important;
          margin: 0 !important;
        }
        
        body:has(.admin-wrapper) {
          background-color: #f8f9fa !important;
        }
        
        .admin-wrapper {
          display: flex;
          min-height: 100vh;
          direction: rtl; /* Force RTL */
        }

        .admin-sidebar {
          width: 260px;
          background: linear-gradient(180deg, #008695 0%, #0d5dbf 100%);
          color: white;
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          right: 0; /* Changed from left to right for RTL */
          height: 100vh;
          overflow-y: auto;
          z-index: 1050; /* Increased z-index */
          transition: transform 0.3s ease-in-out;
        }

        .sidebar-header {
          padding: 2rem 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .sidebar-nav {
          padding: 1rem;
          flex: 1;
        }

        .sidebar-nav .nav-link {
          color: rgba(255, 255, 255, 0.8);
          padding: 0.75rem 1rem;
          border-radius: 8px;
          margin-bottom: 0.25rem;
          display: flex;
          align-items: center;
          text-decoration: none;
          transition: all 0.3s;
        }

        .sidebar-nav .nav-link:hover {
          background-color: rgba(255, 255, 255, 0.1);
          color: white;
        }

        .nav-section {
          margin-top: 1.5rem;
        }

        .nav-section-title {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.75rem;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
          padding: 0 1rem;
          font-weight: 600;
        }

        .sidebar-footer {
          padding: 1rem;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        .admin-main {
          margin-right: 260px; /* Changed from margin-left */
          margin-left: 0;
          width: calc(100% - 260px);
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          transition: all 0.3s ease-in-out;
        }

        .admin-header {
          background: white;
          padding: 1rem 1rem;
          border-bottom: 1px solid #dee2e6;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }

        .admin-content {
          flex: 1;
          padding: 2rem;
        }

        /* Responsive Styles */
        @media (max-width: 991.98px) {
            .admin-sidebar {
                transform: translateX(100%); /* Hide sidebar by default on mobile (RTL) */
            }
            .admin-sidebar.show {
                transform: translateX(0);
            }
            .admin-main {
                margin-right: 0;
                width: 100%;
            }
        }
      `}</style>

            <div className="admin-wrapper">
                <aside className="admin-sidebar">
                    <div className="sidebar-header">
                        <h4 className="mb-0">لوحة التحكم</h4>
                        <p className="small mb-0 opacity-75">أُسرة</p>
                    </div>

                    <nav className="sidebar-nav">
                        <Link href="/admin" className="nav-link">
                            <i className="fas fa-home ms-2"></i>
                            الرئيسية
                        </Link>

                        <div className="nav-section">
                            <h6 className="nav-section-title">المحتوى</h6>
                            <Link href="/admin/experts" className="nav-link">
                                <i className="fas fa-user-tie ms-2"></i>
                                الخبراء
                            </Link>
                            <Link href="/admin/library" className="nav-link">
                                <i className="fas fa-book ms-2"></i>
                                المكتبة
                            </Link>
                            <Link href="/admin/content" className="nav-link">
                                <i className="fas fa-file-alt ms-2"></i>
                                محتوى الصفحات
                            </Link>
                            <Link href="/admin/announcements" className="nav-link">
                                <i className="fas fa-bullhorn ms-2"></i>
                                الإعلانات
                            </Link>
                        </div>

                        <div className="nav-section">
                            <h6 className="nav-section-title">إدارة المحتوى</h6>
                            <Link href="/admin/content" className="nav-link">
                                <i className="fas fa-pencil-alt ms-2"></i>
                                إدارة المحتوى
                            </Link>
                        </div>

                        <div className="nav-section">
                            <h6 className="nav-section-title">النماذج</h6>
                            <Link href="/admin/forms" className="nav-link">
                                <i className="fas fa-wpforms ms-2"></i>
                                النماذج
                            </Link>
                            <Link href="/admin/bookings" className="nav-link">
                                <i className="fas fa-calendar-check ms-2"></i>
                                الحجوزات
                            </Link>
                        </div>

                        <div className="nav-section">
                            <h6 className="nav-section-title">التحليلات</h6>
                            <Link href="/admin/analytics" className="nav-link">
                                <i className="fas fa-chart-line ms-2"></i>
                                الإحصائيات
                            </Link>
                        </div>

                        <div className="nav-section">
                            <h6 className="nav-section-title">الإعدادات</h6>
                            <Link href="/admin/settings" className="nav-link">
                                <i className="fas fa-cog ms-2"></i>
                                الإعدادات
                            </Link>
                        </div>
                    </nav>

                    <div className="sidebar-footer">
                        <button
                            onClick={() => signOut()}
                            className="btn btn-outline-light btn-sm w-100"
                        >
                            <i className="fas fa-sign-out-alt me-2"></i>
                            تسجيل الخروج
                        </button>
                    </div>
                </aside>

                <main className="admin-main">
                    <header className="admin-header">
                        <div className="d-flex align-items-center justify-content-between">
                            <div>
                                <h5 className="mb-0">مرحباً، {user.email}</h5>
                            </div>
                            <div>
                                <a href="/" target="_blank" className="btn btn-sm btn-outline-primary">
                                    <i className="fas fa-external-link-alt me-1"></i>
                                    عرض الموقع
                                </a>
                            </div>
                        </div>
                    </header>

                    <div className="admin-content">
                        {children}
                    </div>
                </main>
            </div>
        </>
    );
}
