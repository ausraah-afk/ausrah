import Image from 'next/image';
import ArticleCard from '@/src/components/library/ArticleCard';
import LibraryHero from '@/src/components/library/LibraryHero';
import { articles, podcasts } from '@/src/data/libraryData';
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
                        <div className="podcasts mb-5">
                            <div className="main-head text-center mb-5">
                                <h1> البودكاست </h1>
                                <Image
                                    src="/images/Vector 1.png"
                                    alt="فاصل زخرفي"
                                    className="mt-2"
                                    width={200}
                                    height={20}
                                />
                            </div>
                            <div className="podcast-img d-flex justify-content-center align-items-center flex-wrap gap-3">
                                {podcasts.map((podcast) => (
                                    <div key={podcast.id} className="img">
                                        <Image
                                            src={podcast.image}
                                            alt={podcast.alt}
                                            width={600}
                                            height={338}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
                {/* End Content */}

                {/* Start Article */}
                <article className="py-5">
                    <div className="main-head text-center mb-5">
                        <h1> المقالات </h1>
                        <Image
                            src="/images/Vector 1.png"
                            alt="فاصل زخرفي"
                            className="mt-2"
                            width={200}
                            height={20}
                        />
                    </div>
                    <div className="article-text">
                        <div className="container d-flex justify-content-center align-items-center gap-4">
                            {articles.map((article) => (
                                <ArticleCard key={article.id} article={article} />
                            ))}
                        </div>
                    </div>
                </article>
                {/* End Article */}
            </main>
        </>
    );
}
