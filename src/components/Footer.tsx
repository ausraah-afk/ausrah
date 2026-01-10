
import Link from "next/link";
import Image from "next/image";
import { FacebookIcon, InstagramIcon, YoutubeIcon, SpotifyIcon, AnghamiIcon } from './SocialIcons';

export default function Footer() {
    return (
        <footer className="footer py-5">
            <div className="container">
                <div className="content d-flex flex-column flex-lg-row justify-content-evenly align-items-center gap-4">
                    <div className="img">
                        <Image
                            src="/images/Logo-Footer.png"
                            alt="شعار أُسرة في التذييل"
                            width={320}
                            height={100}
                            loading="lazy"
                        />
                    </div>
                    <div className="text text-center text-lg-end">
                        {/* Social Media Icons */}
                        <div className="social-icons d-flex justify-content-center justify-content-lg-end gap-3 mb-4">
                            <a href="https://www.facebook.com/1Ausrah" target="_blank" rel="noopener noreferrer" className="social-icon-footer" aria-label="فيسبوك">
                                <FacebookIcon className="icon-svg" />
                            </a>
                            <a href="https://instagram.com/aus.rah" target="_blank" rel="noopener noreferrer" className="social-icon-footer" aria-label="انستجرام">
                                <InstagramIcon className="icon-svg" />
                            </a>
                            <a href="https://www.youtube.com/@Ausrah" target="_blank" rel="noopener noreferrer" className="social-icon-footer" aria-label="يوتيوب">
                                <YoutubeIcon className="icon-svg" />
                            </a>
                            <a href="https://open.spotify.com/show/6ONGTHpoqiU1eEaVR0ryC5?si=79c3d83b88da4633" target="_blank" rel="noopener noreferrer" className="social-icon-footer" aria-label="سبوتيفاي">
                                <SpotifyIcon className="icon-svg" />
                            </a>
                            <a href="https://open.anghami.com/1eFBPx5UNZb" target="_blank" rel="noopener noreferrer" className="social-icon-footer" aria-label="أنغامي">
                                <AnghamiIcon className="icon-svg" />
                            </a>
                        </div>
                        
                        <div className="uls d-flex flex-column flex-md-row gap-4 gap-md-5">
                            <ul className="unlisted list-unstyled">
                                <li><Link href="/" className="text-decoration-none">الرئيسية</Link></li>
                                <li><Link href="/about" className="text-decoration-none">عن أُسرة</Link></li>
                                <li><Link href="/experts" className="text-decoration-none">الخبراء</Link></li>
                                <li><Link href="/library" className="text-decoration-none">مكتبة أُسرة</Link></li>
                                <li><Link href="/podcasts" className="text-decoration-none">البودكاست</Link></li>
                            </ul>
                            <ul className="unlisted list-unstyled">
                                <li><Link href="/support" className="text-decoration-none">الدعم</Link></li>
                                <li><Link href="/refund-policy" className="text-decoration-none">سياسة الاسترجاع</Link></li>
                                <li><Link href="/terms" className="text-decoration-none">الشروط والأحكام</Link></li>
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
