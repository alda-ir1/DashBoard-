import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Digital College Dashboard',
  description: 'Interfaz futurista educativa con Next.js y TailwindCSS',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-black text-white min-h-screen">{children}</body>
    </html>
  );
}
