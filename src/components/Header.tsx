
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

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
                        width={241}
                        height={103}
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
                            <Link className="nav-link" href="/contact">
                                اتصل بنا
                            </Link>
                        </li>
                    </ul>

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
        </nav>
    );
}
