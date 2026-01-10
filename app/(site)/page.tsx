"use client";

import Image from "next/image";
import Link from "next/link";
import { Accordion } from "react-bootstrap";
import { useState, useEffect, useRef } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

// CountUp Hook for animated numbers
function useCountUp(end: number, duration: number = 2000, startOnView: boolean = true) {
    const [count, setCount] = useState(0);
    const [hasStarted, setHasStarted] = useState(!startOnView);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!startOnView) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasStarted) {
                    setHasStarted(true);
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [startOnView, hasStarted]);

    useEffect(() => {
        if (!hasStarted) return;

        let startTime: number | null = null;
        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };
        requestAnimationFrame(step);
    }, [hasStarted, end, duration]);

    return { count, ref };
}

// Stat Item Component
function StatItem({ value, label, prefix = "+" }: { value: number; label: string; prefix?: string }) {
    const { count, ref } = useCountUp(value, 2000);
    return (
        <div className="stat-item" ref={ref}>
            <div className="stat-number" style={{ fontSize: '3.5rem', fontWeight: 'bold' }}>
                {prefix}{count}
            </div>
            <div className="stat-label fs-5">{label}</div>
        </div>
    );
}

// Latest Podcast Episodes
const latestPodcasts = [
    { id: 1, youtubeId: 'KoVI8ostiMQ', title: 'الموسم الثاني - الحلقة الأولى' },
    { id: 2, youtubeId: 'lMB3hRl7UnQ', title: 'الموسم الثاني - الحلقة الثانية' },
    { id: 3, youtubeId: 'HlNQ2CJryDk', title: 'الموسم الثاني - الحلقة الثالثة' },
];

// Testimonials Data
const testimonials = [
    {
        id: 1,
        name: 'أحمد محمد',
        role: 'أب لطفلين',
        text: 'تجربة رائعة مع أُسرة! الجلسات ساعدتني أفهم أولادي أكتر وأتعامل معاهم بشكل أفضل.',
        rating: 5,
    },
    {
        id: 2,
        name: 'سارة أحمد',
        role: 'أم وربة منزل',
        text: 'الكوتش أميرة ساعدتني أتغلب على تحديات التربية وأبني علاقة قوية مع أطفالي.',
        rating: 5,
    },
    {
        id: 3,
        name: 'محمود علي',
        role: 'زوج',
        text: 'الاستشارة الزوجية كانت نقطة تحول في حياتي الأسرية. شكراً أُسرة!',
        rating: 5,
    },
];

// Tips Data
const tips = [
    {
        id: 1,
        title: 'كيف تتواصل مع أطفالك بفعالية',
        excerpt: 'تعلم أساليب التواصل الإيجابي مع أطفالك لبناء علاقة قوية ومستدامة.',
        icon: 'fas fa-comments',
    },
    {
        id: 2,
        title: 'نصائح للحفاظ على الحياة الزوجية',
        excerpt: 'اكتشف كيف تحافظ على علاقة صحية ومتوازنة مع شريك حياتك.',
        icon: 'fas fa-heart',
    },
    {
        id: 3,
        title: 'التعامل مع ضغوط الحياة الأسرية',
        excerpt: 'استراتيجيات فعالة للتعامل مع التحديات اليومية في الحياة الأسرية.',
        icon: 'fas fa-brain',
    },
];

export default function Home() {
  return (
    <>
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
        <a href="#stats" className="text-decoration-none">
          <i className="fa-solid fa-angle-down d-flex justify-content-center mt-5"></i>
        </a>
      </section>
      {/* End Hero Section */}

      {/* Start Statistics Section */}
      <section className="stats-section py-5" id="stats" style={{ backgroundColor: 'var(--main-color)' }}>
        <div className="container">
          <div className="row text-center text-white">
            <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
              <StatItem value={500} label="جلسة ناجحة" />
            </div>
            <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
              <StatItem value={50} label="خبير معتمد" />
            </div>
            <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
              <StatItem value={1000} label="عميل سعيد" />
            </div>
            <div className="col-lg-3 col-md-6">
              <StatItem value={5} label="سنوات خبرة" />
            </div>
          </div>
        </div>
      </section>
      {/* End Statistics Section */}

      {/* Start About Us Section */}
      <section className="about-intro py-5 bg-white" id="about">
        <div className="container">
          <div className="main-head text-center mb-5">
            <h1 className="mb-2">من نحن؟</h1>
            <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
          </div>
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-10 text-center">
              <p className="fs-5 mb-4" style={{ lineHeight: '2', color: '#3B3B3B' }}>
                <strong>أُسرة</strong> هي منصة متخصصة في تقديم الاستشارات الأسرية والنفسية، نوفر لك الدعم اللي تحتاجه لبناء حياة أسرية متوازنة وسعيدة. 
                فريقنا من الخبراء المعتمدين جاهزين لمساعدتك في كل خطوة.
              </p>
              <Link href="/about" className="btn btn-hero-one mt-3">
                اعرف أكثر عننا
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* End About Us Section */}

      {/* Start Coach Amira Section */}
      <section className="coach-section py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 text-center mb-4 mb-lg-0">
              <div className="coach-image position-relative d-inline-block">
                <Image 
                  src="/images/coach_amira.jpg" 
                  alt="الكوتش أميرة" 
                  width={350} 
                  height={350}
                  style={{ borderRadius: '20px' }}
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="coach-content">
                <h6 className="text-uppercase mb-2" style={{ color: 'var(--main-color)', letterSpacing: '2px' }}>المؤسسة</h6>
                <h2 className="mb-4" style={{ color: 'var(--main-color)', fontSize: '2.5rem' }}>الكوتش أميرة</h2>
                <p className="mb-4" style={{ fontSize: '1.1rem', lineHeight: '2', color: '#3B3B3B' }}>
                  كوتش معتمدة في التربية الإيجابية والعلاقات الأسرية، مؤسسة منصة أُسرة. 
                  شغفي هو مساعدة الأسر العربية على بناء علاقات صحية ومتوازنة. 
                  أؤمن أن كل أسرة تستحق الدعم والإرشاد للوصول لأفضل نسخة منها.
                </p>
                <div className="d-flex gap-3 flex-wrap">
                  <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: 'var(--main-color)', fontSize: '0.9rem' }}>
                    <i className="fas fa-certificate me-2"></i>كوتش معتمدة
                  </span>
                  <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: 'var(--main-color)', fontSize: '0.9rem' }}>
                    <i className="fas fa-users me-2"></i>+500 جلسة
                  </span>
                  <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: 'var(--main-color)', fontSize: '0.9rem' }}>
                    <i className="fas fa-star me-2"></i>تقييم 5/5
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Coach Amira Section */}

      {/* Start Why Us Section */}
      <section className="why-us-section py-5 bg-white">
        <div className="container">
          <div className="main-head text-center mb-5">
            <h1 className="mb-2">لماذا أُسرة؟</h1>
            <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
          </div>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="why-card text-center p-4 h-100" style={{ backgroundColor: '#f8f9fa', borderRadius: '20px', transition: 'all 0.3s' }}>
                <div className="icon-wrapper mb-4" style={{ width: '80px', height: '80px', margin: '0 auto', backgroundColor: 'var(--main-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="fas fa-shield-alt text-white" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4 style={{ color: 'var(--main-color)' }}>خصوصية تامة</h4>
                <p className="text-muted">جلساتك ومعلوماتك محمية بأعلى معايير الخصوصية والأمان</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="why-card text-center p-4 h-100" style={{ backgroundColor: '#f8f9fa', borderRadius: '20px', transition: 'all 0.3s' }}>
                <div className="icon-wrapper mb-4" style={{ width: '80px', height: '80px', margin: '0 auto', backgroundColor: 'var(--main-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="fas fa-award text-white" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4 style={{ color: 'var(--main-color)' }}>خبراء معتمدون</h4>
                <p className="text-muted">فريق من الخبراء الحاصلين على شهادات واعتمادات دولية</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="why-card text-center p-4 h-100" style={{ backgroundColor: '#f8f9fa', borderRadius: '20px', transition: 'all 0.3s' }}>
                <div className="icon-wrapper mb-4" style={{ width: '80px', height: '80px', margin: '0 auto', backgroundColor: 'var(--main-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="fas fa-clock text-white" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4 style={{ color: 'var(--main-color)' }}>مرونة المواعيد</h4>
                <p className="text-muted">احجز في الوقت المناسب لك - أونلاين أو حضورياً</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="why-card text-center p-4 h-100" style={{ backgroundColor: '#f8f9fa', borderRadius: '20px', transition: 'all 0.3s' }}>
                <div className="icon-wrapper mb-4" style={{ width: '80px', height: '80px', margin: '0 auto', backgroundColor: 'var(--main-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="fas fa-hand-holding-heart text-white" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4 style={{ color: 'var(--main-color)' }}>دعم مستمر</h4>
                <p className="text-muted">متابعة مستمرة وموارد تعليمية لدعم رحلتك</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="why-card text-center p-4 h-100" style={{ backgroundColor: '#f8f9fa', borderRadius: '20px', transition: 'all 0.3s' }}>
                <div className="icon-wrapper mb-4" style={{ width: '80px', height: '80px', margin: '0 auto', backgroundColor: 'var(--main-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="fas fa-comments text-white" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4 style={{ color: 'var(--main-color)' }}>تواصل فعال</h4>
                <p className="text-muted">طرق تواصل متعددة لضمان وصولك للدعم في أي وقت</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="why-card text-center p-4 h-100" style={{ backgroundColor: '#f8f9fa', borderRadius: '20px', transition: 'all 0.3s' }}>
                <div className="icon-wrapper mb-4" style={{ width: '80px', height: '80px', margin: '0 auto', backgroundColor: 'var(--main-color)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="fas fa-globe text-white" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4 style={{ color: 'var(--main-color)' }}>وصول عالمي</h4>
                <p className="text-muted">خدماتنا متاحة لك من أي مكان في العالم</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End Why Us Section */}

      {/* Start How It Works */}
      <section className="how-it-works py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="main-head text-center mb-5">
            <h1 className="mb-2">كيف تبدأ؟</h1>
            <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
            <p className="text-muted mt-3">3 خطوات بسيطة لبدء رحلتك مع أُسرة</p>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-lg-4 col-md-6">
              <div className="step-card text-center position-relative">
                <div className="step-number mb-4" style={{ 
                  width: '100px', 
                  height: '100px', 
                  margin: '0 auto',
                  borderRadius: '50%', 
                  backgroundColor: 'var(--main-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  color: 'white',
                  boxShadow: '0 10px 30px rgba(0, 134, 149, 0.3)'
                }}>1</div>
                <h4 className="mb-3" style={{ color: 'var(--main-color)' }}>اختر الخبير</h4>
                <p className="text-muted">تصفح قائمة خبرائنا المعتمدين واختر المناسب لاحتياجاتك</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="step-card text-center position-relative">
                <div className="step-number mb-4" style={{ 
                  width: '100px', 
                  height: '100px', 
                  margin: '0 auto',
                  borderRadius: '50%', 
                  backgroundColor: 'var(--main-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  color: 'white',
                  boxShadow: '0 10px 30px rgba(0, 134, 149, 0.3)'
                }}>2</div>
                <h4 className="mb-3" style={{ color: 'var(--main-color)' }}>احجز موعدك</h4>
                <p className="text-muted">حدد الموعد المناسب لك من المواعيد المتاحة وأتم الحجز</p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="step-card text-center position-relative">
                <div className="step-number mb-4" style={{ 
                  width: '100px', 
                  height: '100px', 
                  margin: '0 auto',
                  borderRadius: '50%', 
                  backgroundColor: 'var(--main-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  color: 'white',
                  boxShadow: '0 10px 30px rgba(0, 134, 149, 0.3)'
                }}>3</div>
                <h4 className="mb-3" style={{ color: 'var(--main-color)' }}>استمتع بجلستك</h4>
                <p className="text-muted">احضر جلستك أونلاين أو حضورياً وابدأ رحلة التغيير</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End How It Works */}

      {/* Start Latest Podcasts Section */}
      <section className="latest-podcasts py-5 bg-white">
        <div className="container">
          <div className="main-head text-center mb-5">
            <h1 className="mb-2">أحدث حلقات البودكاست</h1>
            <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
          </div>
          <div className="row g-4">
            {latestPodcasts.map((episode) => (
              <div key={episode.id} className="col-lg-4 col-md-6">
                <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                  <div className="ratio ratio-16x9">
                    <iframe
                      src={`https://www.youtube.com/embed/${episode.youtubeId}`}
                      title={episode.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ border: 'none' }}
                    ></iframe>
                  </div>
                  <div className="card-body p-3 text-center">
                    <h6 className="card-title fw-bold m-0" style={{ color: 'var(--main-color)' }}>
                      {episode.title}
                    </h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <Link href="/podcasts" className="btn btn-hero-two">
              شاهد جميع الحلقات
            </Link>
          </div>
        </div>
      </section>
      {/* End Latest Podcasts Section */}

      {/* Start Testimonials Section */}
      <section className="testimonials-section py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="main-head text-center mb-5">
            <h1 className="mb-2">ماذا يقول عملاؤنا</h1>
            <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
          </div>
          <div className="row g-4">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="col-lg-4 col-md-6">
                <div className="testimonial-card bg-white p-4 h-100" style={{ borderRadius: '20px', boxShadow: '0 5px 20px rgba(0,0,0,0.08)' }}>
                  <div className="stars mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star" style={{ color: '#ffc107', marginLeft: '3px' }}></i>
                    ))}
                  </div>
                  <p className="mb-4" style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#3B3B3B' }}>
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="avatar me-3" style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--main-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="fas fa-user text-white"></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold" style={{ color: 'var(--main-color)' }}>{testimonial.name}</h6>
                      <small className="text-muted">{testimonial.role}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* End Testimonials Section */}

      {/* Start Tips Section */}
      <section className="tips-section py-5 bg-white">
        <div className="container">
          <div className="main-head text-center mb-5">
            <h1 className="mb-2">نصائح ومقالات</h1>
            <Image src="/images/Vector 1.png" alt="فاصل زخرفي" width={200} height={20} className="mt-2" style={{ width: 'auto', height: 'auto' }} />
          </div>
          <div className="row g-4">
            {tips.map((tip) => (
              <div key={tip.id} className="col-lg-4 col-md-6">
                <div className="tip-card p-4 h-100" style={{ backgroundColor: '#f8f9fa', borderRadius: '20px', transition: 'all 0.3s', cursor: 'pointer' }}>
                  <div className="icon-wrapper mb-3" style={{ width: '60px', height: '60px', backgroundColor: 'var(--main-color)', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className={tip.icon} style={{ color: 'white', fontSize: '1.5rem' }}></i>
                  </div>
                  <h5 className="mb-3" style={{ color: 'var(--main-color)' }}>{tip.title}</h5>
                  <p className="text-muted mb-0">{tip.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* End Tips Section */}

      {/* Start CTA Section */}
      <section className="cta-section py-5" style={{ backgroundColor: 'var(--main-color)' }}>
        <div className="container text-center text-white">
          <h2 className="mb-3" style={{ fontSize: '2.5rem' }}>ابدأ رحلتك الآن!</h2>
          <p className="mb-4 fs-5">احجز جلستك الأولى واستمتع بحياة أسرية أفضل</p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link href="/experts" className="btn btn-light btn-lg px-5 py-3" style={{ borderRadius: '50px', fontWeight: 'bold', color: 'var(--main-color)' }}>
              <i className="fas fa-calendar-check me-2"></i>
              احجز جلسة الآن
            </Link>
            <a href="https://wa.me/201503675298" target="_blank" rel="noopener noreferrer" className="btn btn-outline-light btn-lg px-5 py-3 d-inline-flex align-items-center gap-2" style={{ borderRadius: '50px' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              تواصل عبر واتساب
            </a>
          </div>
        </div>
      </section>
      {/* End CTA Section */}

      {/* Start Partners */}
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
      {/* End Partners */}

      {/* Start FAQ */}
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
                <p>يمكنك تصفح قائمة الخبراء، اختيار الخبير المناسب لك، ثم الضغط على زر &quot;احجز الآن&quot; لتحديد الموعد والدفع.</p>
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

      <style jsx>{`
        .why-card:hover,
        .tip-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(0, 134, 149, 0.15);
        }
        .testimonial-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.12);
        }
      `}</style>
    </>
  );
}
