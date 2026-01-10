import Image from 'next/image';
import LibraryHero from '@/src/components/library/LibraryHero';
import '@/src/styles/scss/library.scss';

export default function LibraryPage() {
    return (
        <>
            <LibraryHero />
            <main>
                {/* Start Content */}
                <section className="content py-5">
                    <div className="container">
                        <div className="main-head text-center mb-5">
                            <h1> الفعاليات </h1>
                            <Image
                                src="/images/Vector 1.png"
                                alt="فاصل زخرفي"
                                className="mt-2"
                                width={200}
                                height={20}
                            />
                        </div>
                        <div className="img-qoute mb-5">
                            <Image
                                src="/images/Qoute.jpg"
                                alt="فعاليات"
                                width={1200}
                                height={400}
                            />
                        </div>
                    </div>
                </section>
                {/* End Content */}
            </main>
        </>
    );
}
