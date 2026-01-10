"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Accordion } from 'react-bootstrap';

export default function SupportPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Create WhatsApp message
        const waText = encodeURIComponent(
            `*طلب دعم جديد*\n\n` +
            `الاسم: ${formData.name}\n` +
            `البريد: ${formData.email}\n` +
            `الموضوع: ${formData.subject}\n\n` +
            `الرسالة:\n${formData.message}`
        );
        window.open(`https://wa.me/201503675298?text=${waText}`, '_blank');
    };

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
                            <h2 className="text-white mb-1 fs-1 mb-2">الدعم والمساعدة</h2>
                            <p className="text-white fs-6 mt-2">نحن هنا لمساعدتك في أي وقت</p>
                        </div>
                    </div>
                </div>
            </section>

            <main>
                {/* طرق التواصل */}
                <section className="py-5">
                    <div className="container">
                        <div className="main-head text-center mb-5">
                            <h1 className="mb-2">كيف يمكننا مساعدتك؟</h1>
                            <Image 
                                src="/images/Vector 1.png" 
                                alt="فاصل زخرفي" 
                                width={200} 
                                height={20} 
                                className="mt-2" 
                                style={{ width: 'auto', height: 'auto' }} 
                            />
                        </div>

                        <div className="row g-4 mb-5">
                            {/* واتساب */}
                            <div className="col-lg-4 col-md-6">
                                <div className="card h-100 border-0 shadow-sm text-center p-4">
                                    <div 
                                        className="mb-4 mx-auto d-flex align-items-center justify-content-center"
                                        style={{ 
                                            width: '80px', 
                                            height: '80px', 
                                            borderRadius: '50%', 
                                            backgroundColor: '#25D366',
                                            color: 'white',
                                            fontSize: '2.5rem'
                                        }}
                                    >
                                        <i className="fab fa-whatsapp"></i>
                                    </div>
                                    <h4 className="mb-3">واتساب</h4>
                                    <p className="text-muted mb-4">
                                        تواصل معنا مباشرة عبر واتساب للردود السريعة
                                    </p>
                                    <p className="text-muted mb-3">
                                        <small>متاح: 9 صباحاً - 9 مساءً</small>
                                    </p>
                                    <a 
                                        href="https://wa.me/201503675298"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-success btn-lg w-100"
                                        style={{ borderRadius: '50px' }}
                                    >
                                        <i className="fab fa-whatsapp me-2"></i>
                                        ابدأ المحادثة
                                    </a>
                                </div>
                            </div>

                            {/* البريد الإلكتروني */}
                            <div className="col-lg-4 col-md-6">
                                <div className="card h-100 border-0 shadow-sm text-center p-4">
                                    <div 
                                        className="mb-4 mx-auto d-flex align-items-center justify-content-center"
                                        style={{ 
                                            width: '80px', 
                                            height: '80px', 
                                            borderRadius: '50%', 
                                            backgroundColor: 'var(--main-color)',
                                            color: 'white',
                                            fontSize: '2rem'
                                        }}
                                    >
                                        <i className="fas fa-envelope"></i>
                                    </div>
                                    <h4 className="mb-3">البريد الإلكتروني</h4>
                                    <p className="text-muted mb-4">
                                        راسلنا عبر البريد للاستفسارات التفصيلية
                                    </p>
                                    <p className="text-muted mb-3">
                                        <small>الرد خلال 24-48 ساعة</small>
                                    </p>
                                    <a 
                                        href="mailto:support@ausraah.com"
                                        className="btn btn-lg w-100"
                                        style={{ 
                                            borderRadius: '50px',
                                            backgroundColor: 'var(--main-color)',
                                            color: 'white'
                                        }}
                                    >
                                        <i className="fas fa-envelope me-2"></i>
                                        أرسل رسالة
                                    </a>
                                </div>
                            </div>

                            {/* الأسئلة الشائعة */}
                            <div className="col-lg-4 col-md-6">
                                <div className="card h-100 border-0 shadow-sm text-center p-4">
                                    <div 
                                        className="mb-4 mx-auto d-flex align-items-center justify-content-center"
                                        style={{ 
                                            width: '80px', 
                                            height: '80px', 
                                            borderRadius: '50%', 
                                            backgroundColor: '#6f42c1',
                                            color: 'white',
                                            fontSize: '2rem'
                                        }}
                                    >
                                        <i className="fas fa-question-circle"></i>
                                    </div>
                                    <h4 className="mb-3">الأسئلة الشائعة</h4>
                                    <p className="text-muted mb-4">
                                        ابحث في الأسئلة الشائعة للإجابات السريعة
                                    </p>
                                    <p className="text-muted mb-3">
                                        <small>إجابات فورية متاحة 24/7</small>
                                    </p>
                                    <a 
                                        href="#faq"
                                        className="btn btn-lg w-100"
                                        style={{ 
                                            borderRadius: '50px',
                                            backgroundColor: '#6f42c1',
                                            color: 'white'
                                        }}
                                    >
                                        <i className="fas fa-search me-2"></i>
                                        تصفح الأسئلة
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* نموذج التواصل */}
                <section className="py-5 bg-light">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-lg-8">
                                <div className="bg-white rounded-4 p-4 p-lg-5 shadow-sm">
                                    <div className="text-center mb-5">
                                        <h2 style={{ color: 'var(--main-color)' }}>أرسل رسالة</h2>
                                        <p className="text-muted">املأ النموذج وسنتواصل معك في أقرب وقت</p>
                                    </div>

                                    <form onSubmit={handleSubmit}>
                                        <div className="row g-4">
                                            <div className="col-md-6">
                                                <label className="form-label fw-bold">الاسم الكامل</label>
                                                <input 
                                                    type="text" 
                                                    className="form-control form-control-lg"
                                                    placeholder="أدخل اسمك"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                                    required
                                                    style={{ borderRadius: '12px' }}
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-bold">البريد الإلكتروني</label>
                                                <input 
                                                    type="email" 
                                                    className="form-control form-control-lg"
                                                    placeholder="example@email.com"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                                    required
                                                    style={{ borderRadius: '12px' }}
                                                />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label fw-bold">الموضوع</label>
                                                <select 
                                                    className="form-select form-select-lg"
                                                    value={formData.subject}
                                                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                                    required
                                                    style={{ borderRadius: '12px' }}
                                                >
                                                    <option value="">اختر الموضوع</option>
                                                    <option value="استفسار عام">استفسار عام</option>
                                                    <option value="مشكلة في الحجز">مشكلة في الحجز</option>
                                                    <option value="طلب استرداد">طلب استرداد</option>
                                                    <option value="مشكلة تقنية">مشكلة تقنية</option>
                                                    <option value="اقتراح أو شكوى">اقتراح أو شكوى</option>
                                                    <option value="الانضمام كخبير">الانضمام كخبير</option>
                                                    <option value="شراكة أو تعاون">شراكة أو تعاون</option>
                                                </select>
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label fw-bold">رسالتك</label>
                                                <textarea 
                                                    className="form-control"
                                                    rows={5}
                                                    placeholder="اكتب رسالتك هنا..."
                                                    value={formData.message}
                                                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                                                    required
                                                    style={{ borderRadius: '12px' }}
                                                ></textarea>
                                            </div>
                                            <div className="col-12">
                                                <button 
                                                    type="submit"
                                                    className="btn btn-lg w-100"
                                                    style={{ 
                                                        borderRadius: '50px',
                                                        backgroundColor: 'var(--main-color)',
                                                        color: 'white',
                                                        padding: '15px'
                                                    }}
                                                >
                                                    <i className="fab fa-whatsapp me-2"></i>
                                                    إرسال عبر واتساب
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* الأسئلة الشائعة */}
                <section className="py-5" id="faq">
                    <div className="container">
                        <div className="main-head text-center mb-5">
                            <h1 className="mb-2">الأسئلة الشائعة</h1>
                            <Image 
                                src="/images/Vector 1.png" 
                                alt="فاصل زخرفي" 
                                width={200} 
                                height={20} 
                                className="mt-2" 
                                style={{ width: 'auto', height: 'auto' }} 
                            />
                        </div>

                        <div className="row justify-content-center">
                            <div className="col-lg-10">
                                <Accordion defaultActiveKey="0">
                                    <Accordion.Item eventKey="0">
                                        <Accordion.Header>كيف أحجز جلسة مع خبير؟</Accordion.Header>
                                        <Accordion.Body>
                                            يمكنك حجز جلسة بسهولة من خلال زيارة صفحة الخبراء، اختيار الخبير المناسب، 
                                            ثم الضغط على &quot;احجز جلسة&quot;. قم بملء نموذج الحجز وإتمام الدفع، 
                                            وستصلك رسالة تأكيد بتفاصيل الجلسة.
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    <Accordion.Item eventKey="1">
                                        <Accordion.Header>ما هي طرق الدفع المتاحة؟</Accordion.Header>
                                        <Accordion.Body>
                                            نقبل عدة طرق للدفع تشمل: البطاقات الائتمانية (فيزا وماستركارد)، 
                                            التحويل البنكي، والمحافظ الإلكترونية مثل فودافون كاش وأورنج موني وإتصالات كاش.
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    <Accordion.Item eventKey="2">
                                        <Accordion.Header>هل يمكنني إلغاء أو تغيير موعد الجلسة؟</Accordion.Header>
                                        <Accordion.Body>
                                            نعم، يمكنك إلغاء أو تغيير موعد الجلسة وفقاً لسياسة الاسترجاع الخاصة بنا. 
                                            للحصول على استرداد كامل، يجب الإلغاء قبل 48 ساعة من الموعد. 
                                            يمكنك مراجعة <Link href="/refund-policy">سياسة الاسترجاع</Link> للتفاصيل الكاملة.
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    <Accordion.Item eventKey="3">
                                        <Accordion.Header>كيف تتم الجلسات الأونلاين؟</Accordion.Header>
                                        <Accordion.Body>
                                            تتم الجلسات الأونلاين عبر تطبيق زوم أو جوجل ميت. 
                                            ستصلك رسالة قبل الجلسة بـ 24 ساعة تتضمن رابط الاجتماع وإرشادات الانضمام. 
                                            تأكد من وجود اتصال إنترنت مستقر ومكان هادئ.
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    <Accordion.Item eventKey="4">
                                        <Accordion.Header>هل المعلومات التي أشاركها سرية؟</Accordion.Header>
                                        <Accordion.Body>
                                            نعم، جميع المعلومات والمحادثات التي تشاركها مع الخبراء سرية تماماً. 
                                            نلتزم بأعلى معايير الخصوصية والأمان. لا نشارك أي معلومات مع أطراف ثالثة 
                                            إلا في الحالات القانونية الاستثنائية.
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    <Accordion.Item eventKey="5">
                                        <Accordion.Header>كم مدة الجلسة الواحدة؟</Accordion.Header>
                                        <Accordion.Body>
                                            مدة الجلسة الواحدة عادة 60 دقيقة. بعض الخبراء يقدمون جلسات بمدد مختلفة 
                                            (45 دقيقة أو 90 دقيقة) حسب نوع الخدمة. يمكنك معرفة التفاصيل من صفحة الخبير.
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    <Accordion.Item eventKey="6">
                                        <Accordion.Header>كيف أنضم كخبير في المنصة؟</Accordion.Header>
                                        <Accordion.Body>
                                            إذا كنت مستشاراً أو كوتشاً معتمداً وترغب في الانضمام لفريق خبراء أُسرة، 
                                            يمكنك التواصل معنا عبر واتساب أو البريد الإلكتروني. سنقوم بمراجعة مؤهلاتك 
                                            والتواصل معك لاستكمال عملية التسجيل.
                                        </Accordion.Body>
                                    </Accordion.Item>

                                    <Accordion.Item eventKey="7">
                                        <Accordion.Header>هل هناك باقات أو خصومات؟</Accordion.Header>
                                        <Accordion.Body>
                                            نعم، نقدم باقات متعددة الجلسات بأسعار مخفضة. كما نقدم عروض خاصة في المناسبات. 
                                            تابعنا على وسائل التواصل الاجتماعي للاطلاع على أحدث العروض.
                                        </Accordion.Body>
                                    </Accordion.Item>
                                </Accordion>
                            </div>
                        </div>
                    </div>
                </section>

                {/* روابط سريعة */}
                <section className="py-5" style={{ backgroundColor: 'var(--main-color)' }}>
                    <div className="container text-center text-white">
                        <h3 className="mb-4">روابط مفيدة</h3>
                        <div className="d-flex justify-content-center gap-3 flex-wrap">
                            <Link 
                                href="/terms" 
                                className="btn btn-outline-light btn-lg px-4"
                                style={{ borderRadius: '50px' }}
                            >
                                <i className="fas fa-file-contract me-2"></i>
                                الشروط والأحكام
                            </Link>
                            <Link 
                                href="/refund-policy" 
                                className="btn btn-outline-light btn-lg px-4"
                                style={{ borderRadius: '50px' }}
                            >
                                <i className="fas fa-rotate-left me-2"></i>
                                سياسة الاسترجاع
                            </Link>
                            <Link 
                                href="/experts" 
                                className="btn btn-light btn-lg px-4"
                                style={{ borderRadius: '50px', color: 'var(--main-color)' }}
                            >
                                <i className="fas fa-user-tie me-2"></i>
                                الخبراء
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
