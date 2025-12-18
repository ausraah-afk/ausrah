import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import "@/src/styles/globals.scss";
import BootstrapClient from "@/src/components/BootstrapClient";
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
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
      </head>
      <body>
        <AuthProvider>
          {children}
          <BootstrapClient />
        </AuthProvider>
      </body>
    </html>
  );
}
