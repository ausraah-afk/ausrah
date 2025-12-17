'use client';

import Image from 'next/image';
import type { Article } from '@/src/data/libraryData';

interface ArticleCardProps {
    article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
    return (
        <>
            <div className="card" style={{ width: '18rem' }}>
                <Image
                    src={article.image}
                    className="card-img-top"
                    alt={article.title}
                    width={406}
                    height={220}
                />
                <div className="card-body">
                    <h5 className="card-title">{article.title}</h5>
                    <p className="card-text">{article.excerpt}</p>
                    <div className="group">
                        <div className="img">
                            <Image
                                src={article.authorImage}
                                alt={article.author}
                                className="mt-2"
                                width={50}
                                height={50}
                            />
                        </div>
                        <div className="text">
                            <span>{article.author}</span>
                            <p>{article.date}</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="btn btn-hero-one"
                        data-bs-toggle="modal"
                        data-bs-target={`#${article.modalId}`}
                    >
                        عرض المقال
                    </button>

                    {/* Modal */}
                    <div
                        className="modal fade"
                        id={article.modalId}
                        data-bs-backdrop="static"
                        data-bs-keyboard="false"
                        tabIndex={-1}
                        aria-labelledby={`${article.modalId}Label`}
                        aria-hidden="true"
                    >
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h1 className="modal-title fs-5" id={`${article.modalId}Label`}>
                                        {article.title}
                                    </h1>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        data-bs-dismiss="modal"
                                        aria-label="Close"
                                    />
                                </div>
                                <div className="modal-body">
                                    <div className="group">
                                        <div className="img">
                                            <Image
                                                src={article.authorImage}
                                                alt={article.author}
                                                className="mt-2"
                                                width={50}
                                                height={50}
                                            />
                                        </div>
                                        <div className="text">
                                            <span>{article.author}</span>
                                            <p>{article.date}</p>
                                        </div>
                                    </div>
                                    <div className="content">
                                        <Image
                                            src={article.image}
                                            className="card-img-top mb-3 mt-3 m-auto d-flex justify-content-center"
                                            alt={article.title}
                                            width={400}
                                            height={250}
                                        />
                                        <p className="mb-3">{article.content.intro}</p>
                                        {article.content.sections.map((section, idx) => (
                                            <div key={idx} className={`text-${['one', 'two', 'three', 'four', 'five'][idx] || 'one'} mb-2`}>
                                                <span>{section.title}</span>
                                                <p>{section.text}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        data-bs-dismiss="modal"
                                    >
                                        اغلاق
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
