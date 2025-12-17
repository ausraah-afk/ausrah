
import { supabase } from '@/src/lib/supabase';
import ClientExpertsList from './ClientExpertsList';
import Image from 'next/image';

export const revalidate = 0; // Disable cache for real-time updates

export default async function ExpertsPage() {
    const { data: experts, error } = await supabase
        .from('experts')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching experts:', error);
        // You could return an error UI here
    }

    return (
        <>
            {/* Hero Section matching Experts.html .content-header */}
            <div className="experts-hero-section">
                <div className="container d-flex justify-content-evenly align-items-center">
                    <div className="text-center text-white">
                        <h2 className="mb-2 fs-1 fw-bold">الخبراء</h2>
                        <p className="fs-6 mt-2">تعرف على خبرائنا في أُسرة</p>
                    </div>
                    <div className="img h-100">
                        <Image
                            src="/images/header Image.png"
                            alt="شعار اسرة"
                            width={309}
                            height={285}
                            priority
                            className="header-img"
                        />
                    </div>
                </div>
            </div>

            <section className="content py-5" style={{ minHeight: '80vh', backgroundColor: '#f8f9fa' }}>
                <div className="container">
                    <div className="main-head text-center mb-5">
                        <h1 className="mb-2">الخبراء</h1>
                        <Image
                            src="/images/Vector 1.png"
                            alt="فاصل"
                            width={200}
                            height={20}
                            className="mt-2"
                            style={{ width: 'auto', height: 'auto' }}
                        />
                    </div>

                    <ClientExpertsList initialExperts={experts || []} />
                </div>
            </section>
        </>
    );
}
