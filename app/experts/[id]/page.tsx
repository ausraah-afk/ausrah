
import { supabase } from '@/src/lib/supabase';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

// Handle dynamic params for Next.js 15 (which might make params a Promise)
type Props = {
    params: Promise<{ id: string }>;
};

export default async function ExpertProfile({ params }: Props) {
    const { id } = await params;

    const { data: expert, error } = await supabase
        .from('experts')
        .select('*')
        .eq('id', id)
        .single();

    if (error || !expert) {
        return notFound();
    }

    // Determine WhatsApp link text
    const waText = encodeURIComponent(`أرغب في حجز جلسة مع ${expert.name}`);
    const waLink = `https://wa.me/201503675298?text=${waText}`;

    return (
        <div className="active-profile py-5" style={{ minHeight: '80vh' }}>
            <div className="container">
                {/* Cover Section */}
                <div className="row">
                    <div className="col-12 mb-4">
                        <div className="cover-box position-relative mx-auto rounded-4 overflow-hidden" style={{ maxHeight: '300px' }}>
                            {/* Static cover for now, could be dynamic if added to DB */}
                            <Image
                                src="/images/Porfile Coach Cover.png"
                                alt="Cover"
                                width={1200}
                                height={300}
                                className="w-100 object-fit-cover"
                                style={{ objectFit: 'cover' }}
                            />
                            <div className="position-absolute" style={{ top: '30px', left: '30px', width: '120px' }}>
                                <Image src="/images/Logo.png" alt="logo" width={120} height={50} />
                            </div>
                        </div>
                    </div>

                    <div className="col-12">
                        <div className="profile-data p-4 bg-white rounded-4 shadow-sm border">
                            {/* Header Info */}
                            <div className="parent-content d-flex flex-column flex-md-row align-items-center gap-4 position-relative justify-content-between">
                                <div className="parent-content-two d-flex flex-column flex-sm-row align-items-center gap-4 text-center text-sm-end">
                                    <div className="content">
                                        <div className="img position-relative" style={{ width: '120px', height: '120px' }}>
                                            <Image
                                                src={expert.image_url || '/images/default.jpg'}
                                                alt={expert.name}
                                                fill
                                                className="rounded-circle border-4 border-info"
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </div>
                                    </div>
                                    <div className="text-content">
                                        <h2 className="mb-2 text-primary fw-bold text-center text-sm-start">{expert.name}</h2>
                                        <p className="text-muted mb-0">{expert.title}</p>
                                        <div className="d-flex gap-2 mt-2 justify-content-center justify-content-sm-start">
                                            <span className="badge bg-light text-dark border">
                                                {expert.experience_years ? `خبرة ${expert.experience_years} سنوات` : ''}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-hero-one mt-3 mt-md-0 d-flex align-items-center justify-content-center text-decoration-none">
                                    احجز جلسة
                                </a>
                            </div>

                            <hr className="my-5" />

                            {/* Bio Section */}
                            <div className="about-expert mt-4">
                                <div className="row align-items-center">
                                    <div className="col-md-4 text-center mb-4 mb-md-0">
                                        <div style={{ position: 'relative', width: '100%', height: '300px', borderRadius: '20px', overflow: 'hidden' }}>
                                            <Image
                                                src={expert.image_url || '/images/default.jpg'}
                                                alt={expert.name}
                                                fill
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-8">
                                        <h3 className="mb-4 text-primary">نبذة عن {expert.name}</h3>
                                        <p className="lead" style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
                                            {expert.bio || expert.story || 'لا توجد نبذة متاحة حالياً.'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
