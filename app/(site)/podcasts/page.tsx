"use client";

import Image from 'next/image';
import LibraryHero from '@/src/components/library/LibraryHero';
import '@/src/styles/scss/library.scss';

// Season 1 Episodes
const season1Episodes = [
    { id: 1, youtubeId: 'khpkdR0sm1s', title: 'الحلقة الأولى' },
    { id: 2, youtubeId: 'CBfWH4Vogr4', title: 'الحلقة الثانية' },
    { id: 3, youtubeId: '-204JEjEIHo', title: 'الحلقة الثالثة' },
    { id: 4, youtubeId: 'zka7qhoe1LI', title: 'الحلقة الرابعة - الجزء الأول' },
    { id: 5, youtubeId: 'Xq4MyyyelTo', title: 'الحلقة الرابعة - الجزء الثاني' },
];

// Season 2 Episodes
const season2Episodes = [
    { id: 1, youtubeId: 'KoVI8ostiMQ', title: 'الحلقة الأولى' },
    { id: 2, youtubeId: 'lMB3hRl7UnQ', title: 'الحلقة الثانية' },
    { id: 3, youtubeId: 'HlNQ2CJryDk', title: 'الحلقة الثالثة' },
];

// SVG Icons
const YouTubeIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
);

const SpotifyIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
    </svg>
);

const AnghamiIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 4c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8zm-3 12V8l2 1v5l-2 1zm5 0h-2V8h2v8zm3-1l-1 1V8l1 1v6z"/>
    </svg>
);

export default function PodcastsPage() {
    return (
        <>
            <LibraryHero />
            <main>
                {/* Start Podcasts Content */}
                <section className="content py-5">
                    <div className="container">
                        <div className="main-head text-center mb-5">
                            <h1> البودكاست </h1>
                            <Image
                                src="/images/Vector 1.png"
                                alt="فاصل زخرفي"
                                className="mt-2"
                                width={200}
                                height={20}
                            />
                            <p className="text-muted mt-3 fs-5">
                                استمع لحلقات بودكاست أُسرة
                            </p>
                        </div>

                        {/* YouTube Channel Link */}
                        <div className="text-center mb-5">
                            <a 
                                href="https://www.youtube.com/@Ausrah/podcasts" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="btn btn-hero-one d-inline-flex align-items-center gap-2"
                            >
                                <YouTubeIcon />
                                شاهد على YouTube
                            </a>
                        </div>

                        {/* Season 2 */}
                        <div className="mb-5">
                            <div className="d-flex align-items-center justify-content-center gap-3 mb-4">
                                <div style={{ height: '2px', width: '50px', backgroundColor: 'var(--main-color)' }}></div>
                                <h2 className="text-center m-0" style={{ color: 'var(--main-color)' }}>
                                    الموسم الثاني
                                </h2>
                                <div style={{ height: '2px', width: '50px', backgroundColor: 'var(--main-color)' }}></div>
                            </div>
                            <div className="row g-4">
                                {season2Episodes.map((episode) => (
                                    <div key={episode.id} className="col-lg-4 col-md-6">
                                        <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                                            <div className="ratio ratio-16x9">
                                                <iframe
                                                    src={`https://www.youtube.com/embed/${episode.youtubeId}`}
                                                    title={episode.title}
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                    allowFullScreen
                                                    style={{ border: 'none' }}
                                                ></iframe>
                                            </div>
                                            <div className="card-body p-3 text-center">
                                                <h6 className="card-title fw-bold m-0" style={{ color: 'var(--main-color)' }}>
                                                    {episode.title}
                                                </h6>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Season 1 */}
                        <div className="mb-5">
                            <div className="d-flex align-items-center justify-content-center gap-3 mb-4">
                                <div style={{ height: '2px', width: '50px', backgroundColor: 'var(--main-color)' }}></div>
                                <h2 className="text-center m-0" style={{ color: 'var(--main-color)' }}>
                                    الموسم الأول
                                </h2>
                                <div style={{ height: '2px', width: '50px', backgroundColor: 'var(--main-color)' }}></div>
                            </div>
                            <div className="row g-4">
                                {season1Episodes.map((episode) => (
                                    <div key={episode.id} className="col-lg-4 col-md-6">
                                        <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                                            <div className="ratio ratio-16x9">
                                                <iframe
                                                    src={`https://www.youtube.com/embed/${episode.youtubeId}`}
                                                    title={episode.title}
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                    allowFullScreen
                                                    style={{ border: 'none' }}
                                                ></iframe>
                                            </div>
                                            <div className="card-body p-3 text-center">
                                                <h6 className="card-title fw-bold m-0" style={{ color: 'var(--main-color)' }}>
                                                    {episode.title}
                                                </h6>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Spotify & Anghami Links */}
                        <div className="text-center mt-5 pt-4" style={{ borderTop: '1px solid #eee' }}>
                            <h4 className="mb-4" style={{ color: 'var(--main-color)' }}>
                                استمع أيضاً على:
                            </h4>
                            <div className="d-flex justify-content-center gap-4 flex-wrap">
                                <a 
                                    href="https://open.spotify.com/show/6ONGTHpoqiU1eEaVR0ryC5?si=79c3d83b88da4633" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-lg px-4 py-3 d-flex align-items-center gap-2 spotify-btn"
                                    style={{ 
                                        backgroundColor: '#1DB954', 
                                        color: 'white',
                                        borderRadius: '50px'
                                    }}
                                >
                                    <SpotifyIcon />
                                    Spotify
                                </a>
                                <a 
                                    href="https://open.anghami.com/1eFBPx5UNZb" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-lg px-4 py-3 d-flex align-items-center gap-2 anghami-btn"
                                    style={{ 
                                        backgroundColor: '#6C3483', 
                                        color: 'white',
                                        borderRadius: '50px'
                                    }}
                                >
                                    <AnghamiIcon />
                                    Anghami
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
                {/* End Podcasts Content */}
            </main>

            <style jsx>{`
                .spotify-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 5px 20px rgba(29, 185, 84, 0.4);
                }
                .anghami-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 5px 20px rgba(108, 52, 131, 0.4);
                }
            `}</style>
        </>
    );
}
