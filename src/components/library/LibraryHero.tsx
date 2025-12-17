"use client";

import Image from "next/image";

export default function LibraryHero() {
    return (
        <header className="overflow-hidden library-header">
            <div className="content-header">
                <div className="container d-flex justify-content-evenly align-items-center">
                    <div className="img h-100">
                        <Image
                            src="/images/header Image.png"
                            alt="شعار اسرة"
                            width={309}
                            height={285}
                            priority
                        />
                    </div>
                    <div className="text-center">
                        <h2 className="text-white mb-1 fs-1 mb-2">مكتبة أُسرة</h2>
                        <p className="text-white fs-6 mt-2">تعرف على مكتبة أُسرة</p>
                    </div>
                </div>
            </div>
        </header>
    );
}
