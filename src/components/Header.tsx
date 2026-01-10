"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { FacebookIcon, InstagramIcon, YoutubeIcon, SpotifyIcon, AnghamiIcon } from './SocialIcons';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const isExpertsPage = pathname === '/experts';

    return (
        <nav className={`navbar navbar-expand-lg ${isExpertsPage ? 'experts-nav' : ''}`}>
            <div className="container">
                <Link className="navbar-brand" href="/">
                    <Image
                        src="/images/Logo.png"
                        alt="شعار أُسرة"
                        width={320}
                        height={100}
                        priority
                    />
                </Link>
                <button
                    className="navbar-toggler w-auto border-0"
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-label="تبديل القائمة"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="navbarSupportedContent">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link active" aria-current="page" href="/">
                                الرئيسية
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/about">
                                عن أُسرة
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/experts">
                                الخبراء
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/library">
                                مكتبة أُسرة
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/podcasts">
                                البودكاست
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" href="/contact">
                                اتصل بنا
                            </Link>
                        </li>
                    </ul>

                    <div className="d-flex align-items-center gap-3">
                        {/* Social Media Icons */}
                        <div className="social-icons d-flex align-items-center gap-2">
                            <a href="https://www.facebook.com/1Ausrah" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="فيسبوك">
                                <FacebookIcon className="icon-svg" />
                            </a>
                            <a href="https://instagram.com/aus.rah" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="انستجرام">
                                <InstagramIcon className="icon-svg" />
                            </a>
                            <a href="https://www.youtube.com/@Ausrah" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="يوتيوب">
                                <YoutubeIcon className="icon-svg" />
                            </a>
                            <a href="https://open.spotify.com/show/6ONGTHpoqiU1eEaVR0ryC5?si=79c3d83b88da4633" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="سبوتيفاي">
                                <SpotifyIcon className="icon-svg" />
                            </a>
                            <a href="https://open.anghami.com/1eFBPx5UNZb" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="أنغامي">
                                <AnghamiIcon className="icon-svg" />
                            </a>
                        </div>

                        <a
                            className="btn join-us"
                            href="https://wa.me/201503675298"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            واتساب
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
