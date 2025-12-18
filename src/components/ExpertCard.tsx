
import Image from 'next/image';
import Link from 'next/link';

interface ExpertProps {
    id: number;
    name: string;
    title: string;
    image: string;
    experience: string;
    // Add other props as needed for filtering if we pass specific styles
}

export default function ExpertCard({ id, name, title, image, experience }: ExpertProps) {
    // WhatsApp link matching profile page
    const waText = encodeURIComponent(`أرغب في حجز جلسة مع ${name}`);
    const waLink = `https://wa.me/201503675298?text=${waText}`;

    return (
        <div className="expert">
            <Image
                src={image?.startsWith('http') || image?.startsWith('/') ? image : '/images/experts/1.png'}
                alt={name}
                width={120}
                height={120}
                className="img"
            // No fill, use width/height as per original img tag, let SCSS handle the rest
            />
            <h3>{name}</h3>
            <p className="text-muted mb-2">{title}</p>
            <div className="exparenisis">
                <span>خبرة</span>
                <span dir="ltr">{experience}</span>
            </div>

            <Link
                href={`/forms/expert-booking?expert_name=${encodeURIComponent(name)}`}
                className="btn btn-primary book-session mb-2 text-decoration-none d-flex align-items-center justify-content-center"
                style={{ border: 'none' }}
            >
                <i className="fas fa-calendar-check me-2"></i>
                احجز جلسة
            </Link>

            <Link href={`/experts/${id}`} className="btn btn-hero-one text-decoration-none d-flex align-items-center justify-content-center">
                عرض الملف الشخصي
            </Link>
        </div>
    );
}
