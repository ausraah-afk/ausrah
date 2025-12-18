import Link from "next/link";
import Image from "next/image";

export default function About() {
    return (
        <>
            {/* Start Header Section (Custom Hero for About) */}
            <section className="about-header-section overflow-hidden">
                {/* Navbar is in Layout, but we need the content header below it */}
                <div className="content-header pt-5">
                    <div className="container d-flex justify-content-evenly align-items-center">
                        <div className="img h-100">
                            <Image
                                src="/images/header Image.png"
                                alt="شعار اسرة"
                                width={309}
                                height={285}
                                priority
                                style={{ width: 'auto', height: 'auto' }}
                            />
                        </div>
                        <div className="text-center">
                            <h2 className="text-white mb-1 fs-1 mb-2">عن أُســــــــرة</h2>
                            <p className="text-white fs-6 mt-2">لمحة عامة عن أُسرة، رؤيتها، رسالتها، وقيمها الأساسية.</p>
                        </div>
                    </div>
                </div>
            </section>
            {/* End Header */}

            <main>
                {/* Start Who Are We */}
                <section className="who-are py-5">
                    <div className="main-head text-center mb-5">
                        <h1 className="mb-2"> من نحن</h1>
                        <Image
                            src="/images/Vector 1.png"
                            alt="فاصل زخرفي"
                            width={200}
                            height={20}
                            className="mt-2"
                            style={{ width: 'auto', height: 'auto' }}
                        />
                    </div>
                    <div className="content">
                        <div className="container">
                            <div className="img text-center">
                                <Image src="/images/About us.png" alt="من نحن" width={800} height={500} style={{ maxWidth: '100%', height: 'auto' }} />
                            </div>
                            <div className="text mt-3">
                                <p>هي منصة رائدة تهدف إلى تمكين الأفراد من تحقيق أقصى إمكاناتهم من خلال ربطهم بنخبة من الخبراء
                                    والكوتش
                                    والاستشاريين
                                    المعتمدين. نؤمن بأن كل شخص يستحق الدعم والإرشاد اللازمين للتغلب على تحديات الحياة، وتطوير
                                    الذات،
                                    وبناء مستقبل مزدهر.
                                    تأسست أُسرة على مبدأ توفير بيئة آمنة وداعمة، حيث يمكن للمستخدمين الوصول إلى موارد قيمة
                                    وجلسات
                                    مخصصة
                                    تساعدهم على النمو
                                    الشخصي والمهني</p>
                            </div>
                        </div>
                    </div>
                </section>
                {/* End Who Are We */}

                {/* Start Info Section */}
                <section className="info py-5">
                    <div className="container">
                        <div className="main-head">
                            <div className="main-text text-center mb-4 mt-3">
                                <h1 className="mb-2"> الرؤية </h1>
                                <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
                            </div>
                            <div className="content content-one d-flex justify-content-center align-items-center gap-5">
                                <div className="img">
                                    <Image src="/images/3.png" alt="3bng" width={400} height={300} style={{ maxWidth: '100%', height: 'auto' }} />
                                </div>
                                <div className="text">
                                    <p>هي منصة رائدة تهدف إلى تمكين الأفراد من تحقيق أقصى إمكاناتهم من خلال ربطهم بنخبة من
                                        الخبراء
                                        والكوتش والاستشاريين
                                        المعتمدين. نؤمن بأن كل شخص يستحق الدعم والإرشاد اللازمين للتغلب على تحديات الحياة،
                                        وتطوير
                                        الذات،
                                        وبناء مستقبل مزدهر.
                                        تأسست أُسرة على مبدأ توفير بيئة آمنة وداعمة، حيث يمكن للمستخدمين الوصول إلى موارد قيمة
                                        وجلسات
                                        مخصصة تساعدهم على النمو
                                        الشخصي والمهني</p>
                                </div>
                            </div>
                        </div>
                        <div className="main-head">
                            <div className="main-text text-center mb-4 mt-3">
                                <h1 className="mb-2"> المهمة </h1>
                                <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
                            </div>
                            <div className="content content-two d-flex justify-content-center align-items-center gap-5">
                                <div className="text">
                                    <p>هي منصة رائدة تهدف إلى تمكين الأفراد من تحقيق أقصى إمكاناتهم من خلال ربطهم بنخبة من
                                        الخبراء
                                        والكوتش والاستشاريين
                                        المعتمدين. نؤمن بأن كل شخص يستحق الدعم والإرشاد اللازمين للتغلب على تحديات الحياة،
                                        وتطوير
                                        الذات،
                                        وبناء مستقبل مزدهر.
                                        تأسست أُسرة على مبدأ توفير بيئة آمنة وداعمة، حيث يمكن للمستخدمين الوصول إلى موارد قيمة
                                        وجلسات
                                        مخصصة تساعدهم على النمو
                                        الشخصي والمهني</p>
                                </div>
                                <div className="img">
                                    <Image src="/images/2.png" alt="2bng" width={400} height={300} style={{ maxWidth: '100%', height: 'auto' }} />
                                </div>
                            </div>
                        </div>
                        <div className="main-head">
                            <div className="main-text text-center mb-4 mt-3">
                                <h1 className="mb-2"> القيم </h1>
                                <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
                            </div>
                            <div className="content content-three d-flex justify-content-center align-items-center gap-5">
                                <div className="img">
                                    <Image src="/images/1.png" alt="1bng" width={400} height={300} style={{ maxWidth: '100%', height: 'auto' }} />
                                </div>
                                <div className="text">
                                    <p>هي منصة رائدة تهدف إلى تمكين الأفراد من تحقيق أقصى إمكاناتهم من خلال ربطهم بنخبة من
                                        الخبراء
                                        والكوتش والاستشاريين
                                        المعتمدين. نؤمن بأن كل شخص يستحق الدعم والإرشاد اللازمين للتغلب على تحديات الحياة،
                                        وتطوير
                                        الذات،
                                        وبناء مستقبل مزدهر.
                                        تأسست أُسرة على مبدأ توفير بيئة آمنة وداعمة، حيث يمكن للمستخدمين الوصول إلى موارد قيمة
                                        وجلسات
                                        مخصصة تساعدهم على النمو
                                        الشخصي والمهني</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* End Info Section */}

                {/* Start Cotshaing */}
                <section className="cotshaing py-5">
                    <div className="container">
                        <div className="content d-flex justify-content-between align-items-center">
                            <div className="img mb-5">
                                <Image src="/images/Cotshaing.png" alt="صورة الخبراء" width={600} height={400} />
                            </div>
                            <div className="text mb-5">
                                <h1 className="mb-3">تعرف على خبرائنا</h1>
                                <p className="mt-3 mb-3">نقدم لك نخبة من الكوتش والاستشاريين المعتمدين، كل منهم متخصص في مجاله،
                                    ومستعد لتقديم الدعم </p>
                                <Link href="/experts" className="btn-hero-two bg-white text-decoration-none d-inline-flex justify-content-center align-items-center" style={{ width: '208px', height: '56px' }}>
                                    أحجز جلسة
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
                {/* End Cotshaing */}

                {/* Start Qusation */}
                <section className="qusation py-5">
                    <div className="container">
                        <div className="main-head text-center mb-5">
                            <h1 className="mb-2">الأسئلة الشائعة</h1>
                            <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
                        </div>

                        <div className="accordion" id="accordionExample">
                            <div className="accordion-item">
                                <h2 className="accordion-header">
                                    <button className="accordion-button" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseOne1" aria-expanded="true" aria-controls="collapseOne1">
                                        كيف يمكنني حجز جلسة مع خبير؟
                                    </button>
                                </h2>
                                <div id="collapseOne1" className="accordion-collapse collapse show"
                                    data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <p>يمكنك تصفح قائمة الخبراء، اختيار الخبير المناسب لك، ثم الضغط على زر &quot;احجز الآن&quot;
                                            لتحديد الموعد والدفع.</p>
                                    </div>
                                </div>
                            </div>
                            {/* Add other FAQ items here - reusing similar structure as home but maintaining exact text from about.html if different */}
                            <div className="accordion-item">
                                <h2 className="accordion-header">
                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseTwo1" aria-expanded="false" aria-controls="collapseTwo1">
                                        هل الجلسات سرية؟
                                    </button>
                                </h2>
                                <div id="collapseTwo1" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <p>خصوصيتك وأمان معلوماتك هما أولويتنا القصوى. جميع الجلسات والمعلومات التي تشاركها مع
                                            الخبراء سرية تمامًا ومحمية بموجب سياسة الخصوصية الصارمة لدينا ومعايير الأمان
                                            العالمية.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="accordion-item">
                                <h2 className="accordion-header">
                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseThree1" aria-expanded="false" aria-controls="collapseThree1">
                                        كيف يتم اختيار الخبراء في أُسرة؟
                                    </button>
                                </h2>
                                <div id="collapseThree1" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <p>يتم اختيار خبرائنا بعناية فائقة من خلال عملية تقييم شاملة تتضمن التحقق من المؤهلات
                                            الأكاديمية، الخبرات العملية، الاعتمادات المهنية من الجهات الموثوقة، والمقابلات
                                            الشخصية، لضمان تقديم أعلى مستويات الجودة والكفاءة.</p>
                                    </div>
                                </div>
                            </div>
                            {/* Item 4 */}
                            <div className="accordion-item">
                                <h2 className="accordion-header">
                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseFour1" aria-expanded="false" aria-controls="collapseFour1">
                                        هل يمكنني تغيير موعد الجلسة أو إلغائها؟
                                    </button>
                                </h2>
                                <div id="collapseFour1" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <p>يمكنك تغيير أو إلغاء موعد الجلسة وفقًا لسياسة الإلغاء والتعديل الموضحة في شروط الخدمة
                                            الخاصة بنا. يرجى مراجعة الشروط لمعرفة التفاصيل المتعلقة بالمهل الزمنية والإجراءات.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Item 5 */}
                            <div className="accordion-item">
                                <h2 className="accordion-header">
                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseFive1" aria-expanded="false" aria-controls="collapseFive1">
                                        هل يمكنني الاستفادة من أُسرة إذا كنت خارج مصر؟
                                    </button>
                                </h2>
                                <div id="collapseFive1" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <p>معظم خدماتنا متاحة عبر الإنترنت، مما يتيح لك الوصول إلى خبرائنا من أي مكان في العالم.
                                            نحن نسعى لتقديم الدعم لأكبر عدد ممكن من الأفراد بغض النظر عن موقعهم الجغرافي.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Item 6 */}
                            <div className="accordion-item">
                                <h2 className="accordion-header">
                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseSix1" aria-expanded="false" aria-controls="collapseSix1">
                                        ما هو الفرق بين الكوتشنج والاستشارة والعلاج النفسي؟
                                    </button>
                                </h2>
                                <div id="collapseSix1" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <p>الكوتشنج يركز على تحقيق الأهداف المستقبلية وتطوير الإمكانات. الاستشارة تقدم إرشادات
                                            وحلول لمشكلات محددة. العلاج النفسي يتعامل مع القضايا العميقة والصحة النفسية. يمكن
                                            لخبرائنا مساعدتك في تحديد الأنسب لك.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Item 7 */}
                            <div className="accordion-item">
                                <h2 className="accordion-header">
                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                        data-bs-target="#collapseSeven1" aria-expanded="false" aria-controls="collapseSeven1">
                                        كيف يمكنني التواصل مع دعم العملاء
                                    </button>
                                </h2>
                                <div id="collapseSeven1" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                    <div className="accordion-body">
                                        <p>يمكنك التواصل مع فريق دعم العملاء لدينا عبر [اذكر طرق التواصل: مثل البريد الإلكتروني،
                                            رقم الهاتف، أو الدردشة المباشرة] المتاحة في صفحة &quot;اتصل بنا&quot;. نحن هنا لمساعدتك في أي
                                            وقت.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* End Qusation */}
            </main>
        </>
    );
}
