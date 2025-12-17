
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className="footer py-5">
            <div className="container">
                <div className="content d-flex flex-column flex-lg-row justify-content-evenly align-items-center gap-4">
                    <div className="img">
                        <Image
                            src="/images/Logo-Footer.png"
                            alt="شعار أُسرة في التذييل"
                            width={241}
                            height={103}
                            loading="lazy"
                        />
                    </div>
                    <div className="text text-center text-lg-end">
                        <div className="uls d-flex flex-column flex-md-row gap-4 gap-md-5">
                            <ul className="unlisted list-unstyled">
                                <li><Link href="/" className="text-decoration-none">الرئيسية</Link></li>
                                <li><Link href="/about" className="text-decoration-none">عن أُسرة</Link></li>
                                <li><Link href="/experts" className="text-decoration-none">الخبراء</Link></li>
                                <li><Link href="/library" className="text-decoration-none">مكتبة أُسرة</Link></li>
                            </ul>
                            <ul className="unlisted list-unstyled">
                                <li><Link href="#" className="text-decoration-none">الدعم</Link></li>
                                <li><Link href="#" className="text-decoration-none">سياسة الاسترجاع</Link></li>
                                <li><Link href="#" className="text-decoration-none">الشروط والأحكام</Link></li>
                                <li>
                                    <a href="https://wa.me/201503675298" className="text-decoration-none" target="_blank" rel="noopener noreferrer">
                                        تواصل عبر واتساب
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
