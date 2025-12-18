'use client';

import { useEffect } from 'react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-4 text-center">
            <h2 className="text-2xl font-bold mb-4 text-red-600">عذرًا، حدث خطأ ما!</h2>
            <p className="text-gray-600 mb-6">نواجه مشكلة في تحميل هذه الصفحة. حاول تحديث الصفحة أو المحاولة مرة أخرى.</p>
            <button
                onClick={
                    // Attempt to recover by trying to re-render the segment
                    () => reset()
                }
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
                حاول مرة أخرى
            </button>
        </div>
    );
}
