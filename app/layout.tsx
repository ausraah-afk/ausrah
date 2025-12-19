import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import "@/src/styles/globals.scss";
import BootstrapClient from "@/src/components/BootstrapClient";
import BackToTop from "@/src/components/BackToTop";
import NextTopLoader from 'nextjs-toploader';
import GlobalLoader from "@/src/components/GlobalLoader";
import { Suspense } from "react";
import { AuthProvider } from "@/src/contexts/AuthContext";

export const metadata: Metadata = {
  title: "أُسرة - استشارتك الأسرية في مكان واحد",
  description: "منصة أُسرة لخدمات الاستشارات الأسرية والتربوية",
  icons: {
    icon: '/images/Logo.png',
    shortcut: '/images/Logo.png',
    apple: '/images/Logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PHPQTGNN');`
          }}
        />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PHPQTGNN"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>
        <AuthProvider>
          <NextTopLoader
            color="#FFA600"
            initialPosition={0.08}
            crawlSpeed={200}
            height={3}
            crawl={true}
            showSpinner={false}
            easing="ease"
            speed={200}
            zIndex={1600}
            showAtBottom={false}
          />
          <Suspense fallback={null}>
            <GlobalLoader />
          </Suspense>
          {children}
          <BackToTop />
          <BootstrapClient />
        </AuthProvider>
      </body>
    </html>
  );
}
