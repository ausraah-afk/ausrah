import Image from 'next/image';
import ContactForm from '@/src/components/ContactForm';

export default function ContactPage() {
    return (
        <>
            {/* Hero Section */}
            <div className="contact-header-section">
                <div className="container d-flex justify-content-evenly align-items-center">
                    <div className="text-center">
                        <h2 className="text-white mb-1 fs-1 mb-2">اتصل بنا</h2>
                        <p className="text-white fs-6 mt-2">نحن هنا لمساعدتك</p>
                    </div>
                    <div className="img h-100">
                        <Image
                            src="/images/header Image.png"
                            alt="شعار أُسرة"
                            width={309}
                            height={285}
                            priority
                        />
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <section className="contact-content py-5">
                <div className="container">
                    <div className="row g-4">
                        {/* Contact Form */}
                        <div className="col-lg-6">
                            <div className="contact-form-container bg-white p-4 rounded-4 shadow-sm">
                                <h3 className="mb-4 text-primary">أرسل لنا رسالة</h3>
                                <ContactForm />
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="col-lg-6">
                            <div className="contact-info">
                                {/* WhatsApp Quick Button */}
                                <a
                                    href="https://wa.me/201503675298"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-success w-100 mb-4 d-flex align-items-center justify-content-center gap-2 py-3"
                                    style={{ fontSize: '1.1rem' }}
                                >
                                    <i className="fab fa-whatsapp fs-3"></i>
                                    تواصل عبر واتساب
                                </a>

                                {/* Contact Cards */}
                                <div className="row g-3 mb-4">
                                    <div className="col-md-12">
                                        <div className="info-card bg-white p-4 rounded-4 shadow-sm text-center">
                                            <i className="fas fa-phone-alt text-primary fs-2 mb-3"></i>
                                            <h5 className="mb-2">الهاتف</h5>
                                            <p className="mb-1">
                                                <a href="tel:+201503675298" className="text-decoration-none text-dark">
                                                    +20 150 367 5298
                                                </a>
                                            </p>
                                            <p className="mb-0">
                                                <a href="tel:+20237494495" className="text-decoration-none text-dark">
                                                    02 3749 4495
                                                </a>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="col-md-12">
                                        <div className="info-card bg-white p-4 rounded-4 shadow-sm text-center">
                                            <i className="fas fa-envelope text-primary fs-2 mb-3"></i>
                                            <h5 className="mb-2">البريد الإلكتروني</h5>
                                            <a href="mailto:Ausraah@gmail.com" className="text-decoration-none">
                                                Ausraah@gmail.com
                                            </a>
                                        </div>
                                    </div>

                                    <div className="col-md-12">
                                        <div className="info-card bg-white p-4 rounded-4 shadow-sm text-center">
                                            <i className="fas fa-map-marker-alt text-primary fs-2 mb-3"></i>
                                            <h5 className="mb-2">العنوان</h5>
                                            <p className="mb-0">
                                                أمام الأكادمية البحرية<br />
                                                16 Dr Sobki, Ad Doqi, Giza Governorate 3750240
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Working Hours */}
                                <div className="bg-white p-4 rounded-4 shadow-sm mb-4">
                                    <h5 className="mb-3 text-primary text-center">مواعيد العمل</h5>
                                    <div className="working-hours">
                                        <div className="d-flex justify-content-between mb-2">
                                            <span>الأربعاء</span>
                                            <span className="text-muted">12 ظهراً - 8 مساءً</span>
                                        </div>
                                        <div className="d-flex justify-content-between mb-2">
                                            <span>الخميس</span>
                                            <span className="text-danger">مغلق</span>
                                        </div>
                                        <div className="d-flex justify-content-between mb-2">
                                            <span>الجمعة</span>
                                            <span className="text-danger">مغلق</span>
                                        </div>
                                        <div className="d-flex justify-content-between mb-2">
                                            <span>السبت</span>
                                            <span className="text-muted">12 ظهراً - 8 مساءً</span>
                                        </div>
                                        <div className="d-flex justify-content-between mb-2">
                                            <span>الأحد</span>
                                            <span className="text-danger">مغلق</span>
                                        </div>
                                        <div className="d-flex justify-content-between mb-2">
                                            <span>الإثنين</span>
                                            <span className="text-muted">12 ظهراً - 8 مساءً</span>
                                        </div>
                                        <div className="d-flex justify-content-between">
                                            <span>الثلاثاء</span>
                                            <span className="text-danger">مغلق</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Media */}
                                <div className="social-links text-center bg-white p-4 rounded-4 shadow-sm">
                                    <h5 className="mb-4 text-primary">تابعنا على السوشيال ميديا</h5>
                                    <div className="d-flex justify-content-center gap-4">
                                        <a href="https://www.facebook.com/1Ausrah" target="_blank" rel="noopener noreferrer"
                                            className="social-icon" title="Facebook">
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
                                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                            </svg>
                                        </a>
                                        <a href="https://instagram.com/aus.rah" target="_blank" rel="noopener noreferrer"
                                            className="social-icon" title="Instagram">
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
                                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Section */}
                    <div className="row mt-5">
                        <div className="col-12">
                            <div className="map-container rounded-4 overflow-hidden shadow">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.1033295409684!2d31.209700800000004!3d30.033893300000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145847817ad9870d%3A0x89c6ea279bddca2f!2zUXVkcmFhdCAtINmC2K_Ysdin2Ko!5e0!3m2!1sen!2seg!4v1765937924214!5m2!1sen!2seg"
                                    width="100%"
                                    height="450"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
