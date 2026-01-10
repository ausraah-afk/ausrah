'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { supabase } from '@/src/lib/supabase';
import { useAuth } from '@/src/contexts/AuthContext';

export default function AdminLoginPage() {
    const { user } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (user) {
            router.push('/admin');
        }
    }, [user, router]);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            console.log('Attempting login...');
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                console.error('Login error:', error);
                setError(error.message || 'خطأ في البريد الإلكتروني أو كلمة المرور');
                setLoading(false);
            } else {
                console.log('Login successful, redirecting...');
                router.refresh(); // Refresh to update server components/middleware awareness
                router.push('/admin');
                /* keep loading true to prevent multiple clicks during nav */
            }
        } catch (err) {
            console.error('Unexpected error:', err);
            setError('حدث خطأ غير متوقع');
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-page" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #008695 0%, #0d5dbf 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5 col-lg-4">
                        <div className="card shadow-lg border-0 rounded-4">
                            <div className="card-body p-5">
                                {/* Logo */}
                                <div className="text-center mb-4">
                                    <Image
                                        src="/images/Logo.png"
                                        alt="أُسرة"
                                        width={150}
                                        height={64}
                                        className="mb-3"
                                    />
                                    <h4 className="fw-bold text-primary">لوحة التحكم</h4>
                                    <p className="text-muted">تسجيل الدخول للإدارة</p>
                                </div>

                                {/* Error Message */}
                                {error && (
                                    <div className="alert alert-danger" role="alert">
                                        {error}
                                    </div>
                                )}

                                {/* Login Form */}
                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">البريد الإلكتروني</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            id="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            disabled={loading}
                                            placeholder="admin@ausraah.com"
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="password" className="form-label">كلمة المرور</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            id="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            disabled={loading}
                                            placeholder="••••••••"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                جاري تسجيل الدخول...
                                            </>
                                        ) : (
                                            'تسجيل الدخول'
                                        )}
                                    </button>
                                </form>

                                {/* Back to site */}
                                <div className="text-center mt-4">
                                    <Link href="/" className="text-decoration-none text-muted small">
                                        <i className="fas fa-arrow-right me-1"></i>
                                        العودة للموقع
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
