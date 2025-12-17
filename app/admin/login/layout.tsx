import { ReactNode } from 'react';

export default function LoginLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="ar" dir="rtl">
            <head>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
                <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.rtl.min.css" />
            </head>
            <body>
                {children}
            </body>
        </html>
    );
}
