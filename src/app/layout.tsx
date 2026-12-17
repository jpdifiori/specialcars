import LandingMetrics from "next/script";
import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
    title: {
        template: '%s | Special Cars',
        default: 'Special Cars | Concesionaria de Autos en Argentina'
    },
    description: 'Sistema integral de gestión y catálogo de automóviles seleccionados, usados y 0 KM.',
    keywords: ['autos argentina', 'concesionaria', 'compra y venta de autos', 'permutas', 'special cars'],
    icons: {
        icon: [
            { url: '/icon.svg', type: 'image/svg+xml' },
            { url: '/favicon.ico', sizes: '32x32' },
            { url: '/images/specialcars-icon.png', sizes: '512x512', type: 'image/png' }
        ],
        apple: [
            { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
        ],
        shortcut: ['/favicon.ico']
    }
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es">
            <body>
                {children}
              <LandingMetrics src="/ma-landing.js" strategy="afterInteractive" />
            </body>
        </html>
    );
}
