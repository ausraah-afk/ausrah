import Image from 'next/image';
import Link from 'next/link';

export default function RefundPolicyPage() {
    return (
        <>
            {/* Hero Section */}
            <section className="about-header-section overflow-hidden">
                <div className="content-header pt-5">
                    <div className="container d-flex justify-content-evenly align-items-center">
                        <div className="img h-100">
                            <Image
                                src="/images/header.png"
                                alt="شعار اسرة"
                                width={309}
                                height={285}
                                priority
                                style={{ width: 'auto', height: 'auto' }}
                            />
                        </div>
                        <div className="text-center">
                            <h2 className="text-white mb-1 fs-1 mb-2">سياسة الاسترجاع</h2>
                            <p className="text-white fs-6 mt-2">تعرف على سياسة الإلغاء والاسترجاع في أُسرة</p>
                        </div>
                    </div>
                </div>
            </section>

            <main>
                <section className="py-5">
                    <div className="container">
                        <div className="bg-white rounded-4 p-4 p-lg-5 shadow-sm">
                            
                            {/* مقدمة */}
                            <div className="mb-5">
                                <h3 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                    <i className="fas fa-rotate-left me-2"></i>
                                    سياسة الاسترجاع والإلغاء
                                </h3>
                                <p className="text-muted" style={{ lineHeight: '2' }}>
                                    نحرص في <strong>أُسرة</strong> على تقديم أفضل تجربة لعملائنا. 
                                    تهدف هذه السياسة إلى توضيح حقوقك في حالة الحاجة لإلغاء أو إعادة جدولة الجلسات.
                                </p>
                            </div>

                            {/* Timeline للسياسة */}
                            <div className="mb-5">
                                <h3 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                    <i className="fas fa-clock me-2"></i>
                                    سياسة الإلغاء حسب التوقيت
                                </h3>
                                
                                <div className="row g-4">
                                    {/* قبل 48 ساعة */}
                                    <div className="col-md-4">
                                        <div className="card h-100 border-0 shadow-sm text-center">
                                            <div className="card-body p-4">
                                                <div 
                                                    className="mb-4 mx-auto d-flex align-items-center justify-content-center"
                                                    style={{ 
                                                        width: '80px', 
                                                        height: '80px', 
                                                        borderRadius: '50%', 
                                                        backgroundColor: '#28a745',
                                                        color: 'white',
                                                        fontSize: '2rem'
                                                    }}
                                                >
                                                    <i className="fas fa-check"></i>
                                                </div>
                                                <h4 className="mb-3" style={{ color: '#28a745' }}>قبل 48 ساعة</h4>
                                                <p className="display-5 fw-bold mb-2" style={{ color: '#28a745' }}>100%</p>
                                                <p className="text-muted">استرداد كامل المبلغ</p>
                                                <small className="text-muted">
                                                    يتم استرداد كامل المبلغ المدفوع في حالة الإلغاء قبل 48 ساعة من موعد الجلسة
                                                </small>
                                            </div>
                                        </div>
                                    </div>

                                    {/* قبل 24 ساعة */}
                                    <div className="col-md-4">
                                        <div className="card h-100 border-0 shadow-sm text-center">
                                            <div className="card-body p-4">
                                                <div 
                                                    className="mb-4 mx-auto d-flex align-items-center justify-content-center"
                                                    style={{ 
                                                        width: '80px', 
                                                        height: '80px', 
                                                        borderRadius: '50%', 
                                                        backgroundColor: '#ffc107',
                                                        color: 'white',
                                                        fontSize: '2rem'
                                                    }}
                                                >
                                                    <i className="fas fa-exclamation"></i>
                                                </div>
                                                <h4 className="mb-3" style={{ color: '#ffc107' }}>24 - 48 ساعة</h4>
                                                <p className="display-5 fw-bold mb-2" style={{ color: '#ffc107' }}>50%</p>
                                                <p className="text-muted">استرداد نصف المبلغ</p>
                                                <small className="text-muted">
                                                    يتم استرداد 50% من المبلغ في حالة الإلغاء بين 24 و 48 ساعة من الموعد
                                                </small>
                                            </div>
                                        </div>
                                    </div>

                                    {/* أقل من 24 ساعة */}
                                    <div className="col-md-4">
                                        <div className="card h-100 border-0 shadow-sm text-center">
                                            <div className="card-body p-4">
                                                <div 
                                                    className="mb-4 mx-auto d-flex align-items-center justify-content-center"
                                                    style={{ 
                                                        width: '80px', 
                                                        height: '80px', 
                                                        borderRadius: '50%', 
                                                        backgroundColor: '#dc3545',
                                                        color: 'white',
                                                        fontSize: '2rem'
                                                    }}
                                                >
                                                    <i className="fas fa-times"></i>
                                                </div>
                                                <h4 className="mb-3" style={{ color: '#dc3545' }}>أقل من 24 ساعة</h4>
                                                <p className="display-5 fw-bold mb-2" style={{ color: '#dc3545' }}>0%</p>
                                                <p className="text-muted">لا يوجد استرداد</p>
                                                <small className="text-muted">
                                                    لا يمكن الاسترداد في حالة الإلغاء قبل أقل من 24 ساعة من الموعد
                                                </small>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* إعادة الجدولة */}
                            <div className="mb-5">
                                <h3 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                    <i className="fas fa-calendar-alt me-2"></i>
                                    إعادة الجدولة
                                </h3>
                                <div className="p-4 border rounded" style={{ borderColor: 'var(--main-color) !important' }}>
                                    <div className="row align-items-center">
                                        <div className="col-md-8">
                                            <h5 className="mb-3" style={{ color: 'var(--main-color)' }}>
                                                <i className="fas fa-sync-alt me-2"></i>
                                                خيار إعادة الجدولة المجاني
                                            </h5>
                                            <p className="text-muted mb-0">
                                                يمكنك إعادة جدولة موعد الجلسة <strong>مرة واحدة مجاناً</strong> قبل 24 ساعة على الأقل من الموعد الأصلي. 
                                                الموعد الجديد يجب أن يكون خلال 14 يوماً من الموعد الأصلي.
                                            </p>
                                        </div>
                                        <div className="col-md-4 text-center">
                                            <div 
                                                className="d-inline-flex align-items-center justify-content-center"
                                                style={{ 
                                                    width: '100px', 
                                                    height: '100px', 
                                                    borderRadius: '50%', 
                                                    backgroundColor: 'rgba(0, 134, 149, 0.1)',
                                                    color: 'var(--main-color)',
                                                    fontSize: '3rem'
                                                }}
                                            >
                                                <i className="fas fa-calendar-check"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* حالات خاصة */}
                            <div className="mb-5">
                                <h3 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                    <i className="fas fa-star me-2"></i>
                                    حالات خاصة
                                </h3>
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <div className="p-4 bg-light rounded h-100">
                                            <h5 className="mb-3">
                                                <i className="fas fa-user-clock me-2" style={{ color: 'var(--main-color)' }}></i>
                                                إلغاء من جانب الخبير
                                            </h5>
                                            <p className="text-muted mb-0">
                                                في حالة إلغاء الجلسة من جانب الخبير لأي سبب، يحق لك الاختيار بين:
                                            </p>
                                            <ul className="mt-3 text-muted">
                                                <li>استرداد كامل المبلغ (100%)</li>
                                                <li>إعادة جدولة الجلسة مع نفس الخبير</li>
                                                <li>حجز جلسة مع خبير آخر</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="p-4 bg-light rounded h-100">
                                            <h5 className="mb-3">
                                                <i className="fas fa-bolt me-2" style={{ color: 'var(--main-color)' }}></i>
                                                الظروف الطارئة
                                            </h5>
                                            <p className="text-muted mb-0">
                                                في الحالات الطارئة القاهرة (مرض، حادث، ظروف استثنائية):
                                            </p>
                                            <ul className="mt-3 text-muted">
                                                <li>تواصل معنا فوراً مع إثبات الحالة</li>
                                                <li>سيتم دراسة كل حالة على حدة</li>
                                                <li>نسعى دائماً لإيجاد حل عادل</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* خطوات الاسترداد */}
                            <div className="mb-5">
                                <h3 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                    <i className="fas fa-list-ol me-2"></i>
                                    خطوات طلب الاسترداد
                                </h3>
                                <div className="row g-4">
                                    <div className="col-md-3 text-center">
                                        <div 
                                            className="mb-3 mx-auto d-flex align-items-center justify-content-center"
                                            style={{ 
                                                width: '60px', 
                                                height: '60px', 
                                                borderRadius: '50%', 
                                                backgroundColor: 'var(--main-color)',
                                                color: 'white',
                                                fontSize: '1.5rem',
                                                fontWeight: 'bold'
                                            }}
                                        >
                                            1
                                        </div>
                                        <h6>تواصل معنا</h6>
                                        <small className="text-muted">عبر واتساب أو البريد الإلكتروني</small>
                                    </div>
                                    <div className="col-md-3 text-center">
                                        <div 
                                            className="mb-3 mx-auto d-flex align-items-center justify-content-center"
                                            style={{ 
                                                width: '60px', 
                                                height: '60px', 
                                                borderRadius: '50%', 
                                                backgroundColor: 'var(--main-color)',
                                                color: 'white',
                                                fontSize: '1.5rem',
                                                fontWeight: 'bold'
                                            }}
                                        >
                                            2
                                        </div>
                                        <h6>قدم طلبك</h6>
                                        <small className="text-muted">مع رقم الحجز وسبب الإلغاء</small>
                                    </div>
                                    <div className="col-md-3 text-center">
                                        <div 
                                            className="mb-3 mx-auto d-flex align-items-center justify-content-center"
                                            style={{ 
                                                width: '60px', 
                                                height: '60px', 
                                                borderRadius: '50%', 
                                                backgroundColor: 'var(--main-color)',
                                                color: 'white',
                                                fontSize: '1.5rem',
                                                fontWeight: 'bold'
                                            }}
                                        >
                                            3
                                        </div>
                                        <h6>انتظر التأكيد</h6>
                                        <small className="text-muted">سنرد خلال 24-48 ساعة</small>
                                    </div>
                                    <div className="col-md-3 text-center">
                                        <div 
                                            className="mb-3 mx-auto d-flex align-items-center justify-content-center"
                                            style={{ 
                                                width: '60px', 
                                                height: '60px', 
                                                borderRadius: '50%', 
                                                backgroundColor: 'var(--main-color)',
                                                color: 'white',
                                                fontSize: '1.5rem',
                                                fontWeight: 'bold'
                                            }}
                                        >
                                            4
                                        </div>
                                        <h6>استلم المبلغ</h6>
                                        <small className="text-muted">خلال 5-7 أيام عمل</small>
                                    </div>
                                </div>
                            </div>

                            {/* ملاحظات مهمة */}
                            <div className="mb-5">
                                <div className="alert alert-warning border-0">
                                    <h5 className="alert-heading">
                                        <i className="fas fa-info-circle me-2"></i>
                                        ملاحظات مهمة
                                    </h5>
                                    <ul className="mb-0">
                                        <li>رسوم التحويل البنكي (إن وجدت) تُخصم من المبلغ المسترد</li>
                                        <li>الباقات والعروض الخاصة قد تخضع لشروط استرداد مختلفة</li>
                                        <li>في حالة عدم الحضور دون إخطار مسبق، لا يحق للمستخدم الاسترداد</li>
                                    </ul>
                                </div>
                            </div>

                            {/* التواصل */}
                            <div className="text-center p-4 rounded" style={{ backgroundColor: 'var(--main-color)', color: 'white' }}>
                                <h4 className="mb-3">تحتاج مساعدة في الاسترداد؟</h4>
                                <p className="mb-4">فريق الدعم جاهز لمساعدتك</p>
                                <div className="d-flex justify-content-center gap-3 flex-wrap">
                                    <a 
                                        href="https://wa.me/201503675298" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="btn btn-light btn-lg px-4"
                                        style={{ color: 'var(--main-color)', borderRadius: '50px' }}
                                    >
                                        <i className="fab fa-whatsapp me-2"></i>
                                        واتساب
                                    </a>
                                    <Link 
                                        href="/support"
                                        className="btn btn-outline-light btn-lg px-4"
                                        style={{ borderRadius: '50px' }}
                                    >
                                        <i className="fas fa-headset me-2"></i>
                                        صفحة الدعم
                                    </Link>
                                </div>
                            </div>

                            {/* تاريخ التحديث */}
                            <div className="text-center mt-4">
                                <small className="text-muted">
                                    آخر تحديث: يناير 2026
                                </small>
                            </div>

                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
