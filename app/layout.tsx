import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import './globals.css';

const title = 'Moisés Moreira, desenvolvedor de software';
const description =
  'Sistemas web com automação e IA. Conheça a plataforma de agendamentos com robô de WhatsApp e assistente por voz que está no ar em um estúdio de unhas.';

export const metadata: Metadata = {
  metadataBase: new URL('https://moises-portfolio-gamma.vercel.app'),
  title,
  description,
  icons: { icon: '/favicon.svg' },
  openGraph: { title, description, locale: 'pt_BR', type: 'website', url: '/', images: [{ url: '/compartilhar.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#dfe9e3' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
