
"use client";

import Image from "next/image";
import Link from "next/link";
import { Accordion } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css'; // Ensure bootstrap CSS is loaded if not already by globals.scss for React-Bootstrap components? 
// Actually globals.scss handles it, but Accordion from react-bootstrap might need it. 
// Since we import bootstrap SCSS in globals, it should be fine.

export default function Home() {
  return (
    <>
      {/* Start Hero Section */}
      {/* Start Hero Section */}
      <section className="hero py-5">
        <div className="container d-flex justify-content-between align-items-center gap-5">
          <div className="content">
            <h1 className="mb-5">أُســـــرة أفضل <br />مجتمـع أفضل</h1>
            <p className="mt-4">استشارات أسرية ونفسية من نخبة من الخبراء، علشان كل خطوة تاخدها تكون بثقة ووعي.</p>
            <div className="buttons mt-5">
              <button type="button" className="btn btn-hero-one" onClick={() => window.location.href = '/experts'}>
                أحجز جلسة
              </button>
              <button type="button" className="btn btn-hero-two" data-bs-toggle="modal" data-bs-target="#contactModal">
                تواصل معنا
              </button>
            </div>
          </div>
          <div className="img">
            <Image
              src="/images/679494a18f61b1c17b73a8bb03c121f3858e9e59.png"
              alt="صورة البطل"
              width={735}
              height={735}
              priority
            />
          </div>
        </div>
        <a href="#content" className="text-decoration-none">
          <i className="fa-solid fa-angle-down d-flex justify-content-center mt-5"></i>
        </a>
      </section>
      {/* End Hero Section */}

      {/* Start Content (Partners) */}
      <section className="content py-5" id="content">
        <div className="main-head text-center mb-5">
          <h1 className="mb-2">شركاء أُسرة</h1>
          <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
        </div>
        <div className="container mt-5">
          <div className="img-content d-flex justify-content-center align-items-center overflow-hidden">
            <div className="img"><Image src="/images/content-five.png" alt="شريك 1" width={100} height={100} /></div>
            <div className="img"><Image src="/images/Content-three.png" alt="شريك 2" width={100} height={100} /></div>
            <div className="img"><Image src="/images/content-two.png" alt="شريك 3" width={100} height={100} /></div>
            <div className="img"><Image src="/images/Layer 2.png" alt="شريك 4" width={100} height={100} /></div>
            <div className="img"><Image src="/images/Content-one.png" alt="شريك 5" width={100} height={100} /></div>
          </div>
        </div>
      </section>
      {/* End Content */}

      {/* Start Features */}
      <section className="features py-5">
        <div className="container">
          <div className="main-head text-center mb-5">
            <h1 className="mb-2">المميزات</h1>
            <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
          </div>
          <div className="row flex-wrap justify-content-center align-items-center g-4">
            <div className="col-lg-3 col-md-6 d-grid justify-content-center align-items-center">
              <div className="card text-center align-items-center" style={{ width: "19rem" }}>
                <Image src="/images/3.svg" className="card-img-top" alt="أيقونة ميزة" width={96} height={116} />
                <div className="card-body">
                  <h3 className="card-title mt-2 mb-4">خصوصية وأمان</h3>
                  <p className="card-text">نحرص دائمًا على توفير بيئة آمنة وخاصة تضمن لك السرية التامة لكل ما تشاركه معنا لأن خصوصيتك وثقتك تهمنا</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 d-grid justify-content-center align-items-center">
              <div className="card text-center align-items-center" style={{ width: "19rem" }}>
                <Image src="/images/2.svg" className="card-img-top" alt="أيقونة مرونة" width={96} height={116} />
                <div className="card-body">
                  <h3 className="card-title mt-2 mb-4">مرونة المواعيد</h3>
                  <p className="card-text">احجز جلساتك في الوقت المناسب لك عبر جدول المواعيد المتوفر المناسب لدي الخبير، عبر الإنترنت أو حضوريًا</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 d-grid justify-content-center align-items-center">
              <div className="card text-center align-items-center" style={{ width: "19rem" }}>
                <Image src="/images/1.svg" className="card-img-top" alt="أيقونة الخصوصية" width={96} height={116} />
                <div className="card-body">
                  <h3 className="card-title mt-2 mb-4">خصوصية وأمان</h3>
                  <p className="card-text">نحرص دائمًا على توفير بيئة آمنة وخاصة تضمن لك السرية التامة لكل ما تشاركه معنا لأن خصوصيتك وثقتك تهمنا</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Features */}

      {/* Start Why Us */}
      <section className="why-us py-5">
        <div className="container">
          <div className="main-head text-center mb-5">
            <h1 className="mb-2">لماذا أُسرة</h1>
            <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
          </div>

          {/* Item 1 */}
          <div className="why-us-content why-us-one d-flex justify-content-between align-items-center gap-5 flex-wrap flex-lg-nowrap flex-column-reverse flex-lg-row" style={{ marginBottom: '70px' }}>
            <div className="text mb-5 col-lg-6">
              <h1 className="mb-3">لتعزيز الروابط الأسرية</h1>
              <p className="mt-3 mb-4">نقدم استشارات متخصصة وبرامج تدريبية موجهة للأسرة، لمساعدتك على فهم ديناميكيات العلاقات الأسرية، تحسين التواصل بين أفرادها، وحل النزاعات بشكل بناء، مما يؤدي إلى أسرة أكثر ترابطًا وسعادة.</p>
              <button type="button" className="btn btn-hero-one" onClick={() => window.location.href = '/experts'}>أحجز جلسة</button>
            </div>
            <div className="img col-lg-6">
              <Image src="/images/Father's Day-bro 1.png" alt="رسم توضيحي عائلي" width={600} height={400} />
            </div>
          </div>

          {/* Item 2 */}
          <div className="why-us-content why-us-two d-flex justify-content-between align-items-center gap-5 flex-wrap flex-lg-nowrap flex-column flex-lg-row" style={{ marginBottom: '70px' }}>
            <div className="img col-lg-6">
              <Image src="/images/Asian family-rafiki 1.png" alt="عائلة آسيوية" width={600} height={400} />
            </div>
            <div className="text mb-5 col-lg-6">
              <h1 className="mb-3">لبناء مجتمع داعم</h1>
              <p className="mt-3 mb-4">أُسرة ليست مجرد منصة للخدمات، بل هي مجتمع متكامل يجمع الأفراد والخبراء. نوفر مساحات آمنة للتفاعل وتبادل الخبرات، وورش عمل جماعية تعزز الشعور بالانتماء والدعم المتبادل، مما يسهم في بناء مجتمع أكثر وعيًا وتكافلاً.</p>
              <button type="button" className="btn btn-hero-one" onClick={() => window.location.href = '/experts'}>أحجز جلسة</button>
            </div>
          </div>

          {/* Item 3 */}
          <div className="why-us-content why-us-three d-flex justify-content-between align-items-center gap-5 flex-wrap flex-lg-nowrap flex-column-reverse flex-lg-row">
            <div className="text mb-5 col-lg-6">
              <h1 className="mb-3">برامج مصممة لواقعك</h1>
              <p className="mt-3 mb-4">ندرك التحديات التي تواجه الأسر والمجتمعات اليوم. لذلك، نصمم برامجنا وخدماتنا لتكون عملية، مرنة، وقابلة للتطبيق في حياتك اليومية، لمساعدتك على إحداث تغيير إيجابي ومستدام.</p>
              <button type="button" className="btn btn-hero-one" onClick={() => window.location.href = '/experts'}>أحجز جلسة</button>
            </div>
            <div className="img col-lg-6">
              <Image src="/images/Helping a partner-rafiki 1.png" alt="مساعدة شريك" width={600} height={400} />
            </div>
          </div>
        </div>
      </section>
      {/* End Why Us */}

      {/* Start Cotshaing (Experts Preview) */}
      <section className="cotshaing py-5">
        <div className="container">
          <div className="content d-flex justify-content-between align-items-center">
            <div className="img mb-5">
              <Image src="/images/Cotshaing.png" alt="صورة الخبراء" width={600} height={500} />
            </div>
            <div className="text mb-5">
              <h1 className="mb-3">تعرف على خبرائنا</h1>
              <p className="mt-3 mb-3">نقدم لك نخبة من الكوتش والاستشاريين المعتمدين، كل منهم متخصص في مجاله، ومستعد لتقديم الدعم</p>
              <button type="button" className="btn btn-hero-two bg-white" onClick={() => window.location.href = '/experts'}>
                أحجز جلسة
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* End Cotshaing */}

      {/* Start Qusation (FAQ) */}
      <section className="qusation py-5">
        <div className="container">
          <div className="main-head text-center mb-5">
            <h1 className="mb-2">الأسئلة الشائعة</h1>
            <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
          </div>

          <Accordion defaultActiveKey="0" id="accordionExample">
            <Accordion.Item eventKey="0">
              <Accordion.Header>كيف يمكنني حجز جلسة مع خبير؟</Accordion.Header>
              <Accordion.Body>
                <p>يمكنك تصفح قائمة الخبراء، اختيار الخبير المناسب لك، ثم الضغط على زر "احجز الآن" لتحديد الموعد والدفع.</p>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
              <Accordion.Header>هل الجلسات سرية؟</Accordion.Header>
              <Accordion.Body>
                <p>خصوصيتك وأمان معلوماتك هما أولويتنا القصوى. جميع الجلسات والمعلومات التي تشاركها مع الخبراء سرية تمامًا ومحمية بموجب سياسة الخصوصية الصارمة لدينا ومعايير الأمان العالمية.</p>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2">
              <Accordion.Header>كيف يتم اختيار الخبراء في أُسرة؟</Accordion.Header>
              <Accordion.Body>
                <p>يتم اختيار خبرائنا بعناية فائقة من خلال عملية تقييم شاملة تتضمن التحقق من المؤهلات الأكاديمية، الخبرات العملية، الاعتمادات المهنية من الجهات الموثوقة، والمقابلات الشخصية، لضمان تقديم أعلى مستويات الجودة والكفاءة.</p>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="3">
              <Accordion.Header>هل يمكنني تغيير موعد الجلسة أو إلغائها؟</Accordion.Header>
              <Accordion.Body>
                <p>يمكنك تغيير أو إلغاء موعد الجلسة وفقًا لسياسة الإلغاء والتعديل الموضحة في شروط الخدمة الخاصة بنا. يرجى مراجعة الشروط لمعرفة التفاصيل المتعلقة بالمهل الزمنية والإجراءات.</p>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="4">
              <Accordion.Header>هل يمكنني الاستفادة من أُسرة إذا كنت خارج مصر؟</Accordion.Header>
              <Accordion.Body>
                <p>معظم خدماتنا متاحة عبر الإنترنت، مما يتيح لك الوصول إلى خبرائنا من أي مكان في العالم. نحن نسعى لتقديم الدعم لأكبر عدد ممكن من الأفراد بغض النظر عن موقعهم الجغرافي.</p>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="5">
              <Accordion.Header>ما هو الفرق بين الكوتشنج والاستشارة والعلاج النفسي؟</Accordion.Header>
              <Accordion.Body>
                <p>الكوتشنج يركز على تحقيق الأهداف المستقبلية وتطوير الإمكانات. الاستشارة تقدم إرشادات وحلول لمشكلات محددة. العلاج النفسي يتعامل مع القضايا العميقة والصحة النفسية. يمكن لخبرائنا مساعدتك في تحديد الأنسب لك.</p>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="6">
              <Accordion.Header>كيف يمكنني التواصل مع دعم العملاء؟</Accordion.Header>
              <Accordion.Body>
                <p>يمكنك التواصل مع فريق دعم العملاء لدينا عبر [اذكر طرق التواصل: مثل البريد الإلكتروني، رقم الهاتف، أو الدردشة المباشرة] المتاحة في صفحة "اتصل بنا". نحن هنا لمساعدتك في أي وقت.</p>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>
      </section>
      {/* End FAQ */}

      {/* Contact Modal */}
      <div className="modal fade" id="contactModal" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex={-1} aria-labelledby="contactModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="contactModalLabel">تواصل معنا</h1>
            </div>
            <div className="modal-body">
              <h6>: رقم التواصل</h6>
              <a href="https://wa.me/201503675298" className="text-decoration-none" target="_blank" rel="noopener noreferrer">تواصل عبر واتساب</a>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">إغلاق</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
