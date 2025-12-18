'use client';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html dir="rtl" lang="ar">
            <body>
                <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
                    <h2 className="text-3xl font-bold mb-4">هناك خطأ جسيم!</h2>
                    <button
                        onClick={() => reset()}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg"
                    >
                        حاول مرة أخرى
                    </button>
                </div>
            </body>
        </html>
    );
}
