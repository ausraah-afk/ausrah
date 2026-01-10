
import Image from 'next/image';
import Link from 'next/link';

interface ExpertProps {
    id: number;
    name: string;
    title: string;
    image: string;
    experience: string;
}

export default function ExpertCard({ id, name, title, image, experience }: ExpertProps) {
    const waText = encodeURIComponent(`أرغب في حجز جلسة مع ${name}`);
    const waLink = `https://wa.me/201503675298?text=${waText}`;

    return (
        <div className="expert">
            <div className="expert-image-wrapper">
                <Image
                    src={image?.startsWith('http') || image?.startsWith('/') ? image : '/images/experts/1.png'}
                    alt={name}
                    width={140}
                    height={140}
                    className="expert-img"
                />
            </div>
            
            <h3>{name}</h3>
            <p className="text-muted mb-2">{title}</p>
            
            <div className="exparenisis">
                <span>خبرة</span>
                <span dir="ltr">{experience} سنوات</span>
            </div>

            <div className="buttons-container">
                <Link
                    href={`/forms/expert-booking?expert_name=${encodeURIComponent(name)}`}
                    className="btn btn-primary book-session"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zm-7 5h5v5h-5v-5z"/>
                    </svg>
                    احجز جلسة
                </Link>

                <Link 
                    href={`/experts/${id}`} 
                    className="btn btn-outline"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                    </svg>
                    عرض الملف الشخصي
                </Link>
            </div>
        </div>
    );
}
