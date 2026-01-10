import Image from 'next/image';

export default function TermsPage() {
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
                            <h2 className="text-white mb-1 fs-1 mb-2">الشروط والأحكام</h2>
                            <p className="text-white fs-6 mt-2">اقرأ شروط وأحكام استخدام منصة أُسرة</p>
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
                                    <i className="fas fa-file-contract me-2"></i>
                                    مقدمة
                                </h3>
                                <p className="text-muted" style={{ lineHeight: '2' }}>
                                    مرحباً بك في منصة <strong>أُسرة</strong>. باستخدامك لخدماتنا، فإنك توافق على الالتزام بهذه الشروط والأحكام. 
                                    يرجى قراءتها بعناية قبل استخدام المنصة أو حجز أي جلسات.
                                </p>
                            </div>

                            {/* تعريفات */}
                            <div className="mb-5">
                                <h3 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                    <i className="fas fa-book me-2"></i>
                                    التعريفات
                                </h3>
                                <ul className="list-unstyled">
                                    <li className="mb-3 p-3 bg-light rounded">
                                        <strong>&quot;المنصة&quot;</strong>: تشير إلى موقع أُسرة الإلكتروني وجميع الخدمات المرتبطة به.
                                    </li>
                                    <li className="mb-3 p-3 bg-light rounded">
                                        <strong>&quot;المستخدم&quot;</strong>: أي شخص يستخدم المنصة سواء لحجز جلسات أو تصفح المحتوى.
                                    </li>
                                    <li className="mb-3 p-3 bg-light rounded">
                                        <strong>&quot;الخبير&quot;</strong>: المستشار أو الكوتش المعتمد المسجل على المنصة لتقديم الخدمات.
                                    </li>
                                    <li className="mb-3 p-3 bg-light rounded">
                                        <strong>&quot;الجلسة&quot;</strong>: الاستشارة أو الكوتشينج المحجوزة عبر المنصة سواء أونلاين أو حضورياً.
                                    </li>
                                </ul>
                            </div>

                            {/* شروط الاستخدام */}
                            <div className="mb-5">
                                <h3 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                    <i className="fas fa-list-check me-2"></i>
                                    شروط الاستخدام
                                </h3>
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <div className="p-4 border rounded h-100">
                                            <h5 className="mb-3" style={{ color: 'var(--main-color)' }}>الأهلية</h5>
                                            <p className="text-muted mb-0">
                                                يجب أن يكون عمرك 18 عاماً أو أكثر لاستخدام خدماتنا. 
                                                في حالة القاصرين، يجب الحصول على موافقة ولي الأمر.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="p-4 border rounded h-100">
                                            <h5 className="mb-3" style={{ color: 'var(--main-color)' }}>المعلومات الصحيحة</h5>
                                            <p className="text-muted mb-0">
                                                يجب تقديم معلومات صحيحة ودقيقة عند التسجيل وحجز الجلسات.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="p-4 border rounded h-100">
                                            <h5 className="mb-3" style={{ color: 'var(--main-color)' }}>السلوك المناسب</h5>
                                            <p className="text-muted mb-0">
                                                يُتوقع من جميع المستخدمين التعامل باحترام مع الخبراء وفريق الدعم.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="p-4 border rounded h-100">
                                            <h5 className="mb-3" style={{ color: 'var(--main-color)' }}>عدم إساءة الاستخدام</h5>
                                            <p className="text-muted mb-0">
                                                يُحظر استخدام المنصة لأي أغراض غير قانونية أو مسيئة.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* الحجز والدفع */}
                            <div className="mb-5">
                                <h3 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                    <i className="fas fa-credit-card me-2"></i>
                                    الحجز والدفع
                                </h3>
                                <div className="accordion" id="paymentAccordion">
                                    <div className="accordion-item">
                                        <h2 className="accordion-header">
                                            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#payment1">
                                                طريقة الحجز
                                            </button>
                                        </h2>
                                        <div id="payment1" className="accordion-collapse collapse show" data-bs-parent="#paymentAccordion">
                                            <div className="accordion-body">
                                                يتم الحجز من خلال اختيار الخبير المناسب، ثم ملء نموذج الحجز وإتمام عملية الدفع. 
                                                سيتم تأكيد الحجز عبر رسالة واتساب أو بريد إلكتروني.
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item">
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#payment2">
                                                طرق الدفع
                                            </button>
                                        </h2>
                                        <div id="payment2" className="accordion-collapse collapse" data-bs-parent="#paymentAccordion">
                                            <div className="accordion-body">
                                                نقبل الدفع عبر البطاقات الائتمانية (فيزا، ماستركارد)، والتحويل البنكي، 
                                                والمحافظ الإلكترونية (فودافون كاش، أورنج موني، إلخ).
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item">
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#payment3">
                                                تأكيد الحجز
                                            </button>
                                        </h2>
                                        <div id="payment3" className="accordion-collapse collapse" data-bs-parent="#paymentAccordion">
                                            <div className="accordion-body">
                                                الحجز يصبح مؤكداً بعد إتمام الدفع بنجاح. ستصلك رسالة تأكيد تتضمن تفاصيل الجلسة والموعد.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* السرية والخصوصية */}
                            <div className="mb-5">
                                <h3 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                    <i className="fas fa-shield-halved me-2"></i>
                                    السرية والخصوصية
                                </h3>
                                <div className="alert alert-info border-0" style={{ backgroundColor: 'rgba(0, 134, 149, 0.1)' }}>
                                    <h5 className="alert-heading mb-3">
                                        <i className="fas fa-lock me-2"></i>
                                        التزامنا بالخصوصية
                                    </h5>
                                    <p className="mb-0">
                                        نلتزم بالحفاظ على سرية جميع المعلومات التي تشاركها معنا أو مع الخبراء. 
                                        جميع الجلسات سرية تماماً ولن يتم مشاركة أي معلومات مع أطراف ثالثة إلا بموافقتك 
                                        أو عند الضرورة القانونية (مثل حالات الخطر على النفس أو الآخرين).
                                    </p>
                                </div>
                            </div>

                            {/* إخلاء المسؤولية */}
                            <div className="mb-5">
                                <h3 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                    <i className="fas fa-exclamation-triangle me-2"></i>
                                    إخلاء المسؤولية
                                </h3>
                                <div className="p-4 bg-light rounded">
                                    <ul className="mb-0" style={{ lineHeight: '2.2' }}>
                                        <li>خدمات أُسرة هي استشارات وكوتشينج وليست بديلاً عن العلاج الطبي أو النفسي المتخصص.</li>
                                        <li>في الحالات الطارئة أو الأزمات النفسية الحادة، يرجى التوجه لأقرب مستشفى أو الاتصال بخط المساعدة.</li>
                                        <li>المنصة ليست مسؤولة عن أي قرارات يتخذها المستخدم بناءً على الاستشارات المقدمة.</li>
                                        <li>نحتفظ بحق تعديل هذه الشروط في أي وقت مع إخطار المستخدمين بالتغييرات.</li>
                                    </ul>
                                </div>
                            </div>

                            {/* التواصل */}
                            <div className="text-center p-4 rounded" style={{ backgroundColor: 'var(--main-color)', color: 'white' }}>
                                <h4 className="mb-3">هل لديك أسئلة؟</h4>
                                <p className="mb-4">تواصل معنا للاستفسار عن أي من هذه الشروط</p>
                                <a 
                                    href="https://wa.me/201503675298" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-light btn-lg px-5"
                                    style={{ color: 'var(--main-color)', borderRadius: '50px' }}
                                >
                                    <i className="fab fa-whatsapp me-2"></i>
                                    تواصل معنا
                                </a>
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
